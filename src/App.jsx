import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Utensils,
  Users,
  ChevronRight,
  Clock,
  ArrowLeft,
  Navigation,
  CheckCircle2,
  User,
  Zap,
  Home,
  Map,
  Compass,
  Search,
  Wifi,
  Battery
} from 'lucide-react';
import { DESTINATIONS, GUIDES, getLivePulse } from './mockData';

// --- Components ---

const StatusBar = () => (
  <div className="status-bar">
    <span>11:58</span>
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <Wifi size={14} />
      <Battery size={14} />
    </div>
  </div>
);

const BottomNav = ({ activeTab, setActiveTab }) => (
  <div className="bottom-nav">
    <div
      className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
      onClick={() => setActiveTab('home')}
    >
      <Home className="nav-icon" size={24} />
      <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>HOME</span>
    </div>
    <div
      className={`nav-item ${activeTab === 'pulse' ? 'active' : ''}`}
      onClick={() => setActiveTab('pulse')}
    >
      <Map className="nav-icon" size={24} />
      <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>PULSE</span>
    </div>
    <div
      className={`nav-item ${activeTab === 'guides' ? 'active' : ''}`}
      onClick={() => setActiveTab('guides')}
    >
      <Compass className="nav-icon" size={24} />
      <span style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>GUIDES</span>
    </div>
  </div>
);

const IntentCard = ({ intent, isSelected, onClick }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="glass-card"
    onClick={onClick}
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '1.5rem',
      border: isSelected ? `2px solid ${intent.color}` : '1px solid var(--glass-border)',
      background: isSelected ? `rgba(255,255,255,0.05)` : 'var(--glass)'
    }}
  >
    <div style={{
      color: intent.color,
      background: `${intent.color}20`,
      padding: '0.75rem',
      borderRadius: '16px'
    }}>
      {intent.icon}
    </div>
    <span style={{ fontWeight: '700', fontSize: '1rem' }}>{intent.label}</span>
  </motion.div>
);

// --- Main App ---

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [screen, setScreen] = useState('home'); // home, pulse, recommendation
  const [selectedIntent, setSelectedIntent] = useState(null);
  const [liveData, setLiveData] = useState(getLivePulse(DESTINATIONS));

  // Simulating real-time local updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(getLivePulse(DESTINATIONS));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const intents = [
    { id: 'Peace', icon: <Heart size={24} />, label: 'Peace', color: '#60a5fa' },
    { id: 'Spiritual', icon: <Sparkles size={24} />, label: 'Spiritual', color: '#fbbf24' },
    { id: 'Food', icon: <Utensils size={24} />, label: 'Food', color: '#34d399' },
    { id: 'Low Crowd', icon: <Users size={24} />, label: 'Low Crowd', color: '#a78bfa' },
  ];

  const handleIntentSelect = (intent) => {
    setSelectedIntent(intent);
    setActiveTab('pulse');
  };

  const filteredData = useMemo(() => {
    if (!selectedIntent) return liveData;
    return liveData.filter(d => d.category === selectedIntent.id);
  }, [selectedIntent, liveData]);

  const recommendation = useMemo(() => {
    if (!selectedIntent) return null;
    const sorted = [...filteredData].sort((a, b) => {
      if (a.currentCrowd !== b.currentCrowd) return a.currentCrowd - b.currentCrowd;
      return b.comfortScore - a.comfortScore;
    });
    return { best: sorted[0], backup: sorted[1] };
  }, [selectedIntent, filteredData]);

  return (
    <div className="app-container">
      <StatusBar />

      <div className="scroll-area">
        <AnimatePresence mode="wait">

          {/* HOME SCREEN */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <header style={{ marginBottom: '2rem', marginTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Pulse<span style={{ color: 'var(--primary)' }}>TN</span></h1>
                  <div style={{ position: 'relative' }}>
                    <div className="animate-pulse" style={{ position: 'absolute', inset: -4, borderRadius: '50%', background: 'var(--accent)', opacity: 0.3 }}></div>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', position: 'relative' }}></div>
                  </div>
                </div>
                <p style={{ opacity: 0.5, fontSize: '0.9rem' }}>Real-time Tamil Nadu Tourism Pulse</p>
              </header>

              <div className="search-bar">
                <Search size={18} />
                <span>Search destinations...</span>
              </div>

              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', fontWeight: '700' }}>Choose your vibe</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {intents.map((intent) => (
                  <IntentCard
                    key={intent.id}
                    intent={intent}
                    isSelected={selectedIntent?.id === intent.id}
                    onClick={() => handleIntentSelect(intent)}
                  />
                ))}
              </div>

              <div style={{ marginTop: '2.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Trending Near You</h3>
                <div className="glass-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'linear-gradient(to right, rgba(96, 165, 250, 0.1), transparent)' }}>
                  <div style={{ width: 60, height: 60, borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Map size={24} color="#60a5fa" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem' }}>Shore Temple</h4>
                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>Mahabalipuram • 2km away</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* PULSE SCREEN */}
          {activeTab === 'pulse' && (
            <motion.div
              key="pulse"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', marginTop: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Live Local Pulse</h2>
                <div style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--primary)' }}>
                  AUTO-UPDATE ON
                </div>
              </div>

              <div className="chip-group" style={{ marginBottom: '1.5rem' }}>
                {intents.map(intent => (
                  <div
                    key={intent.id}
                    className={`chip ${selectedIntent?.id === intent.id ? 'active' : ''}`}
                    onClick={() => setSelectedIntent(intent)}
                  >
                    {intent.label}
                  </div>
                ))}
                <div className={`chip ${!selectedIntent ? 'active' : ''}`} onClick={() => setSelectedIntent(null)}>All</div>
              </div>

              {recommendation?.best && (
                <div
                  className="glass-card"
                  style={{
                    marginBottom: '2rem',
                    border: '1px solid var(--primary)',
                    background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), transparent)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--primary)', color: '#000', padding: '4px 12px', fontSize: '0.65rem', fontWeight: '900', borderBottomLeftRadius: '12px' }}>
                    SMART PICK
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{recommendation.best.name}</h3>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
                    {recommendation.best.tags.map(tag => (
                      <span key={tag} style={{ fontSize: '0.6rem', color: 'var(--primary)', fontWeight: 'bold' }}>#{tag.toUpperCase()}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--accent)' }}>
                      <CheckCircle2 size={14} /> Perfect for {selectedIntent?.label || 'you'}
                    </div>
                    <button
                      onClick={() => setScreen('recommendation')}
                      style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      Details <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredData.map((dest) => (
                  <div key={dest.id} className="glass-card" style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>{dest.name}</h4>
                        <p style={{ fontSize: '0.75rem', opacity: 0.5 }}>{dest.location}</p>
                      </div>
                      <span className={`badge badge-${dest.crowdStatus.toLowerCase()}`}>
                        {dest.crowdStatus}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', opacity: 0.8 }}>
                          <Zap size={14} color="var(--primary)" /> {dest.comfortScore}/5
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', opacity: 0.6 }}>
                          <Clock size={14} /> {dest.lastUpdated}
                        </div>
                      </div>
                      <ChevronRight size={16} opacity={0.3} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* GUIDES SCREEN */}
          {activeTab === 'guides' && (
            <motion.div
              key="guides"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1.5rem', marginTop: '1rem' }}>Local Experts</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {GUIDES.map(guide => (
                  <div key={guide.id} className="glass-card" style={{ position: 'relative' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ width: 64, height: 64, borderRadius: '20px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={32} color="var(--secondary)" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{guide.name}</h4>
                          <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary)' }}>★ {guide.rating}</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: '0.5rem' }}>{guide.speciality}</p>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {guide.languages.map(l => (
                            <span key={l} style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)' }}>{l}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div style={{ marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: guide.available ? 'var(--accent)' : '#94a3b8', fontWeight: 'bold' }}>
                        {guide.available ? '● AVAILABLE NOW' : '○ UNAVAILABLE'}
                      </span>
                      <button style={{ background: 'var(--secondary)', color: 'white', border: 'none', padding: '6px 16px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        Request
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* RECOMMENDATION OVERLAY */}
      <AnimatePresence>
        {screen === 'recommendation' && recommendation && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: '#020617',
              zIndex: 2000,
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              <div
                onClick={() => setScreen('home')}
                style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem', borderRadius: '12px' }}
              >
                <ArrowLeft size={20} />
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Recommendation</h2>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              <div className="glass-card" style={{ border: '2px solid var(--primary)', padding: '2rem', marginBottom: '2rem' }}>
                <span style={{ color: 'var(--primary)', fontWeight: '900', fontSize: '0.75rem', letterSpacing: '0.1em' }}>TOP DESTINATION</span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '800', margin: '0.5rem 0' }}>{recommendation.best.name}</h3>
                <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>{recommendation.best.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', opacity: 0.5 }}>CROWD</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)' }}>{recommendation.best.currentCrowd}%</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '16px', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', opacity: 0.5 }}>COMFORT</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--accent)' }}>{recommendation.best.comfortScore}/5</div>
                  </div>
                </div>

                <div className="glass-card" style={{ background: 'rgba(251, 191, 36, 0.05)', borderColor: 'rgba(251, 191, 36, 0.2)' }}>
                  <p style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Sparkles size={14} /> Why this works now:
                  </p>
                  <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                    Currently experiencing {recommendation.best.crowdStatus} crowds. Perfect for a {selectedIntent?.label.toLowerCase()} experience at this hour.
                  </p>
                </div>
              </div>

              <button className="btn-primary" style={{ marginBottom: '1rem' }}>
                <Navigation size={20} /> Start Journey
              </button>

              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ fontSize: '0.9rem', opacity: 0.5, marginBottom: '1rem' }}>Backup Choice</h4>
                <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{recommendation.backup.name}</span>
                  <ChevronRight size={18} opacity={0.3} />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;
