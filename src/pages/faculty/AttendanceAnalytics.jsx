import { useState, useMemo } from 'react';
import Layout from '../../components/common/Layout';
import Avatar from '../../components/common/Avatar';
import { getItem, KEYS } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { AlertCircle, User, BookOpen, Mail, Phone, ArrowUpRight } from 'lucide-react';

const AttendanceAnalytics = () => {
  const { user } = useAuth();
  const allCourses = getItem(KEYS.COURSES).filter(c => c.facultyId === user?.id);
  const allAttendance = getItem(KEYS.ATTENDANCE);
  const allStudents = getItem(KEYS.USERS).filter(u => u.role === 'student');

  const lowAttendanceStudents = useMemo(() => {
    const report = [];
    
    allCourses.forEach(course => {
      const courseAttendance = allAttendance.filter(a => a.courseId === course.id);
      const courseStudents = allStudents.filter(s => s.department === course.department);
      
      if (courseAttendance.length === 0) return;

      courseStudents.forEach(student => {
        let presentCount = 0;
        let totalSessions = courseAttendance.length;

        courseAttendance.forEach(session => {
          const record = session.records.find(r => r.studentId === student.id);
          if (record?.status === 'present') presentCount++;
        });

        const percentage = Math.round((presentCount / totalSessions) * 100);
        
        if (percentage < 75) {
          report.push({
            studentId: student.id,
            name: student.name,
            rollNo: student.rollNo,
            courseName: course.name,
            courseCode: course.code,
            percentage,
            present: presentCount,
            total: totalSessions,
            email: student.email,
            phone: student.phone
          });
        }
      });
    });

    return report.sort((a, b) => a.percentage - b.percentage);
  }, [allCourses, allAttendance, allStudents]);

  return (
    <Layout title="Low Attendance Analytics" subtitle="Identify students with less than 75% attendance">
      <div className="page-container">
        <div style={{ background: '#fff1f2', border: '1px solid #fecaca', padding: '20px', borderRadius: '16px', marginBottom: '32px', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '48px', height: '48px', background: '#ef4444', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <AlertCircle size={28} />
          </div>
          <div>
            <h3 style={{ color: '#991b1b', fontSize: '1.1rem', fontWeight: 800 }}>Attendance Warning</h3>
            <p style={{ color: '#b91c1c', fontSize: '0.9rem', opacity: 0.8 }}>Found {lowAttendanceStudents.length} student entries below the mandatory 75% threshold in your courses.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '24px' }}>
          {lowAttendanceStudents.length === 0 ? (
            <div className="card" style={{ padding: '40px', textAlign: 'center', gridColumn: '1/-1' }}>
              <p style={{ color: '#94a3b8', fontSize: '1rem' }}>Great job! No students in your classes are below 75% attendance currently.</p>
            </div>
          ) : lowAttendanceStudents.map((item, idx) => (
            <div key={`${item.studentId}-${item.courseCode}`} className="card animate-fade-in" style={{ padding: '24px', border: '1px solid #fee2e2', animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <Avatar name={item.name} size={48} />
                  <div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a365d' }}>{item.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>{item.rollNo}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ef4444' }}>{item.percentage}%</p>
                  <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#991b1b', textTransform: 'uppercase' }}>Attendance</p>
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <BookOpen size={14} color="#64748b" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>{item.courseCode} — {item.courseName}</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', marginLeft: '22px' }}>Attended {item.present} out of {item.total} lectures</p>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                <div style={{ flex: 1, padding: '10px', background: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={14} color="#64748b" />
                  <span style={{ fontSize: '0.75rem', color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.email}</span>
                </div>
                <div style={{ padding: '10px', background: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Phone size={14} color="#64748b" />
                  <span style={{ fontSize: '0.75rem', color: '#475569' }}>{item.phone}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  onClick={() => window.alert(`Push notification & email sent to ${item.name}`)}
                  style={{ flex: 1, padding: '10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}
                >
                  Send Warning
                </button>
                <button 
                  onClick={() => window.open(`tel:${item.phone}`)}
                  style={{ padding: '10px 16px', background: 'white', border: '1px solid #e2e8f0', borderRadius: '10px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}
                >
                  Call
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default AttendanceAnalytics;
