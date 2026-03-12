import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { Clock, Book, User, MapPin, Download, Filter } from 'lucide-react';

const TimetablePage = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState([]);
  const [activeDay, setActiveDay] = useState('Monday');

  useEffect(() => {
    const allSessions = getItem(KEYS.TIMETABLE);
    // Filter by department and year for students, or faculty ID for faculty
    if (user.role === 'student') {
      setTimetable(allSessions.filter(s => s.department === user.department && s.year === user.year));
    } else if (user.role === 'faculty') {
      setTimetable(allSessions.filter(s => s.facultyId === user.id));
    } else {
      setTimetable(allSessions);
    }
  }, [user]);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dailySessions = timetable.filter(s => s.day === activeDay).sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <Layout title="Weekly Timetable" subtitle="View and manage your academic schedule">
      <div className="page-container">
        {/* Day Selector */}
        <div className="card animate-fade-in" style={{ 
          display: 'flex', 
          background: 'white', 
          padding: '8px', 
          borderRadius: '20px', 
          marginBottom: '24px', 
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)', 
          overflowX: 'auto',
          border: '1px solid var(--border)'
        }}>
          {days.map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              style={{
                flex: 1,
                minWidth: '110px',
                padding: '14px',
                border: 'none',
                borderRadius: '14px',
                background: activeDay === day ? 'var(--primary-gradient)' : 'transparent',
                color: activeDay === day ? 'white' : 'var(--text-light)',
                fontWeight: 700,
                fontSize: '0.92rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              {day}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
          {dailySessions.map((session, idx) => (
            <div key={session.id} className="card animate-fade-in" style={{ 
              padding: '24px', 
              display: 'flex', 
              gap: '24px', 
              position: 'relative',
              overflow: 'hidden',
              animationDelay: `${idx * 100}ms`
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '6px', background: session.color || 'var(--primary)' }} />
              
              <div style={{ minWidth: '90px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderRight: '1px dashed #e2e8f0', paddingRight: '20px' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1a365d' }}>{session.startTime}</p>
                <div style={{ height: '20px', width: '1px', background: '#e2e8f0', margin: '4px 0' }} />
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>{session.endTime}</p>
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a365d' }}>{session.courseName}</h3>
                  <span style={{ padding: '4px 10px', borderRadius: '8px', background: 'rgba(15, 52, 96, 0.05)', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700 }}>
                    {session.courseCode}
                  </span>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                    <User size={14} /> {session.facultyName}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                    <MapPin size={14} /> {session.room}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                    <Book size={14} /> {session.department}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                    <Clock size={14} /> {session.year}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {dailySessions.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px', background: 'rgba(255,255,255,0.5)', borderRadius: '20px', border: '2px dashed #e2e8f0' }}>
              <Clock size={48} style={{ opacity: 0.1, marginBottom: '16px' }} />
              <p style={{ color: '#94a3b8', fontWeight: 500 }}>No scheduled classes for this day.</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button onClick={() => window.alert("This feature is coming soon!")} style={{ 
            padding: '12px 20px', 
            background: 'white', 
            color: '#1a365d', 
            borderRadius: '10px', 
            border: '1px solid #e2e8f0', 
            fontWeight: 600, 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            cursor: 'pointer'
          }}>
            <Filter size={18} /> Master Timetable
          </button>
          <button onClick={() => window.alert("This feature is coming soon!")} style={{ 
            padding: '12px 20px', 
            background: 'var(--primary)', 
            color: 'white', 
            borderRadius: '10px', 
            border: 'none', 
            fontWeight: 600, 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            cursor: 'pointer'
          }}>
            <Download size={18} /> Download PDF
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default TimetablePage;
