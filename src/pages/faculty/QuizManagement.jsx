import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { Plus, CheckSquare, Clock, Users, Target, BookOpen, UserCheck, UserX, Award } from 'lucide-react';
import Modal from '../../components/common/Modal';

const QuizManagement = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [facultyCourses, setFacultyCourses] = useState([]);
  const [myQuizzes, setMyQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  useEffect(() => {
    // 1. Get courses taught by this faculty
    const allCourses = getItem(KEYS.COURSES);
    setFacultyCourses(allCourses);

    // 2. Get Quizzes
    const allQuizzes = getItem(KEYS.QUIZZES);
    setMyQuizzes(allQuizzes);

    // 3. Get All Students to calculate "out of" stats
    setAllStudents(getItem(KEYS.USERS).filter(u => u.role === 'student'));

    // 4. Get Results to show submission counts
    setResults(getItem(KEYS.QUIZ_RESULTS));
  }, []);

  const getQuizStats = (quiz) => {
    const targetedStudents = allStudents.filter(s => 
      s.department === quiz.targetDepartment && 
      s.year === quiz.targetYear
    );
    
    const submissions = results.filter(r => r.quizId === quiz.id);
    
    const studentsWithStatus = targetedStudents.map(student => {
      const submission = submissions.find(r => r.studentId === student.id);
      return {
        ...student,
        submitted: !!submission,
        score: submission?.score,
        totalMarks: quiz.totalMarks,
        passed: submission ? submission.score >= quiz.passingMarks : false
      };
    }).sort((a, b) => (b.submitted === a.submitted) ? 0 : b.submitted ? -1 : 1);

    return { targetedStudents, submissions, studentsWithStatus };
  };

  return (
    <Layout title="Online Quizzes" subtitle="Create and manage interactive assessments">
      <div style={{ padding: '24px' }}>

        {/* Header Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1a365d' }}>My Quizzes</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Manage your active assessments and view results</p>
          </div>
          <button
            onClick={() => navigate('/faculty/quizzes/create')}
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(15,52,96,0.2)'
            }}
          >
            <Plus size={20} /> Create New Quiz
          </button>
        </div>

        {/* Stats Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {[
            { label: 'Active Quizzes', value: myQuizzes.filter(q => q.status === 'published').length, color: '#10b981', icon: <CheckSquare /> },
            { label: 'Drafts', value: myQuizzes.filter(q => q.status === 'draft').length, color: '#f5a623', icon: <Clock /> },
            { label: 'Total Submissions', value: results.length, color: '#0f3460', icon: <Users /> }
          ].map((stat, i) => (
            <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '20px', border: '1px solid #edf2f7', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '15px', background: `${stat.color}15`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>{stat.label}</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1a365d' }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quiz Cards List */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {myQuizzes.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>No quizzes created yet. Click above to start building!</p>
          ) : (
            myQuizzes.map(quiz => {
              const { targetedStudents, submissions } = getQuizStats(quiz);
              const course = facultyCourses.find(c => c.id === quiz.courseId) || { name: quiz.courseId };

              return (
                <div key={quiz.id} style={{ background: 'white', borderRadius: '24px', padding: '24px', border: '1px solid #edf2f7', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '8px',
                        background: quiz.status === 'published' ? '#ecfdf5' : '#fffbeb',
                        color: quiz.status === 'published' ? '#059669' : '#d97706',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        textTransform: 'uppercase'
                      }}>
                        {quiz.status}
                      </span>
                      <span style={{ marginLeft: '8px', padding: '4px 10px', borderRadius: '8px', background: '#fef3c7', color: '#92400e', fontSize: '0.65rem', fontWeight: 800 }}>
                        {quiz.targetYear} • {quiz.targetDepartment?.split(' ')[0]}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Target size={14} /> {quiz.totalMarks} Marks
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a365d', marginBottom: '8px' }}>{quiz.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.8rem', marginBottom: '20px' }}>
                    <BookOpen size={14} /> {course.name}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px', padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
                    <div>
                      <span style={{ display: 'block', fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>DURATION</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1a365d' }}>{quiz.duration} mins</span>
                    </div>
                    <div>
                      <span style={{ display: 'block', fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>QUESTIONS</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1a365d' }}>{quiz.questions?.length || 0} items</span>
                    </div>
                  </div>

                  <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #edf2f7' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: submissions.length === targetedStudents.length && targetedStudents.length > 0 ? '#10b981' : '#0f3460', fontWeight: 700, fontSize: '0.9rem' }}>
                      <Users size={16} /> {submissions.length} / {targetedStudents.length} Submissions
                    </div>
                    <button 
                      onClick={() => setSelectedQuiz(quiz)}
                      style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--primary)', background: 'transparent', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.target.style.background = 'var(--primary)'; e.target.style.color = 'white'; }}
                      onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--primary)'; }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal for Submission Details */}
        {selectedQuiz && (
          <Modal
            isOpen={!!selectedQuiz}
            onClose={() => setSelectedQuiz(null)}
            title={`Results: ${selectedQuiz.title}`}
            size="large"
          >
            <div style={{ padding: '8px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '5px' }}>Submitted</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981' }}>{results.filter(r => r.quizId === selectedQuiz.id).length}</p>
                </div>
                <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '5px' }}>Pending</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#e94560' }}>
                    {getQuizStats(selectedQuiz).targetedStudents.length - results.filter(r => r.quizId === selectedQuiz.id).length}
                  </p>
                </div>
                <div style={{ padding: '16px', borderRadius: '16px', background: '#f8fafc', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '5px' }}>Avg. Score</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f3460' }}>
                    {(() => {
                      const subs = results.filter(r => r.quizId === selectedQuiz.id);
                      if (subs.length === 0) return '0';
                      return Math.round(subs.reduce((acc, r) => acc + r.score, 0) / subs.length);
                    })()}
                  </p>
                </div>
              </div>

              <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid #edf2f7' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '1px solid #edf2f7' }}>
                      <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Student Name</th>
                      <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Status</th>
                      <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Score / Marks</th>
                      <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getQuizStats(selectedQuiz).studentsWithStatus.map(student => (
                      <tr key={student.id} style={{ borderBottom: '1px solid #edf2f7' }}>
                        <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '32px', height: '32px', background: 'rgba(15, 52, 96, 0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                              {student.name[0]}
                            </div>
                            <div>
                              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1a365d' }}>{student.name}</p>
                              <p style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{student.rollNo}</p>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <span style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '4px', 
                            padding: '4px 10px', 
                            borderRadius: '20px', 
                            background: student.submitted ? '#ecfdf5' : '#fef2f2', 
                            color: student.submitted ? '#059669' : '#dc2626', 
                            fontSize: '0.75rem', 
                            fontWeight: 700 
                          }}>
                            {student.submitted ? <UserCheck size={14} /> : <UserX size={14} />}
                            {student.submitted ? 'Submitted' : 'Pending'}
                          </span>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '1rem', fontWeight: 800, color: student.submitted ? '#1a365d' : '#cbd5e1' }}>
                              {student.submitted ? student.score : '-'}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>/ {student.totalMarks}</span>
                          </div>
                        </td>
                        <td style={{ padding: '16px' }}>
                          {student.submitted ? (
                            <span style={{ 
                              padding: '4px 10px', 
                              borderRadius: '8px', 
                              background: student.passed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(233, 69, 96, 0.1)', 
                              color: student.passed ? '#10b981' : '#e94560', 
                              fontSize: '0.7rem', 
                              fontWeight: 800,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}>
                              <Award size={12} /> {student.passed ? 'PASSED' : 'FAILED'}
                            </span>
                          ) : (
                            <span style={{ color: '#cbd5e1', fontSize: '0.75rem' }}>N/A</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </Layout>
  );
};

export default QuizManagement;
