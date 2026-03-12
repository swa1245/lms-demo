const Avatar = ({ name, size = 40, className = '' }) => {
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name[0].toUpperCase();
  };

  const getColor = (name) => {
    const colors = [
      '#0f3460', '#e94560', '#f5a623', '#10b981',
      '#6366f1', '#ec4899', '#14b8a6', '#f97316',
      '#8b5cf6', '#06b6d4',
    ];
    if (!name) return colors[0];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${getColor(name)}, ${getColor(name)}dd)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: size * 0.38,
        fontWeight: 700,
        flexShrink: 0,
        letterSpacing: '0.5px',
      }}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
