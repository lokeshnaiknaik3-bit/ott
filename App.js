import React, { useState, useEffect } from 'react';
import './App.css';
import logo from './logo.png';
import Dashboard from './Dashboard';
import Navbar from './Navbar';
import HelpCenter from './HelpCenter';
import ManageProfile from './ManageProfile';

const API_URL = 'http://localhost:5000/api';

const slides = [
  {
    image: 'https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg', // Inception
  },
  {
    image: 'https://m.media-amazon.com/images/I/91KkWf50SoL._AC_SY679_.jpg', // Interstellar
  },
  {
    image: 'https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg', // The Dark Knight
  },
  {
    image: 'https://m.media-amazon.com/images/I/81G+eA4l3eL._AC_SY679_.jpg', // Avengers: Endgame
  },
  {
    image: 'https://m.media-amazon.com/images/I/81VwqH4QHLL._AC_SY679_.jpg', // Jurassic Park (valid image)
  },
];

function getPasswordChecks(password) {
  return {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [slide, setSlide] = useState(0);
  const [loginMsg, setLoginMsg] = useState("");
  const [signupMsg, setSignupMsg] = useState("");
  const [dashboard, setDashboard] = useState(false);
  const [userName, setUserName] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStep, setForgotStep] = useState(1); // 1: email, 2: new password
  const [forgotMsg, setForgotMsg] = useState("");
  const [forgotNewPassword, setForgotNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedLang, setSelectedLang] = useState('English');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSection, setSelectedSection] = useState('all');
  const [myList, setMyList] = useState([]);
  const [activeIcon, setActiveIcon] = useState(null); // 'profile' or 'notifications'
  const [showHelp, setShowHelp] = useState(false);
  const [showManageProfile, setShowManageProfile] = useState(false);

  const handleToggleMyList = (item) => {
    setMyList((prevList) => {
      const isAdded = prevList.some((i) => i.id === item.id);
      if (isAdded) {
        return prevList.filter((i) => i.id !== item.id);
      } else {
        return [...prevList, item];
      }
    });
  };

  const mainNav = (
    <>
      <button className="nav-btn" onClick={() => setSelectedSection('all')}>Home</button>
      <button className="nav-btn" onClick={() => setSelectedSection('shows')}>TV Shows</button>
      <button className="nav-btn" onClick={() => setSelectedSection('topMovies')}>Movies</button>
      <button className="nav-btn" onClick={() => setSelectedSection('series')}>Series</button>
      <button className="nav-btn" onClick={() => setSelectedSection('mylist')}>My List</button>
    </>
  );

  useEffect(() => {
    const timer = setTimeout(() => setSlide((slide + 1) % slides.length), 4000);
    return () => clearTimeout(timer);
  }, [slide]);

  const handleLoginOpen = () => {
    setShowLogin(true);
    setShowSignup(false);
    setLoginMsg("");
  };
  const handleLoginClose = () => setShowLogin(false);
  const handleSignupOpen = () => {
    setShowSignup(true);
    setShowLogin(false);
    setSignupMsg("");
  };
  const handleSignupClose = () => setShowSignup(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginMsg("");
    setLoading(false);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.message === 'User not found') {
          setLoginMsg('User not found');
        } else if (data.message === 'Invalid credentials') {
          setLoginMsg('Invalid credentials');
        } else {
          setLoginMsg(data.message || 'Login failed');
        }
      } else {
        setLoading(true);
        setUserName(data.user.name);
        setTimeout(() => {
          setShowLogin(false);
          setDashboard(true);
          setLoading(false);
        }, 1000);
      }
    } catch (err) {
      setLoginMsg('Network error');
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setSignupMsg("");
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: signupName, email: signupEmail, password: signupPassword })
      });
      const data = await res.json();
      if (!res.ok) {
        setSignupMsg(data.message || 'Signup failed');
      } else {
        setSignupMsg('Signup successful! You can now log in.');
        setTimeout(() => {
          setShowSignup(false);
          setShowLogin(true);
        }, 1200);
      }
    } catch (err) {
      setSignupMsg('Network error');
    }
  };

  const passwordChecks = getPasswordChecks(signupPassword);

  const handleForgotEmailSubmit = async (e) => {
    e.preventDefault();
    setForgotMsg("");
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail, password: "__dummy__" })
      });
      const data = await res.json();
      if (res.status === 404) {
        setForgotMsg('User not found');
      } else {
        setForgotStep(2);
        setForgotMsg("");
      }
    } catch (err) {
      setForgotMsg('Network error');
    }
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    setForgotMsg("");
    try {
      const res = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: forgotEmail, newPassword: forgotNewPassword })
      });
      const data = await res.json();
      if (!res.ok) {
        setForgotMsg(data.message || 'Failed to update password');
      } else {
        setForgotMsg('Password updated successfully!');
        setTimeout(() => {
          setShowForgot(false);
          setForgotStep(1);
          setForgotEmail("");
          setForgotNewPassword("");
          setForgotMsg("");
        }, 1200);
      }
    } catch (err) {
      setForgotMsg('Network error');
    }
  };

  const handleLangSelect = (lang) => {
    setSelectedLang(lang);
    setShowLangMenu(false);
  };

  const handleSignOut = () => {
    setDashboard(false);
    setUserName("");
    setShowProfileMenu(false);
    setActiveIcon(null);
    setSearchTerm("");
    setSelectedSection('all');
    setMyList([]);
  };

  const handleShowHelp = () => {
    setShowHelp(true);
    setShowProfileMenu(false);
  };

  const handleCloseHelp = () => setShowHelp(false);

  const handleShowManageProfile = () => {
    setShowManageProfile(true);
    setShowProfileMenu(false);
  };

  if (showHelp) {
    return <HelpCenter 
      userName={userName}
      activeIcon={activeIcon}
      setActiveIcon={setActiveIcon}
      onProfileMenu={() => setShowProfileMenu((v) => !v)}
      showProfileMenu={showProfileMenu}
      onSignOut={handleSignOut}
      onBack={() => setShowHelp(false)}
    />;
  }

  if (showManageProfile) {
    return <ManageProfile 
      userName={userName}
      activeIcon={activeIcon}
      setActiveIcon={setActiveIcon}
      onProfileMenu={() => setShowProfileMenu((v) => !v)}
      showProfileMenu={showProfileMenu}
      onSignOut={handleSignOut}
      onBack={() => setShowManageProfile(false)}
    />;
  }

  if (dashboard) {
    return <Dashboard 
      userName={userName} 
      searchTerm={searchTerm} 
      setSearchTerm={setSearchTerm} 
      selectedSection={selectedSection} 
      mainNav={mainNav} 
      myList={myList}
      onToggleMyList={handleToggleMyList}
      activeIcon={activeIcon}
      setActiveIcon={setActiveIcon}
      onProfileMenu={() => setShowProfileMenu((v) => !v)}
      showProfileMenu={showProfileMenu}
      onSignOut={handleSignOut}
      onShowHelp={handleShowHelp}
      onShowManageProfile={handleShowManageProfile}
    />;
  }

  return (
    <div className="streamnest-app">
      {!dashboard ? (
        <>
          <nav className="navbar">
            <img src={logo} alt="StreamNest Logo" className="logo-img" height={100} />
            <button className="login-btn" onClick={handleLoginOpen}>Login</button>
          </nav>
          <div className="slider">
            {slides.map((s, idx) => (
              <div
                key={idx}
                className={`slide${slide === idx ? ' active' : ''}`}
                style={{ backgroundImage: `url(${s.image})` }}
              >
                {slide === idx && (
                  <div className="hero-content">
                    <h1>Unlimited movies, TV shows, and more</h1>
                    <h2>Watch anywhere. Cancel anytime.</h2>
                    <p>Ready to watch? Click login to get started.</p>
                    <div className="login-box">
                      <button className="cta-btn" onClick={handleLoginOpen}>Get Started</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <Navbar
          onProfileMenu={() => setShowProfileMenu((v) => !v)}
          showProfileMenu={showProfileMenu}
          mainNav={mainNav}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      )}
      {showLogin && (
        <div className="modal-overlay">
          <div className="login-modal">
            <button className="close-btn" onClick={handleLoginClose}>&times;</button>
            <h2>Login</h2>
            <form onSubmit={handleLoginSubmit} className="login-form">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              {loginMsg && <div className="form-msg">{loginMsg}</div>}
              <button type="submit" className="cta-btn">Login</button>
            </form>
            <button className="switch-btn" style={{marginTop: 8}} onClick={() => { setShowLogin(false); setShowForgot(true); }}>Forgot Password</button>
            <p className="switch-modal">New to StreamNest? <button type="button" onClick={handleSignupOpen} className="switch-btn">Sign Up Now</button></p>
          </div>
        </div>
      )}
      {showSignup && (
        <div className="modal-overlay">
          <div className="login-modal">
            <button className="close-btn" onClick={handleSignupClose}>&times;</button>
            <h2>Sign Up</h2>
            <form onSubmit={handleSignupSubmit} className="login-form">
              <input
                type="text"
                placeholder="Name"
                value={signupName}
                onChange={e => setSignupName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={signupEmail}
                onChange={e => setSignupEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={e => setSignupPassword(e.target.value)}
                required
              />
              <ul className="password-suggestions">
                <li className={passwordChecks.length ? 'met' : ''}>At least 8 characters</li>
                <li className={passwordChecks.uppercase ? 'met' : ''}>At least one uppercase letter</li>
                <li className={passwordChecks.lowercase ? 'met' : ''}>At least one lowercase letter</li>
                <li className={passwordChecks.number ? 'met' : ''}>At least one number</li>
                <li className={passwordChecks.special ? 'met' : ''}>At least one special character</li>
              </ul>
              {signupMsg && <div className="form-msg">{signupMsg}</div>}
              <button type="submit" className="cta-btn">Sign Up</button>
            </form>
            <p className="switch-modal">Already have an account? <button type="button" onClick={handleLoginOpen} className="switch-btn">Login</button></p>
          </div>
        </div>
      )}
      {showForgot && (
        <div className="modal-overlay">
          <div className="login-modal">
            <button className="close-btn" onClick={() => { setShowForgot(false); setForgotStep(1); setForgotEmail(""); setForgotNewPassword(""); setForgotMsg(""); }}>&times;</button>
            <h2>Forgot Password</h2>
            {forgotStep === 1 ? (
              <form onSubmit={handleForgotEmailSubmit} className="login-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={forgotEmail}
                  onChange={e => setForgotEmail(e.target.value)}
                  required
                />
                {forgotMsg && <div className="form-msg">{forgotMsg}</div>}
                <button type="submit" className="cta-btn">Next</button>
              </form>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="login-form">
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={forgotNewPassword}
                  onChange={e => setForgotNewPassword(e.target.value)}
                  required
                />
                {forgotMsg && <div className="form-msg">{forgotMsg}</div>}
                <button type="submit" className="cta-btn">Update Password</button>
              </form>
            )}
          </div>
        </div>
      )}
      {loading && (
        <div className="fullscreen-loader-overlay">
          <div className="loader"></div>
        </div>
      )}
    </div>
  );
}

export default App;
