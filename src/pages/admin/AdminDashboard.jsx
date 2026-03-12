import Layout from '../../components/common/Layout'; 
import StatsCard from '../../components/common/StatsCard';
import AttendanceChart from '../../components/charts/AttendanceChart';
import DeptPieChart from '../../components/charts/DeptPieChart';
import Avatar from '../../components/common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { getItem, KEYS } from '../../utils/storage';
import { weeklyAttendance, deptDistribution, ACADEMIC_YEAR } from '../../data/indianData';
import { Users, GraduationCap, BookOpen, CalendarCheck, UserPlus, PlusCircle, ClipboardCheck, FileBarChart, ArrowRight, ShieldCheck, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const users = getItem(KEYS.USERS);
  const courses = getItem(KEYS.COURSES);
  const students = users.filter(u => u.role === 'student');
  const faculty = users.filter(u => u.role === 'faculty');

  const topStudents = [...students].sort((a, b) => (b.cgpa || 0) - (a.cgpa || 0)).slice(0, 5);

  const recentActivities = [
    { icon: <UserPlus size={16} />, text: '3 new students enrolled in Computer Science', time: '2 hours ago', color: 'var(--success)' },
    { icon: <ClipboardCheck size={16} />, text: 'Prof. Rajesh marked attendance for DSA', time: '3 hours ago', color: 'var(--primary)' },
    { icon: <BookOpen size={16} />, text: 'New assignment posted in Machine Learning', time: '5 hours ago', color: 'var(--accent)' },
    { icon: <GraduationCap size={16} />, text: 'Prof. Sunita graded Web Dev assignments', time: '1 day ago', color: 'var(--gold)' },
    { icon: <FileBarChart size={16} />, text: 'Monthly attendance report generated', time: '2 days ago', color: 'var(--warning)' },
  ];

  return (
    <Layout title="Admin Dashboard" subtitle={`Academic Year ${ACADEMIC_YEAR}`}>
      <div className="page-container">
        {/* Welcome */}
        <div style={{ marginBottom: '24px' }} className="animate-fade-in">
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text)' }}>
            Namaste, {user?.name?.split(' ')[0]}! 🏛️
          </h2>
          <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', fontWeight: 500 }}>Welcome to the Clg LMS Command Center</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <StatsCard icon={<Users size={24} />} title="Total Students" value={students.length} change="+12 this week" changeType="positive" color="var(--primary)" delay={0} />
          <StatsCard icon={<GraduationCap size={24} />} title="Active Faculty" value={faculty.length} change="8 Departments" changeType="neutral" color="var(--accent)" delay={100} />
          <StatsCard icon={<BookOpen size={24} />} title="Live Courses" value={courses.length} change="Semester IV" changeType="neutral" color="var(--gold)" delay={200} />
          <StatsCard icon={<CalendarCheck size={24} />} title="Daily Attendance" value="92%" change="Above target" changeType="positive" color="var(--success)" delay={300} />
        </div>

        {/* Charts Row */}
        <div className="grid-60-40" style={{ marginBottom: '24px' }}>
          <div className="animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
            <AttendanceChart data={weeklyAttendance} />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
            <DeptPieChart data={deptDistribution} />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid-60-40">
          {/* Recent Activities */}
          <div className="card animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Recent Activities</h3>
            </div>
            <div style={{ padding: '8px 0' }}>
              {recentActivities.map((activity, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 20px',
                  transition: 'background 0.2s',
                  cursor: 'pointer',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: '8px',
                    background: `${activity.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: activity.color,
                    flexShrink: 0,
                  }}>
                    {activity.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.83rem', fontWeight: 500, color: 'var(--text)' }}>{activity.text}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Quick Actions */}
            <div className="card animate-fade-in" style={{ animationDelay: '500ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px' }}>Global Controls</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {[
                    { label: 'Admin Hub', icon: <ShieldCheck size={18} />, color: 'var(--primary)', path: '/admin/command-center' },
                    { label: 'Faculty & HR', icon: <GraduationCap size={18} />, color: 'var(--accent)', path: '/admin/faculty-management' },
                    { label: 'Finance Hub', icon: <CreditCard size={18} />, color: 'var(--success)', path: '/admin/revenue' },
                    { label: 'Infra & Exams', icon: <FileBarChart size={18} />, color: 'var(--gold)', path: '/admin/infrastructure' },
                  ].map(action => (
                    <button
                      key={action.label}
                      onClick={() => navigate(action.path)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '12px',
                        borderRadius: '10px',
                        background: `${action.color}08`,
                        border: `1px solid ${action.color}20`,
                        cursor: 'pointer',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: action.color,
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${action.color}15`; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = `${action.color}08`; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      {action.icon}
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Students */}
            <div className="card animate-fade-in" style={{ animationDelay: '600ms', animationFillMode: 'both' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Top Performers</h3>
                <button onClick={() => navigate('/admin/students')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View All <ArrowRight size={14} />
                </button>
              </div>
              <div style={{ padding: '8px 0' }}>
                {topStudents.map((s, idx) => (
                  <div key={s.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 20px',
                  }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: idx < 3 ? 'var(--gold)' : 'var(--text-light)', width: '20px' }}>
                      #{idx + 1}
                    </span>
                    <Avatar name={s.name} size={30} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.82rem', fontWeight: 600 }}>{s.name}</p>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>{s.department}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>{s.cgpa}</p>
                      <p style={{ fontSize: '0.65rem', color: 'var(--text-light)' }}>CGPA</p>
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

export default AdminDashboard;
