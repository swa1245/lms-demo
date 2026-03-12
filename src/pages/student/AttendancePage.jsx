import Layout from '../../components/common/Layout';
import { useAuth } from '../../context/AuthContext';
import { getItem, KEYS } from '../../utils/storage';
import { CalendarCheck, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const AttendancePage = () => {
  const { user } = useAuth();
  const courses = getItem(KEYS.COURSES).filter(c => c.department === user?.department);
  const attendance = getItem(KEYS.ATTENDANCE);

  // Calculate per-course attendance
  const courseAttendance = courses.map(course => {
    const records = attendance.filter(a => a.courseId === course.id);
    let totalPresent = 0;
    let totalClasses = 0;

    records.forEach(record => {
      const studentRecord = record.records.find(r => r.studentId === user?.id);
      if (studentRecord) {
        totalClasses++;
        if (studentRecord.status === 'present') totalPresent++;
      }
    });

    const percentage = totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : user?.attendance || 85;
    const status = percentage >= 85 ? 'safe' : percentage >= 75 ? 'warning' : 'critical';

    return {
      ...course,
      attended: totalPresent,
      total: totalClasses || 30,
      percentage: totalClasses > 0 ? percentage : user?.attendance || 85,
      status,
    };
  });

  const overallAttendance = user?.attendance || 0;

  // Generate a simple monthly calendar
  const generateCalendar = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: null, status: null });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${String(d).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
      let dayStatus = null;

      if (d <= now.getDate()) {
        const dayOfWeek = new Date(year, month, d).getDay();
        if (dayOfWeek === 0) {
          dayStatus = 'holiday';
        } else {
          const dayAttendance = attendance.find(a => a.date === dateStr);
          if (dayAttendance) {
            const studentRec = dayAttendance.records.find(r => r.studentId === user?.id);
            dayStatus = studentRec?.status || (Math.random() > 0.15 ? 'present' : 'absent');
          } else {
            dayStatus = Math.random() > 0.12 ? 'present' : 'absent';
          }
        }
      }

      days.push({ day: d, status: dayStatus });
    }

    return days;
  };

  const calendarDays = generateCalendar();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const currentMonth = monthNames[new Date().getMonth()];
  const currentYear = new Date().getFullYear();

  const statusConfig = {
    safe: { color: 'var(--success)', bg: '#d1fae5', label: '✅ Safe', text: 'Keep it up!' },
    warning: { color: 'var(--warning)', bg: '#fef3c7', label: '⚠️ Warning', text: 'Maintain regularity' },
    critical: { color: 'var(--danger)', bg: '#fee2e2', label: '🚨 Critical', text: 'Below minimum!' },
  };

  return (
    <Layout title="Attendance" subtitle="Track your attendance across courses">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">📊 My Attendance</h2>
        </div>

        {/* Overall Attendance */}
        <div className="card animate-fade-in" style={{
          padding: '28px',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, var(--primary) 0%, #1a1a2e 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          flexWrap: 'wrap',
        }}>
          <div style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
            <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="38" stroke="rgba(255,255,255,0.15)" strokeWidth="8" fill="none" />
              <circle
                cx="50" cy="50" r="38"
                stroke={overallAttendance >= 85 ? 'var(--success)' : overallAttendance >= 75 ? 'var(--warning)' : 'var(--danger)'}
                strokeWidth="8" fill="none"
                strokeDasharray={`${2 * Math.PI * 38}`}
                strokeDashoffset={`${2 * Math.PI * 38 * (1 - overallAttendance / 100)}`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{overallAttendance}%</span>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '4px' }}>Overall Attendance</h3>
            <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
              {overallAttendance >= 75 ? 'Your attendance is above the minimum requirement' : 'Warning: Your attendance is below 75%!'}
            </p>
          </div>
        </div>

        <div className="grid-60-40">
          {/* Course-wise Attendance */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Course-wise Attendance</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {courseAttendance.map((course, idx) => {
                const config = statusConfig[course.status];
                return (
                  <div key={course.id} className="card animate-fade-in" style={{ animationDelay: `${idx * 80}ms`, animationFillMode: 'both' }}>
                    <div style={{ padding: '18px 20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                        <div>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{course.name}</h4>
                          <p style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{course.facultyName} • {course.code}</p>
                        </div>
                        <span className="badge" style={{ background: config.bg, color: config.color, fontWeight: 700 }}>
                          {config.label}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{course.attended}/{course.total} classes</span>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: config.color }}>{course.percentage}%</span>
                          </div>
                          <div className="progress-bar" style={{ height: '10px' }}>
                            <div className="progress-fill" style={{ width: `${course.percentage}%`, background: config.color }} />
                          </div>
                        </div>
                      </div>

                      {course.status === 'critical' && (
                        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--danger)' }}>
                          <AlertTriangle size={14} />
                          <span>Attend more classes to reach the minimum 75% requirement</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Calendar */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>📅 {currentMonth} {currentYear}</h3>
            <div className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center' }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-light)', padding: '6px 0', textTransform: 'uppercase' }}>{d}</div>
                ))}
                {calendarDays.map((day, idx) => (
                  <div key={idx} style={{
                    padding: '8px 2px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    background: !day.day ? 'transparent' :
                      day.status === 'present' ? '#d1fae5' :
                      day.status === 'absent' ? '#fee2e2' :
                      day.status === 'holiday' ? '#e0e7ff' : 'transparent',
                    color: !day.day ? 'transparent' :
                      day.status === 'present' ? '#065f46' :
                      day.status === 'absent' ? '#991b1b' :
                      day.status === 'holiday' ? '#3730a3' : 'var(--text-light)',
                    cursor: day.day ? 'pointer' : 'default',
                  }}>
                    {day.day || ''}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  { label: 'Present', color: '#d1fae5', textColor: '#065f46' },
                  { label: 'Absent', color: '#fee2e2', textColor: '#991b1b' },
                  { label: 'Holiday', color: '#e0e7ff', textColor: '#3730a3' },
                ].map(l => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem' }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
                    <span style={{ color: 'var(--text-light)', fontWeight: 500 }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AttendancePage;
