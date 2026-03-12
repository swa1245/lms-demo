import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Avatar from './Avatar';
import { Bell, Menu, Search, LogOut, User, ChevronDown } from 'lucide-react';
import { getItem, KEYS } from '../../utils/storage';

const Header = ({ title, subtitle, onMenuClick }) => {
  const { user, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const notifications = getItem(KEYS.NOTIFICATIONS).filter(n => n.userId === user?.id);
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const notifTypeColors = {
    grade: 'var(--success)',
    assignment: 'var(--primary)',
    warning: 'var(--warning)',
    info: 'var(--primary)',
    report: 'var(--accent)',
  };

  return (
    <header style={{
      height: '76px',
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
    }}>
      {/* Left: Menu + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={onMenuClick}
          className="header-menu-btn"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: '8px',
            color: 'var(--text)',
          }}
        >
          <Menu size={22} />
        </button>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>{title}</h1>
          {subtitle && <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 500 }}>{subtitle}</p>}
        </div>
      </div>

      {/* Right: Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* Notification Bell */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            style={{
              position: 'relative',
              background: showNotifications ? 'var(--bg)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '10px',
              color: 'var(--text-light)',
              transition: 'all 0.2s',
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '4px',
                right: '4px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: 'var(--accent)',
                color: 'white',
                fontSize: '0.65rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '8px',
              width: '380px',
              background: 'var(--white)',
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
              border: '1px solid var(--border)',
              animation: 'slideDown 0.2s ease',
              overflow: 'hidden',
              maxHeight: '400px',
              overflowY: 'auto',
            }}>
              <div style={{ padding: '16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Notifications</h3>
                <span className="badge badge-accent">{unreadCount} new</span>
              </div>
              {notifications.length === 0 ? (
                <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                  No notifications
                </div>
              ) : (
                notifications.slice(0, 6).map(notif => (
                  <div
                    key={notif.id}
                    style={{
                      padding: '12px 16px',
                      borderBottom: '1px solid var(--border)',
                      background: notif.read ? 'transparent' : 'rgba(15,52,96,0.02)',
                      cursor: 'pointer',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = notif.read ? 'transparent' : 'rgba(15,52,96,0.02)'}
                  >
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <div style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: notif.read ? 'transparent' : notifTypeColors[notif.type] || 'var(--primary)',
                        flexShrink: 0,
                        marginTop: '6px',
                      }} />
                      <div>
                        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', marginBottom: '2px' }}>{notif.title}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', lineHeight: 1.4 }}>{notif.message}</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: '4px', fontWeight: 500 }}>{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div ref={profileRef} style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: showProfile ? 'var(--bg)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '6px 10px',
              borderRadius: '10px',
              transition: 'all 0.2s',
            }}
          >
            <Avatar name={user?.name} size={32} />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name?.split(' ')[0]}
            </span>
            <ChevronDown size={14} style={{ color: 'var(--text-light)' }} />
          </button>

          {showProfile && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '8px',
              width: '220px',
              background: 'var(--white)',
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
              border: '1px solid var(--border)',
              animation: 'slideDown 0.2s ease',
              overflow: 'hidden',
              padding: '8px',
            }}>
              <div style={{ padding: '12px', borderBottom: '1px solid var(--border)', marginBottom: '4px' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{user?.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{user?.email}</p>
              </div>
              <button
                onClick={logout}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 12px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'var(--danger)',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#fee2e2'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .header-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
