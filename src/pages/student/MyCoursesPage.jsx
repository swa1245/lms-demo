import Layout from '../../components/common/Layout';
import { useAuth } from '../../context/AuthContext';
import { getItem, KEYS } from '../../utils/storage';
import { Users, Clock, MapPin, BookOpen, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MyCoursesPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const courses = getItem(KEYS.COURSES).filter(c => 
    c.department === user?.department && 
    c.year === user?.year
  );

  return (
    <Layout title="My Courses" subtitle="Courses you are enrolled in">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">My Courses ({courses.length})</h2>
        </div>

        <div className="grid-3">
          {courses.map((course, idx) => {
            const progress = course.maxStudents ? (course.enrolled / course.maxStudents) * 100 : 0;
            return (
              <div 
                key={course.id} 
                className="card animate-fade-in-up" 
                onClick={() => navigate(`/student/courses/${course.id}`)}
                style={{ cursor: 'pointer', animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <div style={{
                  height: '6px',
                  background: `linear-gradient(90deg, var(--primary), var(--gold))`,
                  borderRadius: '16px 16px 0 0',
                }} />
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span className="badge badge-primary">{course.code}</span>
                    <span className="badge badge-success">{course.credits} Credits</span>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '6px', lineHeight: 1.3 }}>{course.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '14px' }}>{course.department} • {course.year}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Award size={14} color="var(--gold)" /> {course.facultyName}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={14} /> {course.schedule}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={14} /> {course.room}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Users size={14} /> {course.enrolled} students enrolled</div>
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
      </div>
    </Layout>
  );
};

export default MyCoursesPage;
