import Layout from '../../components/common/Layout';
import StatsCard from '../../components/common/StatsCard';
import Avatar from '../../components/common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { getItem, KEYS } from '../../utils/storage';
import { BookOpen, CalendarCheck, Award, ClipboardList, Clock, ArrowRight, AlertCircle, Trophy, TrendingUp, FileText, Library } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const courses = getItem(KEYS.COURSES).filter(c => c.department === user?.department);
  const assignments = getItem(KEYS.ASSIGNMENTS);
  const submissions = getItem(KEYS.SUBMISSIONS).filter(s => s.studentId === user?.id);
  const notifications = getItem(KEYS.NOTIFICATIONS).filter(n => n.userId === user?.id);
  const allQuizResults = getItem(KEYS.QUIZ_RESULTS) || [];
  const borrowedBooksCount = getItem(KEYS.LIBRARY).filter(b => b.issuedTo?.some(i => i.studentId === user?.id && !i.returned)).length;

  const submittedIds = new Set(submissions.map(s => s.assignmentId));
  const relevantAssignments = assignments.filter(a => courses.some(c => c.id === a.courseId));
  const pendingAssignments = relevantAssignments.filter(a => a.status === 'active' && !submittedIds.has(a.id));
  const recentGraded = submissions.filter(s => s.status === 'graded').slice(-3).reverse();
  const unreadNotifs = notifications.filter(n => !n.read);

  // Leaderboard Calculation
  const leaderboard = useMemo(() => {
    const deptStudents = getItem(KEYS.USERS).filter(u => u.role === 'student' && u.department === user?.department);
    return deptStudents.map(s => {
      const studentResults = allQuizResults.filter(r => r.studentId === s.id);
      const avgScore = studentResults.length > 0 
        ? Math.round(studentResults.reduce((sum, r) => sum + r.score, 0) / studentResults.length)
        : 0;
      return { name: s.name, avatar: s.name, score: avgScore };
    }).sort((a, b) => b.score - a.score).slice(0, 5);
  }, [user, allQuizResults]);

  const attendancePercent = user?.attendance || 68;
  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (attendancePercent / 100) * circumference;

  return (
    <Layout title="Student Dashboard" subtitle={`${user?.department} • ${user?.year}`}>
      <div className="page-container">
        {/* Attendance Alert */}
        {attendancePercent < 75 && (
          <div className="card animate-fade-in" style={{ 
            background: 'linear-gradient(135deg, #ef4444 0%, #991b1b 100%)', 
            color: 'white', 
            padding: '20px', 
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            boxShadow: '0 8px 20px rgba(239, 68, 68, 0.3)'
          }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '12px' }}>
              <AlertCircle size={28} />
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Attendance Shortage Warning!</h3>
              <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Your attendance is currently <strong>{attendancePercent}%</strong>. Minimum 75% is required to appear for Final Exams.</p>
            </div>
            <button 
              onClick={() => navigate('/student/attendance')}
              style={{ padding: '10px 18px', background: 'white', color: '#ef4444', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}
            >
              Details
            </button>
          </div>
        )}

        {/* Welcome */}
        <div className="card animate-fade-in glass-card" style={{
          padding: '32px',
          marginBottom: '24px',
          background: 'var(--primary-gradient)',
          color: 'white',
          border: 'none'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px' }}>
                Namaste, {user?.name?.split(' ')[0]}! 🙏
              </h2>
              <p style={{ opacity: 0.9, fontSize: '1rem', fontWeight: 500 }}>
                {user?.rollNo} • {user?.department} • {user?.year}
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '16px', borderRadius: '20px' }}>
              <Trophy size={40} color="var(--gold)" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <StatsCard icon={<BookOpen size={24} />} title="My Courses" value={courses.length} color="var(--primary)" delay={0} />
          <StatsCard icon={<CalendarCheck size={24} />} title="Attendance" value={`${attendancePercent}%`} change={attendancePercent >= 75 ? 'On track' : 'Below minimum'} changeType={attendancePercent >= 75 ? 'positive' : 'negative'} color={attendancePercent >= 75 ? 'var(--success)' : 'var(--danger)'} delay={100} />
          <StatsCard icon={<Award size={24} />} title="CGPA" value={user?.cgpa || '8.4'} color="var(--gold)" delay={200} />
          <StatsCard icon={<ClipboardList size={24} />} title="Pending Task" value={pendingAssignments.length} change="Assignments" changeType={pendingAssignments.length > 0 ? 'negative' : 'positive'} color="var(--accent)" delay={300} />
          <StatsCard icon={<Library size={24} />} title="Books Issued" value={borrowedBooksCount} change={borrowedBooksCount > 0 ? 'View Library' : 'Browse Books'} changeType="info" color="#6366f1" delay={400} />
        </div>

        <div className="grid-60-40">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* My Courses */}
            <div className="card animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>📚 My Courses</h3>
                <button onClick={() => navigate('/student/courses')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View All <ArrowRight size={14} />
                </button>
              </div>
              <div>
                {courses.slice(0, 4).map(course => (
                  <div key={course.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 20px',
                    borderBottom: '1px solid var(--border)',
                    transition: 'background 0.2s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem' }}>{course.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{course.facultyName} • {course.schedule}</p>
                    </div>
                    <span className="badge badge-primary">{course.code}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Assignments */}
            <div className="card animate-fade-in" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>📋 Upcoming Assignments</h3>
                <button onClick={() => navigate('/student/assignments')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View All <ArrowRight size={14} />
                </button>
              </div>
              <div>
                {pendingAssignments.length === 0 ? (
                  <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                    🎉 All assignments submitted!
                  </div>
                ) : (
                  pendingAssignments.map(a => (
                    <div key={a.id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '14px 20px',
                      borderBottom: '1px solid var(--border)',
                    }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{a.title}</p>
                          {a.questionFile && <FileText size={14} color="var(--primary)" />}
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{a.courseName}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--danger)' }}>Due: {a.dueDate}</p>
                        <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{a.totalMarks} marks</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Attendance Circle */}
            <div className="card animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'both', padding: '28px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px' }}>📊 Overall Attendance</h3>
              <div style={{ position: 'relative', width: '140px', height: '140px', margin: '0 auto' }}>
                <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="70" cy="70" r="45" stroke="var(--border)" strokeWidth="10" fill="none" />
                  <circle
                    cx="70" cy="70" r="45"
                    stroke={attendancePercent >= 85 ? 'var(--success)' : attendancePercent >= 75 ? 'var(--warning)' : 'var(--danger)'}
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                </svg>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text)' }}>{attendancePercent}%</span>
                </div>
              </div>
            </div>

            {/* Quiz Leaderboard */}
            <div className="card animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Trophy size={18} color="var(--gold)" /> Quiz Leaderboard
                </h3>
                <TrendingUp size={16} color="var(--success)" />
              </div>
              <div>
                {leaderboard.map((entry, idx) => (
                  <div key={idx} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    padding: '12px 20px', 
                    borderBottom: idx !== leaderboard.length - 1 ? '1px solid var(--border)' : 'none',
                    background: entry.name === user?.name ? 'rgba(15, 52, 96, 0.05)' : 'transparent'
                  }}>
                    <div style={{ 
                      width: '24px', 
                      height: '24px', 
                      borderRadius: '50%', 
                      background: idx === 0 ? 'var(--gold)' : idx === 1 ? '#cbd5e1' : idx === 2 ? '#cd7f32' : 'var(--bg)',
                      color: idx <= 2 ? 'white' : 'var(--text-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 800
                    }}>
                      {idx + 1}
                    </div>
                    <Avatar name={entry.name} size={32} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
                        {entry.name} {entry.name === user?.name && '(You)'}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)' }}>{entry.score}%</p>
                    </div>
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

export default StudentDashboard;
