import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ size = 'md', text = 'Loading...', fullPage = false }) => {
  const sizes = {
    sm: 20,
    md: 32,
    lg: 48,
  };

  const spinnerSize = sizes[size] || sizes.md;

  const containerStyle = fullPage
    ? {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        gap: '12px',
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        gap: '12px',
      };

  return (
    <div style={containerStyle}>
      <Loader2
        size={spinnerSize}
        style={{
          animation: 'spin 1s linear infinite',
          color: 'var(--primary)',
        }}
      />
      {text && (
        <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', fontWeight: 500 }}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
