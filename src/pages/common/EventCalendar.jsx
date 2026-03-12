import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter, MapPin, Clock, Info } from 'lucide-react';

const EventCalendar = () => {
  const [events, setEvents] = useState([]);
  const [currentDate] = useState(new Date(2026, 2, 11)); // March 2026 for demo
  const [viewDate, setViewDate] = useState(new Date(2026, 2, 11));

  useEffect(() => {
    setEvents(getItem(KEYS.EVENTS));
  }, []);

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const renderCalendar = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const totalDays = daysInMonth(year, month);
    const startOffset = firstDayOfMonth(year, month);
    const prevMonthDays = daysInMonth(year, month - 1);

    const days = [];
    
    // Previous month padding
    for (let i = startOffset - 1; i >= 0; i--) {
      days.push(<div key={`prev-${i}`} style={{ height: '120px', padding: '10px', background: '#f8fafc', color: '#cbd5e1', border: '1px solid #f1f5f9' }}>{prevMonthDays - i}</div>);
    }

    // Current month
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${d.toString().padStart(2, '0')}/${(month + 1).toString().padStart(2, '0')}/${year}`;
      const dayEvents = events.filter(e => e.date === dateStr);
      const isToday = d === 11 && month === 2 && year === 2026;

      days.push(
        <div key={d} style={{ 
          height: '120px', 
          padding: '10px', 
          background: 'white', 
          border: '1px solid #f1f5f9',
          position: 'relative'
        }}>
          <span style={{ 
            fontSize: '0.9rem', 
            fontWeight: 700, 
            color: isToday ? 'white' : '#475569',
            background: isToday ? 'var(--primary)' : 'transparent',
            width: '24px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            marginBottom: '5px'
          }}>
            {d}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {dayEvents.map(e => (
              <div key={e.id} style={{ 
                fontSize: '0.7rem', 
                padding: '2px 6px', 
                background: e.color || '#0f3460', 
                color: 'white', 
                borderRadius: '4px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                fontWeight: 600
              }}>
                {e.title}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <Layout title="College Calendar" subtitle="Keep track of academic events, holidays, and deadlines">
      <div style={{ padding: '24px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        {/* Main Calendar View */}
        <div style={{ flex: 1, minWidth: '600px', background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>
              {viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white' }}><ChevronLeft size={18} /></button>
              <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white' }}><ChevronRight size={18} /></button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', marginBottom: '10px' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>{day}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderRadius: '12px', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
            {renderCalendar()}
          </div>
        </div>

        {/* Upcoming Events Panel */}
        <div style={{ width: '350px', background: 'white', borderRadius: '20px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Clock size={20} /> Upcoming Events
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {events.slice(0, 5).map(event => (
              <div key={event.id} style={{ display: 'flex', gap: '15px' }}>
                <div style={{ 
                  minWidth: '50px', 
                  height: '60px', 
                  background: '#f8fafc', 
                  borderRadius: '12px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  borderTop: `4px solid ${event.color || '#0f3460'}`
                }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>MAR</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1e293b' }}>{event.date.split('/')[0]}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>{event.title}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#64748b' }}>
                    <MapPin size={12} /> {event.venue}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '30px', padding: '16px', borderRadius: '12px', background: 'rgba(15, 52, 96, 0.05)', display: 'flex', gap: '10px' }}>
            <Info size={18} color="var(--primary)" />
            <p style={{ fontSize: '0.75rem', color: '#475569', lineHeight: '1.5' }}>
              Academic schedule for Semester 5 is now finalized. Check the Exam section for individual hall tickets.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EventCalendar;
