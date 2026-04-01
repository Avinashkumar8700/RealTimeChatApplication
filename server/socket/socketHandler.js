import db from '../config/db.js';

// Track connected users
const onlineUsers = new Map();
const userSockets = new Map();

export function setupSocket(io) {
    io.on('connection', (socket) => {
        console.log(`🔌 Socket connected: ${socket.id}`);

        // ===== USER CONNECT =====
        socket.on('user:connect', (userId) => {
            console.log(`👤 User ${userId} connected`);
            onlineUsers.set(socket.id, userId);
            userSockets.set(userId, socket.id);

            // Update database
            db.prepare('UPDATE users SET is_online = 1 WHERE id = ?').run(userId);

            // Join user's chat rooms
            const chats = db.prepare('SELECT chat_id FROM chat_members WHERE user_id = ?').all(userId);
            chats.forEach(chat => {
                socket.join(`chat_${chat.chat_id}`);
            });

            // Broadcast online status
            socket.broadcast.emit('user:online', { userId });
        });

        // ===== JOIN CHAT ROOM =====
        socket.on('chat:join', (chatId) => {
            socket.join(`chat_${chatId}`);
        });

        // ===== SEND MESSAGE =====
        socket.on('message:send', (data) => {
            try {
                const { chatId, senderId, message, fileUrl, fileType } = data;

                // Save to database
                const result = db.prepare(
                    'INSERT INTO messages (chat_id, sender_id, message, file_url, file_type) VALUES (?, ?, ?, ?, ?)'
                ).run(chatId, senderId, message || null, fileUrl || null, fileType || null);

                // Fetch complete message
                const newMessage = db.prepare(`
          SELECT m.id, m.chat_id, m.sender_id, m.message, m.file_url, m.file_type,
            m.status, m.created_at,
            u.name AS sender_name, u.avatar AS sender_avatar
          FROM messages m
          JOIN users u ON u.id = m.sender_id
          WHERE m.id = ?
        `).get(result.lastInsertRowid);

                // Emit to all members of the chat room
                io.to(`chat_${chatId}`).emit('message:new', newMessage);

            } catch (error) {
                console.error('Socket message:send error:', error);
                socket.emit('error', { message: 'Failed to send message' });
            }
        });

        // ===== TYPING INDICATOR =====
        socket.on('message:typing', (data) => {
            socket.to(`chat_${data.chatId}`).emit('message:typing', data);
        });

        socket.on('message:stop-typing', (data) => {
            socket.to(`chat_${data.chatId}`).emit('message:stop-typing', data);
        });

        // ===== MESSAGE SEEN =====
        socket.on('message:seen', (data) => {
            const { chatId, userId } = data;
            db.prepare(
                "UPDATE messages SET status = 'seen' WHERE chat_id = ? AND sender_id != ? AND status != 'seen'"
            ).run(chatId, userId);
            socket.to(`chat_${chatId}`).emit('message:seen', { chatId, userId });
        });

        // ===== WEBRTC SIGNALING =====
        socket.on('call:initiate', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:incoming', data);
        });

        socket.on('call:accept', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:accepted', { answer: data.answer });
        });

        socket.on('call:reject', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:rejected');
        });

        socket.on('call:end', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:ended');
        });

        socket.on('call:ice-candidate', (data) => {
            const targetSocket = userSockets.get(data.to);
            if (targetSocket) io.to(targetSocket).emit('call:ice-candidate', { candidate: data.candidate });
        });

        // ===== DISCONNECT =====
        socket.on('disconnect', () => {
            const userId = onlineUsers.get(socket.id);
            if (userId) {
                onlineUsers.delete(socket.id);
                userSockets.delete(userId);
                db.prepare("UPDATE users SET is_online = 0, last_seen = datetime('now') WHERE id = ?").run(userId);
                socket.broadcast.emit('user:offline', { userId });
            }
        });
    });
}

export { onlineUsers, userSockets };
