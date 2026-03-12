import { useMemo, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import StatsCard from '../../components/common/StatsCard';
import { useAuth } from '../../context/AuthContext';
import { getItem, KEYS } from '../../utils/storage';
import { BookOpen, Users, ClipboardList, Clock, CalendarCheck, Upload, PlusCircle, FileBarChart, ArrowRight, AlertCircle, Trophy, Megaphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FacultyDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const courses = getItem(KEYS.COURSES).filter(c => c.facultyId === user?.id);
  const assignments = getItem(KEYS.ASSIGNMENTS).filter(a => a.facultyId === user?.id);
  const submissions = getItem(KEYS.SUBMISSIONS);
  const allAttendance = getItem(KEYS.ATTENDANCE);
  const allUsers = getItem(KEYS.USERS);
  const students = allUsers.filter(u => u.role === 'student');

  // Low Attendance Detection
  const lowAttendanceCount = useMemo(() => {
    let count = 0;
    courses.forEach(course => {
      const courseAttendance = allAttendance.filter(a => a.courseId === course.id);
      const courseStudents = students.filter(s => s.department === course.department);
      if (courseAttendance.length === 0) return;
      courseStudents.forEach(student => {
        let presentCount = 0;
        courseAttendance.forEach(session => {
          if (session.records.find(r => r.studentId === student.id)?.status === 'present') presentCount++;
        });
        if (courseAttendance.length > 0 && (presentCount / courseAttendance.length) < 0.75) count++;
      });
    });
    return count;
  }, [courses, allAttendance, students]);

  const totalStudents = courses.reduce((sum, c) => sum + (c.enrolled || 0), 0);
  const pendingGrading = submissions.filter(s => s.status === 'submitted' && assignments.some(a => a.id === s.assignmentId && a.facultyId === user?.id)).length;
  const activeAssignments = assignments.filter(a => a.status === 'active').length;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  // Today's schedule (mock based on courses)
  const todaySchedule = courses.slice(0, 3).map(c => ({
    time: c.schedule?.split(' - ')[1] || '10:00 AM',
    course: c.name,
    code: c.code,
    room: c.room,
    students: c.enrolled,
  }));

  // Recent submissions
  const recentSubs = submissions
    .filter(s => assignments.some(a => a.id === s.assignmentId && a.facultyId === user?.id))
    .slice(-5).reverse();

  return (
    <Layout title="Faculty Dashboard" subtitle={`Welcome back, ${user?.name?.split(' ')[0]}`}>
      <div className="page-container">
        {/* Welcome Banner */}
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
                Namaste, {user?.name?.split(' ')[0]}! 🎓
              </h2>
              <p style={{ opacity: 0.9, fontSize: '1rem', fontWeight: 500 }}>
                {user?.designation} • {user?.department}
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '16px', borderRadius: '20px' }}>
              <Trophy size={40} color="var(--gold)" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <StatsCard icon={<BookOpen size={24} />} title="My Courses" value={courses.length} color="var(--primary)" delay={0} />
          <StatsCard icon={<Users size={24} />} title="Total Students" value={totalStudents} color="var(--success)" delay={100} />
          <StatsCard icon={<ClipboardList size={24} />} title="Pending Grading" value={pendingGrading} change={pendingGrading > 0 ? 'Needs attention' : 'All done'} changeType={pendingGrading > 0 ? 'negative' : 'positive'} color="var(--warning)" delay={200} />
          <StatsCard icon={<Clock size={24} />} title="Active Assignments" value={activeAssignments} color="var(--accent)" delay={300} />
        </div>

        <div className="grid-60-40">
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Low Attendance Alert */}
            {lowAttendanceCount > 0 && (
              <div 
                className="card animate-fade-in" 
                onClick={() => navigate('/faculty/attendance/analytics')}
                style={{ 
                  background: 'linear-gradient(135deg, #ef4444 0%, #991b1b 100%)', 
                  color: 'white', 
                  padding: '20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px', 
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(239, 68, 68, 0.3)'
                }}
              >
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '12px' }}>
                  <AlertCircle size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 800, fontSize: '0.95rem' }}>{lowAttendanceCount} Students Below 75%</p>
                  <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Action required for attendance shortage.</p>
                </div>
                <ArrowRight size={18} />
              </div>
            )}

            {/* Today's Schedule */}
            <div className="card animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>📅 Today's Schedule</h3>
              </div>
              <div>
                {todaySchedule.map((s, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '14px 20px',
                    borderBottom: '1px solid var(--border)',
                  }}>
                    <div style={{
                      padding: '8px 14px',
                      background: 'var(--bg)',
                      borderRadius: '10px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      whiteSpace: 'nowrap',
                    }}>
                      {s.time}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem' }}>{s.course}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{s.code} • {s.room} • {s.students} students</p>
                    </div>
                    <span className="badge badge-success">Scheduled</span>
                  </div>
                ))}
                {todaySchedule.length === 0 && (
                  <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-light)' }}>No classes scheduled today</div>
                )}
              </div>
            </div>

            {/* Pending Grading */}
            <div className="card animate-fade-in" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>📝 Pending Assignments</h3>
                <button onClick={() => navigate('/faculty/grades')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View All <ArrowRight size={14} />
                </button>
              </div>
              <div>
                {assignments.filter(a => a.status === 'active').map(a => (
                  <div key={a.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 20px',
                    borderBottom: '1px solid var(--border)',
                  }}>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{a.title}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{a.courseName} • Due: {a.dueDate}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>{a.submittedCount}</p>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>submitted</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Quick Actions */}
            <div className="card animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px' }}>⚡ Faculty Tools</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {[
                    { label: 'Attendance', icon: <CalendarCheck size={18} />, path: '/faculty/attendance', color: '#10b981' },
                    { label: 'Analytics', icon: <AlertCircle size={18} />, path: '/faculty/attendance/analytics', color: '#ef4444' },
                    { label: 'Assignments', icon: <ClipboardList size={18} />, path: '/faculty/grades', color: '#0f3460' },
                    { label: 'Grade Book', icon: <Trophy size={18} />, path: '/faculty/grades/summary', color: '#f5a623' },
                    { label: 'Post Notice', icon: <Megaphone size={18} />, path: '/faculty/notices', color: '#6366f1' },
                    { label: 'Quizzes', icon: <PlusCircle size={18} />, path: '/faculty/quizzes', color: '#8b5cf6' },
                  ].map(action => (
                    <button
                      key={action.label}
                      onClick={() => navigate(action.path)}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '16px 12px',
                        borderRadius: '16px',
                        background: `${action.color}08`,
                        border: `1px solid ${action.color}15`,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        textAlign: 'center'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = `${action.color}15`;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = `${action.color}08`;
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div style={{ color: action.color }}>{action.icon}</div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155' }}>{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Submissions */}
            <div className="card animate-fade-in" style={{ animationDelay: '500ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>📥 Recent Submissions</h3>
              </div>
              <div>
                {recentSubs.length === 0 ? (
                  <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem' }}>No recent submissions</div>
                ) : recentSubs.map(sub => (
                  <div key={sub.id} style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)' }}>
                    <p style={{ fontSize: '0.83rem', fontWeight: 600 }}>{sub.studentName}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{sub.file} • {sub.submittedOn}</p>
                    <span className={`badge ${sub.status === 'graded' ? 'badge-success' : 'badge-warning'}`} style={{ marginTop: '4px' }}>
                      {sub.status}
                    </span>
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

export default FacultyDashboard;
