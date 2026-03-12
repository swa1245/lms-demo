import Layout from '../../components/common/Layout';
import EnrollmentChart from '../../components/charts/EnrollmentChart';
import AttendanceChart from '../../components/charts/AttendanceChart';
import DeptPieChart from '../../components/charts/DeptPieChart';
import { useToast } from '../../components/common/Toast';
import { getItem, KEYS } from '../../utils/storage';
import { monthlyEnrollment, weeklyAttendance, deptDistribution, ACADEMIC_YEAR } from '../../data/indianData';
import { Download, FileBarChart, TrendingUp, Users, BookOpen, Award } from 'lucide-react';

const ReportsPage = () => {
  const { addToast } = useToast();
  const users = getItem(KEYS.USERS);
  const courses = getItem(KEYS.COURSES);
  const students = users.filter(u => u.role === 'student');
  const faculty = users.filter(u => u.role === 'faculty');

  const avgAttendance = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + (s.attendance || 0), 0) / students.length) : 0;
  const avgCGPA = students.length > 0 ? (students.reduce((sum, s) => sum + (s.cgpa || 0), 0) / students.length).toFixed(1) : 0;

  const handleDownload = (reportName) => {
    addToast(`${reportName} report downloaded successfully!`, 'success');
  };

  const reportCards = [
    { title: 'Student Enrollment Report', icon: <Users size={20} />, description: 'Complete list of enrolled students with department and year wise breakdown', color: 'var(--primary)' },
    { title: 'Attendance Report', icon: <FileBarChart size={20} />, description: 'Monthly attendance report for all departments with trend analysis', color: 'var(--success)' },
    { title: 'Performance Report', icon: <TrendingUp size={20} />, description: 'CGPA distribution and academic performance analysis by department', color: 'var(--accent)' },
    { title: 'Faculty Report', icon: <Award size={20} />, description: 'Faculty workload, course distribution and performance metrics', color: 'var(--gold)' },
  ];

  return (
    <Layout title="Reports" subtitle={`Academic Year ${ACADEMIC_YEAR}`}>
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">📊 Reports & Analytics</h2>
        </div>

        {/* Summary */}
        <div className="stats-grid" style={{ marginBottom: '24px' }}>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(15,52,96,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}><Users size={22} /></div>
            <div><p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Total Students</p><p style={{ fontSize: '1.4rem', fontWeight: 800 }}>7,250</p></div>
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}><FileBarChart size={22} /></div>
            <div><p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Avg Attendance</p><p style={{ fontSize: '1.4rem', fontWeight: 800 }}>{avgAttendance}%</p></div>
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(233,69,96,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}><TrendingUp size={22} /></div>
            <div><p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Avg CGPA</p><p style={{ fontSize: '1.4rem', fontWeight: 800 }}>{avgCGPA}</p></div>
          </div>
          <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(245,166,35,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)' }}><BookOpen size={22} /></div>
            <div><p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Active Courses</p><p style={{ fontSize: '1.4rem', fontWeight: 800 }}>{courses.length}</p></div>
          </div>
        </div>

        {/* Downloadable Reports */}
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>📋 Downloadable Reports</h3>
        <div className="grid-2" style={{ marginBottom: '32px' }}>
          {reportCards.map((report, idx) => (
            <div key={idx} className="card animate-fade-in" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}>
              <div style={{ padding: '20px', display: 'flex', gap: '16px' }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: `${report.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: report.color, flexShrink: 0 }}>
                  {report.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '4px' }}>{report.title}</h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginBottom: '12px', lineHeight: 1.4 }}>{report.description}</p>
                  <button className="btn btn-sm btn-outline" onClick={() => handleDownload(report.title)}>
                    <Download size={14} /> Download PDF
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>📈 Analytics</h3>
        <div style={{ marginBottom: '24px' }}>
          <EnrollmentChart data={monthlyEnrollment} />
        </div>
        <div className="grid-60-40">
          <AttendanceChart data={weeklyAttendance} />
          <DeptPieChart data={deptDistribution} />
        </div>
      </div>
    </Layout>
  );
};

export default ReportsPage;
