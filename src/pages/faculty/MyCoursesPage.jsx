import Layout from '../../components/common/Layout';
import Avatar from '../../components/common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { getItem, KEYS } from '../../utils/storage';
import { Users, Clock, MapPin, BookOpen } from 'lucide-react';

const MyCoursesPage = () => {
  const { user } = useAuth();
  const courses = getItem(KEYS.COURSES).filter(c => c.facultyId === user?.id);

  return (
    <Layout title="My Courses" subtitle="Courses assigned to you">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">My Courses ({courses.length})</h2>
        </div>

        <div className="grid-3">
          {courses.map((course, idx) => {
            const progress = course.maxStudents ? (course.enrolled / course.maxStudents) * 100 : 0;
            return (
              <div key={course.id} className="card animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}>
                <div style={{
                  height: '6px',
                  background: `linear-gradient(90deg, var(--primary), var(--accent))`,
                  borderRadius: '16px 16px 0 0',
                }} />
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span className="badge badge-primary">{course.code}</span>
                    <span className="badge badge-success">{course.year}</span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', lineHeight: 1.3 }}>{course.name}</h3>
                  <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>{course.department}</span>

                  <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Users size={14} /> {course.enrolled}/{course.maxStudents} students</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={14} /> {course.schedule}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={14} /> {course.room}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BookOpen size={14} /> {course.credits} Credits</div>
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>Enrollment</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{Math.round(progress)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%`, background: 'linear-gradient(90deg, var(--primary), var(--accent))' }} />
                    </div>
                  </div>

                  {course.description && (
                    <p style={{ marginTop: '14px', fontSize: '0.78rem', color: 'var(--text-light)', lineHeight: 1.5, borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
                      {course.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {courses.length === 0 && (
          <div className="empty-state">
            <BookOpen size={60} />
            <h3>No Courses Assigned</h3>
            <p>You don't have any courses assigned yet.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyCoursesPage;
