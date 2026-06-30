import React, { useState } from 'react';
import Navbar from './Navbar';
import './App.css';

function HelpCenter({
  userName,
  activeIcon,
  setActiveIcon,
  onProfileMenu,
  showProfileMenu,
  onSignOut,
  onBack
}) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="help-center-page" style={{ maxWidth: 700, margin: '40px auto', background: 'rgba(255,255,255,0.85)', borderRadius: 16, boxShadow: '0 4px 32px #0002', padding: 32 }}>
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
      <h1 style={{ color: 'var(--primary)', marginBottom: 24, marginTop: 24 }}>Help Center</h1>
      <section style={{ marginBottom: 32 }}>
        <h2>About StreamNest</h2>
        <p>StreamNest is your personalized streaming platform, inspired by Netflix, where you can discover, search, and manage your favorite movies, shows, and series. Enjoy a beautiful, interactive dashboard, add content to your list, and explore a world of entertainment!</p>
      </section>
      <section style={{ marginBottom: 32 }}>
        <h2>How to Use</h2>
        <ul>
          <li>Browse the dashboard for trending movies, shows, and series.</li>
          <li>Use the search bar to quickly find any title.</li>
          <li>Click the <b>+</b> icon on any card to add it to <b>My List</b> for later viewing.</li>
          <li>Navigate using the top menu: Home, TV Shows, Movies, Series, My List.</li>
          <li>Manage your account and settings from the profile menu.</li>
        </ul>
      </section>
      <section style={{ marginBottom: 32 }}>
        <h2>Account & Security</h2>
        <ul>
          <li>Sign up with your email to create a secure account.</li>
          <li>Reset your password anytime using the "Forgot Password" link on the login page.</li>
          <li>Your data is stored securely and never shared with third parties.</li>
        </ul>
      </section>
      <section style={{ marginBottom: 32 }}>
        <h2>Troubleshooting</h2>
        <ul>
          <li>If you have trouble logging in, double-check your email and password.</li>
          <li>For issues with content loading, try refreshing the page or checking your internet connection.</li>
          <li>If you encounter any bugs, please let us know using the contact info below.</li>
        </ul>
      </section>
      <section>
        <h2>Contact</h2>
        <p>Need more help? Email us at <a href="mailto:support@streamnest.com">support@streamnest.com</a> and we'll get back to you as soon as possible!</p>
      </section>
      <section style={{ marginTop: 40, background: 'rgba(146,182,240,0.12)', borderRadius: 12, padding: 24, boxShadow: '0 2px 12px #92b6f033' }}>
        <h2 style={{ color: '#e53935', marginBottom: 12 }}>Report an Issue or Suggestion</h2>
        {submitted ? (
          <div style={{ color: '#21d07a', fontWeight: 600, fontSize: '1.1rem', padding: 16, textAlign: 'center' }}>
            Thank you for your feedback! We appreciate your help in making StreamNest better.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ padding: 12, borderRadius: 8, border: '2px solid #b2cbf2', fontSize: '1rem', background: '#f7faff', color: '#222', fontWeight: 500 }}
            />
            <textarea
              name="message"
              placeholder="Describe your issue, bug, or suggestion..."
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              style={{ padding: 12, borderRadius: 8, border: '2px solid #e53935', fontSize: '1rem', background: '#fff6f6', color: '#e53935', fontWeight: 500, resize: 'vertical' }}
            />
            <button
              type="submit"
              style={{ background: 'linear-gradient(90deg, #92b6f0 0%, #e53935 100%)', color: '#fff', fontWeight: 700, fontSize: '1.1rem', border: 'none', borderRadius: 8, padding: '12px 0', cursor: 'pointer', boxShadow: '0 2px 8px #b2cbf244', letterSpacing: 1 }}
            >
              Submit Feedback
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export default HelpCenter; 