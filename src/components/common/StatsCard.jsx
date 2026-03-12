const StatsCard = ({ icon, title, value, change, changeType = 'positive', color = 'var(--primary)', delay = 0 }) => {
  return (
    <div
      className="card animate-fade-in-up"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: 'both',
      }}
    >
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-light)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
            {title}
          </p>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text)', lineHeight: 1.2 }}>
            {value}
          </h3>
          {change && (
            <p style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: changeType === 'positive' ? 'var(--success)' : changeType === 'negative' ? 'var(--danger)' : 'var(--text-light)',
              marginTop: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}>
              {changeType === 'positive' ? '↑' : changeType === 'negative' ? '↓' : ''} {change}
            </p>
          )}
        </div>
        <div style={{
          width: 50,
          height: 50,
          borderRadius: 12,
          background: `${color}12`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color,
          flexShrink: 0,
        }}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
