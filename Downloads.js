import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import './App.css';

function Downloads({
  userName,
  activeIcon,
  setActiveIcon,
  onProfileMenu,
  showProfileMenu,
  onSignOut,
  onBack
}) {
  const [downloads, setDownloads] = useState([]);

  useEffect(() => {
    // Simulate offline downloads using localStorage
    const stored = localStorage.getItem('downloads');
    if (stored) {
      setDownloads(JSON.parse(stored));
    }
  }, []);

  const handlePlay = (item) => {
    // For demo, just alert or open the video URL
    if (item.videoUrl) {
      window.open(item.videoUrl, '_blank');
    } else {
      alert('No video available for this item.');
    }
  };

  return (
    <div className="downloads-page" style={{ maxWidth: 700, margin: '40px auto', background: 'rgba(255,255,255,0.85)', borderRadius: 16, boxShadow: '0 4px 32px #0002', padding: 32 }}>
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
      <h1 style={{ color: 'var(--primary)', marginBottom: 24, marginTop: 24, background: 'transparent' }}>Downloads</h1>
      {downloads.length === 0 ? (
        <div style={{ color: '#e53935', fontWeight: 600, fontSize: '1.1rem', padding: 16, textAlign: 'center' }}>
          No downloads yet. Download movies or series to watch offline!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {downloads.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', background: '#f7faff', borderRadius: 10, boxShadow: '0 2px 8px #b2cbf244', padding: 16 }}>
              <img src={item.image_url} alt={item.title} style={{ width: 80, height: 120, objectFit: 'cover', borderRadius: 8, marginRight: 18 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#222' }}>{item.title}</div>
                <div style={{ color: '#888', fontSize: '0.98rem', margin: '6px 0' }}>{item.type} | {item.release_year}</div>
                <div style={{ color: '#444', fontSize: '0.97rem' }}>{item.description}</div>
                <button onClick={() => handlePlay(item)} style={{ marginTop: 10, background: 'linear-gradient(90deg, #21d07a 0%, #92b6f0 100%)', color: '#fff', fontWeight: 700, border: 'none', borderRadius: 6, padding: '8px 18px', cursor: 'pointer' }}>Play Offline</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Downloads; 