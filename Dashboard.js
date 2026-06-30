import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import Navbar from './Navbar';

function Dashboard({ userName, searchTerm, setSearchTerm, selectedSection, mainNav, myList = [], onToggleMyList, activeIcon, setActiveIcon, onProfileMenu, showProfileMenu, onSignOut, onShowHelp, onShowManageProfile }) {
  const [showInfo, setShowInfo] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoHover, setVideoHover] = useState(false);
  const [content, setContent] = useState({
    nextWatch: [],
    topMovies: [],
    shows: [],
    series: []
  });
  const [loading, setLoading] = useState(true);
  const videoRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const rowRefs = useRef([]);
  const sectionRefs = {
    nextWatch: useRef(null),
    topMovies: useRef(null),
    shows: useRef(null),
    series: useRef(null),
    mylist: useRef(null),
  };

  useEffect(() => {
    // Fetch content from database
    const fetchContent = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/dashboard-content');
        if (response.ok) {
          const data = await response.json();
          setContent(data);
        } else {
          console.error('Failed to fetch content');
        }
      } catch (error) {
        console.error('Error fetching content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      const fsElement = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement;
      setIsFullscreen(!!fsElement);
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (selectedSection && selectedSection !== 'all' && sectionRefs[selectedSection]?.current) {
      sectionRefs[selectedSection].current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedSection]);

  const handlePlayFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) {
        videoRef.current.msRequestFullscreen();
      }
      videoRef.current.play();
    }
  };

  const handleSkip = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const scrollRow = (rowRef, direction = 1) => {
    if (rowRef && rowRef.current) {
      rowRef.current.scrollBy({ left: 300 * direction, behavior: 'smooth' });
    }
  };

  const isSearchActive = searchTerm && searchTerm.trim() !== "";

  const renderSection = (title, items, type = 'default', sectionIndex) => {
    if (!rowRefs.current[sectionIndex]) {
      rowRefs.current[sectionIndex] = React.createRef();
    }
    const rowRef = rowRefs.current[sectionIndex];
    const sectionKey = type === 'top10' ? 'topMovies' : type; 

    const rowClassName = `content-row ${type === 'mylist' ? 'my-list-row' : ''}`;

    return (
      <div className="content-section" ref={sectionRefs[sectionKey]}>
        <h2 className="section-title">{title}</h2>
        <div style={{ position: 'relative' }}>
          {/* Left arrow for scrolling left */}
          {!isSearchActive && (
            <button
              className="scroll-arrow-btn left"
              onClick={() => scrollRow(rowRef, -1)}
              style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 30 }}
              aria-label="Scroll left"
            >
              {'<'}
            </button>
          )}
          <div className={rowClassName} ref={rowRef}>
            {items.map((item) => {
              const isHovered = hoveredCard === item.id;
              const isAdded = myList.some(i => i.id === item.id);
              return (
                <div
                  key={item.id}
                  className={`content-card${isHovered ? ' expanded-card' : ''}`}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="card-image-container">
                    <img src={item.image_url} alt={item.title} className="card-image" />
                    <div className="card-overlay">
                      <div className="overlay-icons">
                        <button className="overlay-icon-btn" title="Play">▶</button>
                        <button className="overlay-icon-btn" title={isAdded ? "Remove from List" : "Add to List"} onClick={() => onToggleMyList(item)}>
                          {isAdded ? '✓' : '＋'}
                        </button>
                        <button className="overlay-icon-btn" title="Download">⬇</button>
                        <button className="overlay-icon-btn" title="More Info">ℹ</button>
                      </div>
                    </div>
                    {type === 'top10' && item.rank_position && (
                      <div className="rank-badge">{item.rank_position}</div>
                    )}
                  </div>
                  <div className="card-info">
                    <h3 className="card-title">{item.title}</h3>
                    {type === 'shows' && item.host && <p className="card-subtitle">{item.host}</p>}
                    {type === 'series' && item.seasons && <p className="card-subtitle">{item.seasons} Seasons</p>}
                    {item.rating && <p className="card-rating">⭐ {item.rating}</p>}
                    {item.description && (
                      <p className="card-description">
                        {isHovered
                          ? item.description
                          : item.description.length > 35
                            ? item.description.slice(0, 35) + '...'
                            : item.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          {/* Right arrow for scrolling right */}
          {!isSearchActive && (
            <button
              className="scroll-arrow-btn"
              onClick={() => scrollRow(rowRef, 1)}
              style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', zIndex: 30 }}
              aria-label="Scroll right"
            >
              {'>'}
            </button>
          )}
        </div>
      </div>
    );
  };

  // Filter and prioritize content based on searchTerm
  let prioritizedContent = content;
  if (searchTerm && searchTerm.trim() !== "") {
    const lowerSearch = searchTerm.toLowerCase();
    prioritizedContent = {
      nextWatch: content.nextWatch.filter(item => item.title.toLowerCase().includes(lowerSearch)),
      topMovies: content.topMovies.filter(item => item.title.toLowerCase().includes(lowerSearch)),
      shows: content.shows.filter(item => item.title.toLowerCase().includes(lowerSearch)),
      series: content.series.filter(item => item.title.toLowerCase().includes(lowerSearch)),
    };
    // If all are empty, fall back to original content
    if (
      prioritizedContent.nextWatch.length === 0 &&
      prioritizedContent.topMovies.length === 0 &&
      prioritizedContent.shows.length === 0 &&
      prioritizedContent.series.length === 0
    ) {
      prioritizedContent = content;
    }
  }

  if (loading) {
    return (
      <div className="streamnest-app">
        <Navbar mainNav={mainNav} searchTerm={searchTerm} setSearchTerm={setSearchTerm} activeIcon={activeIcon} setActiveIcon={setActiveIcon} onProfileMenu={onProfileMenu} showProfileMenu={showProfileMenu} userName={userName} onSignOut={onSignOut} onShowHelp={onShowHelp} onShowManageProfile={onShowManageProfile} />
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="streamnest-app">
      <Navbar mainNav={mainNav} searchTerm={searchTerm} setSearchTerm={setSearchTerm} activeIcon={activeIcon} setActiveIcon={setActiveIcon} onProfileMenu={onProfileMenu} showProfileMenu={showProfileMenu} userName={userName} onSignOut={onSignOut} onShowHelp={onShowHelp} onShowManageProfile={onShowManageProfile} />
      <div className="hero-section">
        <div
          onMouseEnter={() => setVideoHover(true)}
          onMouseLeave={() => setVideoHover(false)}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        >
          <video
            ref={videoRef}
            className="hero-video"
            src="/trailer.mp4"
            autoPlay
            loop
            playsInline
            controls={false}
            onContextMenu={e => e.preventDefault()}
          />
          {isFullscreen && videoHover && (
            <div className="video-controls-overlay fullscreen-controls">
              <button className="video-skip-btn fullscreen-skip" onClick={() => handleSkip(-10)} title="Back 10 seconds">⏪</button>
              <button className="video-skip-btn fullscreen-skip" onClick={() => handleSkip(10)} title="Forward 10 seconds">⏩</button>
            </div>
          )}
        </div>
        <div className="hero-overlay">
          <div className="hero-logo">F1 - Official Trailer</div>
          <div className="hero-buttons">
            <button className="hero-play-btn" onClick={handlePlayFullscreen}>▶ Play</button>
            <button className="hero-info-btn" onClick={() => setShowInfo(true)}>ℹ More Info</button>
          </div>
          <div className="hero-caption">Experience the thrill of Formula 1. Speed, drama, and glory await.</div>
        </div>
        {showInfo && (
          <div className="info-modal">
            <button className="close-btn" onClick={() => setShowInfo(false)}>&times;</button>
            <h2>F1 - Official Trailer</h2>
            <p><strong>About:</strong> Brad Pitt stars in this high-octane racing drama set in the world of Formula 1. Experience the thrill, speed, and drama as a veteran driver returns to the track for one last shot at glory. Coming 2025.</p>
            <ul>
              <li><strong>Starring:</strong> Brad Pitt, Damson Idris, Kerry Condon</li>
              <li><strong>Director:</strong> Joseph Kosinski</li>
              <li><strong>Genre:</strong> Sports, Drama, Action</li>
              <li><strong>Release:</strong> 2025</li>
            </ul>
          </div>
        )}
      </div>
      
      {/* Dashboard Content Sections */}
      <div className="dashboard-content">
        {(!selectedSection || selectedSection === 'all') && (
          <>
            {renderSection("Your Next Watch", prioritizedContent.nextWatch, 'nextWatch', 0)}
            {renderSection("Top 10 Movies", prioritizedContent.topMovies, 'topMovies', 1)}
            {renderSection("Shows", prioritizedContent.shows, 'shows', 2)}
            {renderSection("Series", prioritizedContent.series, 'series', 3)}
          </>
        )}
        {selectedSection === 'shows' && renderSection("Shows", prioritizedContent.shows, 'shows', 2)}
        {selectedSection === 'topMovies' && renderSection("Movies", prioritizedContent.topMovies, 'topMovies', 1)}
        {selectedSection === 'series' && renderSection("Series", prioritizedContent.series, 'series', 3)}
        {selectedSection === 'mylist' && (
          myList.length > 0 
            ? renderSection("My List", myList, 'mylist', 4)
            : <div className="empty-list-message" ref={sectionRefs.mylist}>Your list is empty. Add shows and movies to watch them later.</div>
        )}
      </div>
    </div>
  );
}

export default Dashboard; 