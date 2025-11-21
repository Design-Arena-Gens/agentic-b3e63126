import { useState, useEffect } from 'react';

export default function Home() {
  const [glowIntensity, setGlowIntensity] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIntensity(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <div style={{
        ...styles.haloRing,
        boxShadow: `0 0 ${20 + glowIntensity}px rgba(0, 255, 255, 0.8),
                    0 0 ${40 + glowIntensity * 2}px rgba(0, 200, 255, 0.6),
                    inset 0 0 ${30 + glowIntensity}px rgba(0, 255, 255, 0.4)`
      }}>
        <h1 style={styles.title}>HALO</h1>
      </div>
      <p style={styles.subtitle}>Master Chief stands ready</p>
      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Shield</span>
          <div style={styles.statBar}>
            <div style={{...styles.statFill, width: '100%', background: 'linear-gradient(90deg, #00ffff, #0099ff)'}}></div>
          </div>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statLabel}>Health</span>
          <div style={styles.statBar}>
            <div style={{...styles.statFill, width: '85%', background: 'linear-gradient(90deg, #00ff00, #00cc00)'}}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f3460 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '20px',
  },
  haloRing: {
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    border: '4px solid rgba(0, 255, 255, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(circle, rgba(0, 100, 150, 0.2) 0%, rgba(0, 50, 100, 0.1) 100%)',
    position: 'relative',
    animation: 'rotate 20s linear infinite',
  },
  title: {
    fontSize: '72px',
    fontWeight: 'bold',
    color: '#00ffff',
    textShadow: '0 0 20px rgba(0, 255, 255, 0.8), 0 0 40px rgba(0, 200, 255, 0.6)',
    margin: 0,
    letterSpacing: '8px',
  },
  subtitle: {
    marginTop: '40px',
    fontSize: '24px',
    color: '#aaaaaa',
    textTransform: 'uppercase',
    letterSpacing: '3px',
  },
  stats: {
    marginTop: '60px',
    width: '400px',
    maxWidth: '90vw',
  },
  statItem: {
    marginBottom: '20px',
  },
  statLabel: {
    color: '#00ffff',
    fontSize: '14px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    marginBottom: '8px',
    display: 'block',
  },
  statBar: {
    width: '100%',
    height: '12px',
    background: 'rgba(0, 50, 100, 0.5)',
    borderRadius: '6px',
    overflow: 'hidden',
    border: '1px solid rgba(0, 255, 255, 0.3)',
  },
  statFill: {
    height: '100%',
    transition: 'width 0.3s ease',
  },
};
