import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { Play, CheckCircle, Clock, Target, Calendar } from 'lucide-react';

const QuizList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // 1. Get student's enrolled courses (for prototype, just get all courses or filter by department if needed)
    // Normally you would filter `getItem(KEYS.ENROLLMENTS)` but here we'll filter globally or keep all.
    const allCourses = getItem(KEYS.COURSES);
    setCourses(allCourses);

    // 2. Get Quizzes matching student's Dept/Year
    const allQuizzes = getItem(KEYS.QUIZZES).filter(q => 
      q.status === 'published' && 
      q.targetDepartment === user.department && 
      q.targetYear === user.year
    );
    setQuizzes(allQuizzes);

    // 3. Get Student's Results
    const allResults = getItem(KEYS.QUIZ_RESULTS).filter(r => r.studentId === user.id);
    setResults(allResults);
  }, [user.id]);

  return (
    <Layout title="Online Quizzes" subtitle="Take assessments and view your scores">
      <div style={{ padding: '24px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
          {quizzes.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>No active quizzes at the moment.</p>
          ) : (
            quizzes.map(quiz => {
              const result = results.find(r => r.quizId === quiz.id);
              const isCompleted = !!result;
              const course = courses.find(c => c.id === quiz.courseId) || { name: quiz.courseId };

              // Check if currently overdue
              const isOverdue = new Date(quiz.dueDate) < new Date();

              return (
                <div key={quiz.id} style={{
                  background: 'white',
                  borderRadius: '24px',
                  padding: '24px',
                  border: isCompleted ? '1px solid #10b981' : isOverdue ? '1px solid #e94560' : '1px solid #edf2f7',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                  position: 'relative'
                }}>
                  {isCompleted && (
                    <div style={{ position: 'absolute', top: '-10px', right: '20px', background: '#ecfdf5', color: '#059669', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px', border: '1px solid #10b981' }}>
                      <CheckCircle size={14} /> COMPLETED
                    </div>
                  )}

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d', marginBottom: '8px', paddingRight: isCompleted ? '80px' : '0' }}>{quiz.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
                    {course.name}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', background: '#f8fafc', padding: '16px', borderRadius: '16px', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Clock size={16} color="#94a3b8" />
                      <div>
                        <span style={{ display: 'block', fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>DURATION</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1a365d' }}>{quiz.duration} mins</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Target size={16} color="#94a3b8" />
                      <div>
                        <span style={{ display: 'block', fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>MARKS</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1a365d' }}>{quiz.totalMarks}</span>
                      </div>
                    </div>
                    <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Calendar size={16} color={isOverdue && !isCompleted ? '#e94560' : '#94a3b8'} />
                      <div>
                        <span style={{ display: 'block', fontSize: '0.65rem', color: isOverdue && !isCompleted ? '#e94560' : '#94a3b8', fontWeight: 700 }}>DUE DATE</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: isOverdue && !isCompleted ? '#e94560' : '#1a365d' }}>{new Date(quiz.dueDate).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {isCompleted ? (
                    <div style={{ padding: '16px', borderRadius: '12px', background: result.score >= quiz.passingMarks ? 'rgba(16, 185, 129, 0.1)' : 'rgba(233, 69, 96, 0.1)', textAlign: 'center' }}>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 700, marginBottom: '4px' }}>YOUR SCORE</p>
                      <p style={{ fontSize: '1.5rem', fontWeight: 800, color: result.score >= quiz.passingMarks ? '#059669' : '#e94560' }}>
                        {result.score} <span style={{ fontSize: '1rem', color: '#94a3b8' }}>/ {quiz.totalMarks}</span>
                      </p>
                      <p style={{ fontSize: '0.75rem', fontWeight: 700, color: result.score >= quiz.passingMarks ? '#059669' : '#e94560', marginTop: '4px' }}>
                        {result.score >= quiz.passingMarks ? 'Passed 🎉' : 'Needs Improvement'}
                      </p>
                    </div>
                  ) : (
                    <button
                      disabled={isOverdue}
                      onClick={() => navigate(`/student/quizzes/${quiz.id}`)}
                      style={{
                        width: '100%',
                        padding: '14px',
                        borderRadius: '12px',
                        background: isOverdue ? '#e2e8f0' : 'var(--primary)',
                        color: isOverdue ? '#94a3b8' : 'white',
                        border: 'none',
                        fontWeight: 800,
                        fontSize: '0.95rem',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '8px',
                        cursor: isOverdue ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {isOverdue ? 'Quiz Expired' : <><Play size={18} fill="currentColor" /> Start Quiz</>}
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </Layout>
  );
};

export default QuizList;
