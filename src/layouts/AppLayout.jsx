import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import LeftSidebar from '../components/LeftSidebar';
import SidebarGroup from '../components/SidebarGroup';
import Modals from '../components/Modals';

const AppLayout = () => {
    const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'enabled');

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('darkmode');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            document.body.classList.remove('darkmode');
            localStorage.setItem('darkMode', 'disabled');
        }
    }, [darkMode]);

    return (
        <div className="main-wrapper" style={{ visibility: "visible" }}>
            <div className="content main_content">
                <LeftSidebar darkMode={darkMode} setDarkMode={setDarkMode} />
                <SidebarGroup />
                <Outlet />
            </div>
            <Modals />
        </div>
    );
};

export default AppLayout;
