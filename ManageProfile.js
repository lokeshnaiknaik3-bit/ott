import React, { useState } from 'react';
import Navbar from './Navbar';
import './App.css';
import { useNavigate } from 'react-router-dom';

function ManageProfile({
  userName,
  activeIcon,
  setActiveIcon,
  onProfileMenu,
  showProfileMenu,
  onSignOut,
  onBack
}) {
  const [name, setName] = useState(userName || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleProfileUpdate = e => {
    e.preventDefault();
    setMsg('Profile updated!');
    setTimeout(() => setMsg(''), 2000);
  };

  const handlePasswordChange = async e => {
    e.preventDefault();
    if (!email) {
      setMsg('Email is required.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setMsg('Passwords do not match!');
      return;
    }
    // Call backend to change password only if email exists
    try {
      const res = await fetch('http://localhost:5000/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      });
      const data = await res.json();
      if (res.ok) {
        setMsg('Password changed successfully!');
        setPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setMsg(data.message || 'Failed to change password.');
      }
    } catch (err) {
      setMsg('Server error.');
    }
    setTimeout(() => setMsg(''), 2000);
  };

  const handleSignOut = e => {
    e.preventDefault();
    onSignOut();
    window.location.href = '/';
  };

  return (
    <div className="manage-profile-page" style={{ maxWidth: 700, margin: '40px auto', background: 'rgba(255,255,255,0.85)', borderRadius: 16, boxShadow: '0 4px 32px #0002', padding: 32 }}>
      <Navbar
        mainNav={null}
        userName={userName}
        activeIcon={activeIcon}
        setActiveIcon={setActiveIcon}
        onProfileMenu={onProfileMenu}
        showProfileMenu={showProfileMenu}
        onSignOut={onSignOut}
        searchTerm={""}
        setSearchTerm={() => {}}
        className="navbar-fixed"
      />
      <button onClick={onBack} style={{ margin: '24px 0 0 0', background: 'linear-gradient(90deg, #92b6f0 0%, #e53935 100%)', color: '#fff', fontWeight: 700, fontSize: '1rem', border: 'none', borderRadius: 8, padding: '10px 28px', cursor: 'pointer', boxShadow: '0 2px 8px #b2cbf244', letterSpacing: 1 }}>
        ← Back to Home
      </button>
      <h1 style={{ color: 'var(--primary)', marginBottom: 24, marginTop: 24, background: 'transparent' }}>Manage Profile</h1>
      <form onSubmit={handleProfileUpdate} style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 32 }}>
        <label style={{ fontWeight: 600, background: 'transparent', color: '#222' }}>Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
        />
        <button type="submit" style={{ background: 'linear-gradient(90deg, #92b6f0 0%, #21d07a 100%)', color: '#fff', fontWeight: 700, fontSize: '1.1rem', border: 'none', borderRadius: 8, padding: '12px 0', cursor: 'pointer', boxShadow: '0 2px 8px #b2cbf244', letterSpacing: 1, marginTop: 8 }}>Save Changes</button>
      </form>
      <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 32 }}>
        <label style={{ fontWeight: 600, background: 'transparent', color: '#222' }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
        />
        <label style={{ fontWeight: 600, background: 'transparent', color: '#222' }}>Current Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
        />
        <label style={{ fontWeight: 600, background: 'transparent', color: '#222' }}>New Password</label>
        <input
          type="password"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
        />
        <label style={{ fontWeight: 600, background: 'transparent', color: '#222' }}>Confirm New Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
        />
        <button type="submit" style={{ background: 'linear-gradient(90deg, #92b6f0 0%, #e53935 100%)', color: '#fff', fontWeight: 700, fontSize: '1.1rem', border: 'none', borderRadius: 8, padding: '12px 0', cursor: 'pointer', boxShadow: '0 2px 8px #b2cbf244', letterSpacing: 1, marginTop: 8 }}>Change Password</button>
      </form>
      <div style={{ marginTop: 32, textAlign: 'center' }}>
        <button type="button" onClick={handleSignOut} style={{ background: 'linear-gradient(90deg, #e53935 0%, #b2cbf2 100%)', color: '#fff', fontWeight: 700, fontSize: '1.1rem', border: 'none', borderRadius: 8, padding: '12px 32px', cursor: 'pointer', boxShadow: '0 2px 8px #e5393544', letterSpacing: 1 }}>
          Sign Out
        </button>
      </div>
      {msg && <div style={{ color: '#21d07a', fontWeight: 600, fontSize: '1.1rem', padding: 16, textAlign: 'center' }}>{msg}</div>}
    </div>
  );
}

export default ManageProfile; 