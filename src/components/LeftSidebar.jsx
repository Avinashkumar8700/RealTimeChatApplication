import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const LeftSidebar = ({ darkMode, setDarkMode }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const getActiveClass = (paths) => {
        if (Array.isArray(paths)) {
            return paths.some(path => location.pathname.startsWith(path)) ? 'active' : '';
        }
        return location.pathname === paths ? 'active' : '';
    };

    const handleLogout = (e) => {
        e.preventDefault();
        logout();
        navigate('/signin');
    };

    return (
        <div className="sidebar-menu">
            <div className="logo">
                <Link to="/chat" className="logo-normal">
                    <img src="/assets/img/logo.svg" alt="Logo" />
                </Link>
            </div>
            <div className="menu-wrap">
                <div className="main-menu">
                    <ul className="nav">
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Chats" className="tooltip-primary">
                            <Link to="/chat" className={`nav-link ${getActiveClass(['/chat', '/group-chat', '/'])}`} data-bs-toggle="tab" data-bs-target="#chat-menu">
                                <i className="ti ti-message-2-heart"></i>
                            </Link>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Contacts" className="tooltip-primary">
                            <a href="#contact-menu" className={`nav-link ${getActiveClass('/contacts')}`} data-bs-toggle="tab" data-bs-target="#contact-menu">
                                <i className="ti ti-user-shield"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Groups" className="tooltip-primary">
                            <a href="#group-menu" className={`nav-link ${getActiveClass('/groups')}`} data-bs-toggle="tab" data-bs-target="#group-menu">
                                <i className="ti ti-users-group"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Status" className="tooltip-primary">
                            <Link to="/status" className={`nav-link ${getActiveClass('/status')}`} data-bs-toggle="tab" data-bs-target="#status-menu">
                                <i className="ti ti-circle-dot"></i>
                            </Link>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Calls" className="tooltip-primary">
                            <Link to="/all-calls" className={`nav-link ${getActiveClass('/all-calls')}`} data-bs-toggle="tab" data-bs-target="#call-menu">
                                <i className="ti ti-phone-call"></i>
                            </Link>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Profile" className="tooltip-primary">
                            <a href="#profile-menu" className={`nav-link ${getActiveClass('/profile')}`} data-bs-toggle="tab" data-bs-target="#profile-menu">
                                <i className="ti ti-user-circle"></i>
                            </a>
                        </li>
                        <li data-bs-toggle="tooltip" data-bs-placement="right" title="Settings" className="tooltip-primary">
                            <a href="#setting-menu" className={`nav-link ${getActiveClass('/settings')}`} data-bs-toggle="tab" data-bs-target="#setting-menu">
                                <i className="ti ti-settings"></i>
                            </a>
                        </li>
                    </ul>
                </div>
                <div className="profile-menu">
                    <ul>
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); setDarkMode(true); }} className={`dark-mode-toggle ${darkMode ? '' : 'active'}`}>
                                <i className="ti ti-moon"></i>
                            </a>
                            <a href="#" onClick={(e) => { e.preventDefault(); setDarkMode(false); }} className={`dark-mode-toggle ${darkMode ? 'active' : ''}`}>
                                <i className="ti ti-sun"></i>
                            </a>
                        </li>
                        <li>
                            <div className="dropdown">
                                <a href="#" className="avatar avatar-md" data-bs-toggle="dropdown">
                                    <img
                                        src={user?.avatar || '/assets/img/profiles/avatar-16.jpg'}
                                        alt={user?.name || 'Profile'}
                                        className="rounded-circle"
                                    />
                                </a>
                                <div className="dropdown-menu dropdown-menu-end p-3">
                                    <div className="dropdown-item text-muted small mb-1" style={{ pointerEvents: 'none' }}>
                                        <i className="ti ti-user me-2"></i>{user?.name || 'User'}
                                    </div>
                                    <hr className="dropdown-divider" />
                                    <a href="#" className="dropdown-item" onClick={handleLogout}>
                                        <i className="ti ti-logout-2 me-2"></i>Logout
                                    </a>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default LeftSidebar;
