import React, { useRef, useEffect } from 'react';
import logo from './logo.png';
import './App.css';

function Navbar({
  onProfileMenu,
  showProfileMenu,
  onLangMenu,
  showLangMenu,
  onLangSelect,
  selectedLang,
  mainNav,
  children,
  searchTerm,
  setSearchTerm,
  activeIcon,
  setActiveIcon,
  userName,
  onSignOut,
  onShowHelp,
  onShowManageProfile,
  className
}) {
  const langRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (langRef.current && !langRef.current.contains(event.target)) {
        onLangMenu(false);
      }
    }
    if (showLangMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLangMenu, onLangMenu]);

  return (
    <nav className={className ? `${className} main-navbar-flex` : 'navbar main-navbar-flex'}>
      <img src={logo} alt="StreamNest Logo" className="logo-img" height={100} />
      {mainNav && <div className="main-nav-links">{mainNav}</div>}
      <div className="navbar-right">
        <div className="search-placeholder">
          <button className="icon-btn" title="Search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
          <input
            className="search-input"
            type="text"
            placeholder="Search movies, shows..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="icon-btn" title="Notifications"
          style={{ color: activeIcon === 'notifications' ? '#fff' : undefined }}
          onClick={() => setActiveIcon('notifications')}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        </button>
        <div className="profile-menu-wrapper">
          <button
            className="icon-btn profile-btn"
            title="Profile"
            onClick={e => { onProfileMenu(e); setActiveIcon('profile'); }}
            style={{ color: activeIcon === 'profile' ? '#fff' : undefined }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/></svg>
          </button>
          {showProfileMenu && (
            <div className="profile-dropdown" style={{ color: '#000', minWidth: 180 }}>
              <div className="profile-name" style={{ fontWeight: 600, fontSize: '1.05rem', padding: '10px 20px', background: '#fff', color: '#111' }}>{userName ? `Hi, ${userName}` : 'Hi, User'}</div>
              <button className="dropdown-item" style={{ color: '#111', background: '#fff' }}>Downloads</button>
              <button className="dropdown-item" style={{ color: '#111', background: 'transparent' }} onClick={onShowHelp}>Help Center</button>
              <button className="dropdown-item" style={{ color: '#111', background: 'transparent' }} onClick={onShowManageProfile}>Manage Profile</button>
              <button className="dropdown-item" style={{ color: '#e53935', background: '#fff', fontWeight: 600, marginTop: 6 }} onClick={onSignOut}>Sign Out</button>
            </div>
          )}
        </div>
        {children}
      </div>
    </nav>
  );
}

export default Navbar; 