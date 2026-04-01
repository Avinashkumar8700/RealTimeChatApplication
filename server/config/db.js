import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, '..', 'dreamschat.db');
const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize tables
export function initializeDatabase() {
    db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      avatar TEXT DEFAULT '/assets/img/profiles/avatar-16.jpg',
      status_text TEXT DEFAULT 'Hey there! I am using DreamsChat',
      is_online INTEGER DEFAULT 0,
      last_seen TEXT DEFAULT (datetime('now')),
      role TEXT DEFAULT 'user' CHECK(role IN ('user','admin')),
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS chats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT DEFAULT 'private' CHECK(type IN ('private','group')),
      name TEXT DEFAULT NULL,
      avatar TEXT DEFAULT NULL,
      created_by INTEGER,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (created_by) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS chat_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      joined_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(chat_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id INTEGER NOT NULL,
      sender_id INTEGER NOT NULL,
      message TEXT,
      file_url TEXT DEFAULT NULL,
      file_type TEXT DEFAULT NULL,
      status TEXT DEFAULT 'sent' CHECK(status IN ('sent','delivered','seen')),
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (chat_id) REFERENCES chats(id) ON DELETE CASCADE,
      FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS calls (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id INTEGER NOT NULL,
      caller_id INTEGER NOT NULL,
      receiver_id INTEGER NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('voice','video')),
      status TEXT DEFAULT 'ringing' CHECK(status IN ('ringing','accepted','rejected','missed','ended')),
      duration INTEGER DEFAULT 0,
      started_at TEXT DEFAULT (datetime('now')),
      ended_at TEXT DEFAULT NULL,
      FOREIGN KEY (chat_id) REFERENCES chats(id),
      FOREIGN KEY (caller_id) REFERENCES users(id),
      FOREIGN KEY (receiver_id) REFERENCES users(id)
    );
  `);

    // Seed data if table is empty
    const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
    if (userCount.count === 0) {
        seedDatabase();
    }

    console.log('✅ SQLite database initialized');
}

function seedDatabase() {
    // Password: password123
    const hash = bcrypt.hashSync('password123', 10);

    const insertUser = db.prepare(
        'INSERT INTO users (name, email, password, avatar, status_text, is_online, role) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );

    const users = [
        ['Mark Williams', 'mark@dreamschat.com', hash, '/assets/img/profiles/avatar-01.jpg', 'Available', 1, 'user'],
        ['Sarika Jain', 'sarika@dreamschat.com', hash, '/assets/img/profiles/avatar-02.jpg', 'Busy', 0, 'user'],
        ['Clyde Smith', 'clyde@dreamschat.com', hash, '/assets/img/profiles/avatar-03.jpg', 'At work', 1, 'user'],
        ['Carla Jenkins', 'carla@dreamschat.com', hash, '/assets/img/profiles/avatar-04.jpg', 'Hey there!', 0, 'user'],
        ['Federico Wells', 'federico@dreamschat.com', hash, '/assets/img/profiles/avatar-05.jpg', 'Available', 1, 'user'],
        ['Edward Lietz', 'edward@dreamschat.com', hash, '/assets/img/profiles/avatar-06.jpg', 'Online', 1, 'user'],
        ['Estell Gibson', 'estell@dreamschat.com', hash, '/assets/img/profiles/avatar-07.jpg', 'Do not disturb', 0, 'user'],
        ['Sharon Ford', 'sharon@dreamschat.com', hash, '/assets/img/profiles/avatar-08.jpg', 'Available', 0, 'user'],
        ['Admin User', 'admin@dreamschat.com', hash, '/assets/img/profiles/avatar-16.jpg', 'System Admin', 1, 'admin'],
    ];

    const insertMany = db.transaction((users) => {
        for (const u of users) insertUser.run(...u);
    });
    insertMany(users);

    // Create private chats between Admin(9) and other users
    const insertChat = db.prepare('INSERT INTO chats (type, created_by) VALUES (?, ?)');
    const insertGroupChat = db.prepare('INSERT INTO chats (type, name, avatar, created_by) VALUES (?, ?, ?, ?)');
    const insertMember = db.prepare('INSERT INTO chat_members (chat_id, user_id) VALUES (?, ?)');
    const insertMessage = db.prepare('INSERT INTO messages (chat_id, sender_id, message, status) VALUES (?, ?, ?, ?)');

    // 8 private chats
    for (let i = 1; i <= 8; i++) {
        insertChat.run('private', 9);
        insertMember.run(i, 9);
        insertMember.run(i, i);
    }

    // Group chat (id = 9)
    insertGroupChat.run('group', 'DreamsChat Team', '/assets/img/profiles/avatar-15.jpg', 9);
    insertMember.run(9, 9);
    insertMember.run(9, 1);
    insertMember.run(9, 2);
    insertMember.run(9, 3);
    insertMember.run(9, 6);

    // Sample messages
    const msgs = [
        [1, 1, 'Hey! How are you doing?', 'seen'],
        [1, 9, 'I am good, thanks! How about you?', 'seen'],
        [1, 1, 'Great! Working on the new project.', 'seen'],
        [1, 9, 'Sure, I am free now. What do you have in mind?', 'seen'],
        [1, 1, 'Let me send you the design mockups 🔥', 'delivered'],
        [2, 2, 'Do you know which framework we are using?', 'seen'],
        [2, 9, 'React with Vite for the frontend', 'seen'],
        [2, 2, 'Perfect! I will start the integration tomorrow.', 'delivered'],
        [6, 6, 'Hi, the documents are ready for review.', 'seen'],
        [6, 9, 'Thanks Edward, I will check them now.', 'seen'],
        [6, 6, 'Can we schedule a call for tomorrow?', 'seen'],
        [6, 9, 'Sure, 10 AM works for me.', 'delivered'],
        [9, 1, 'Hey team! Sprint review is at 3 PM today.', 'seen'],
        [9, 3, 'Got it, I will prepare the demo.', 'seen'],
        [9, 2, 'Should I update the presentation?', 'seen'],
        [9, 9, 'Yes please! Let us make it great. 💪', 'delivered'],
    ];

    for (const m of msgs) insertMessage.run(...m);

    console.log('🌱 Database seeded with sample data');
}

export default db;
