import React from 'react';

const StatsCard = ({ icon: Icon, title, value, unit, description, glowColor = 'primary' }) => {
  const glowClass = glowColor === 'cyan' ? 'glow-cyan' : glowColor === 'emerald' ? 'glow-emerald' : 'glow-primary';
  const accentColor = 
    glowColor === 'cyan' ? 'var(--color-cyan)' : 
    glowColor === 'emerald' ? 'var(--color-emerald)' : 
    glowColor === 'rose' ? 'var(--color-rose)' : 
    'var(--color-primary)';

  return (
    <div 
      className={`glass-container ${glowClass}`} 
      style={{
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      {/* Decorative Glow Spot */}
      <div style={{
        position: 'absolute',
        top: '-20px',
        right: '-20px',
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: accentColor,
        filter: 'blur(45px)',
        opacity: '0.15',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {title}
        </span>
        <div style={{
          background: `rgba(${glowColor === 'cyan' ? '6, 182, 212' : glowColor === 'emerald' ? '16, 185, 129' : '99, 102, 241'}, 0.1)`,
          border: `1px solid rgba(${glowColor === 'cyan' ? '6, 182, 212' : glowColor === 'emerald' ? '16, 185, 129' : '99, 102, 241'}, 0.25)`,
          padding: '8px',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: accentColor
        }}>
          <Icon size={20} />
        </div>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-white)' }}>
            {value}
          </span>
          {unit && (
            <span style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-secondary)' }}>
              {unit}
            </span>
          )}
        </div>
        
        {description && (
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px', fontWeight: '500' }}>
            {description}
          </p>
        )}
      </div>

      <style>{`
        .glow-emerald:hover {
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.15);
        }
      `}</style>
    </div>
  );
};

export default StatsCard;
