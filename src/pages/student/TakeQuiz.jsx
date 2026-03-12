import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, addItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { Clock, CheckCircle, Save, ArrowLeft, Target } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

const TakeQuiz = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const allQuizzes = getItem(KEYS.QUIZZES);
    const foundQuiz = allQuizzes.find(q => q.id === id);
    
    if (!foundQuiz) {
      addToast('Quiz not found', 'error');
      navigate('/student/quizzes');
      return;
    }

    // Check if already taken
    const allResults = getItem(KEYS.QUIZ_RESULTS);
    const existingResult = allResults.find(r => r.quizId === id && r.studentId === user.id);
    if (existingResult) {
      addToast('You have already attempted this quiz.', 'warning');
      navigate('/student/quizzes');
      return;
    }

    setQuiz(foundQuiz);
    setTimeLeft(foundQuiz.duration * 60);

    // Initial empty answers
    const initialAns = {};
    foundQuiz.questions?.forEach(q => { initialAns[q.id] = ''; });
    setAnswers(initialAns);

  }, [id, user.id, navigate, addToast]);

  // Timer Effect
  useEffect(() => {
    if (!quiz || timeLeft <= 0 || isSubmitting) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, timeLeft, isSubmitting]);

  const handleAutoSubmit = () => {
    addToast('Time is up! Submitting automatically...', 'info');
    handleSubmit();
  };

  const handleSelectAnswer = (qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);

    // Grade the quiz
    let score = 0;
    quiz.questions.forEach(q => {
      // Direct string comparison works for MCQ and True/False.
      // For short answer, make it case insensitive.
      if (q.type === 'short_answer') {
        const studentAns = (answers[q.id] || '').trim().toLowerCase();
        const correctAns = (q.correctAnswer || '').trim().toLowerCase();
        if (studentAns === correctAns) score += q.marks;
      } else {
        if (answers[q.id] === q.correctAnswer) {
          score += q.marks;
        }
      }
    });

    const newResult = {
      id: `QR${Date.now()}`,
      quizId: quiz.id,
      studentId: user.id,
      score,
      totalMarks: quiz.totalMarks,
      answers,
      submittedAt: new Date().toISOString()
    };

    addItem(KEYS.QUIZ_RESULTS, newResult);
    addToast(`Quiz Submitted! You scored ${score}/${quiz.totalMarks}`, score >= quiz.passingMarks ? 'success' : 'warning');
    navigate('/student/quizzes');
  };

  if (!quiz) return <Layout title="Loading Quiz..."><div style={{ padding: '24px' }}>Loading...</div></Layout>;

  // Format time mm:ss
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeString = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  
  // Urgent color if < 1 min
  const timerColor = timeLeft < 60 ? '#e94560' : '#10b981';

  return (
    <Layout title={quiz.title} subtitle="Please do not refresh the page or you will lose progress">
      <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto', paddingBottom: '100px' }}>
        
        {/* Sticky Timer Bar */}
        <div style={{ position: 'sticky', top: '90px', zIndex: 50, background: 'white', padding: '16px 24px', borderRadius: '16px', border: `2px solid ${timerColor}`, boxShadow: '0 10px 30px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Time Remaining</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: timerColor, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={24} /> {timeString}
            </p>
          </div>
          <div>
            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'right' }}>Total Marks</p>
            <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d', display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
              <Target size={20} color="var(--primary)"/> {quiz.totalMarks}
            </p>
          </div>
        </div>

        {/* Questions */}
        <form onSubmit={handleSubmit}>
          {quiz.questions.map((q, idx) => (
            <div key={q.id} style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #edf2f7', marginBottom: '24px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)', background: 'rgba(15, 52, 96, 0.1)', padding: '6px 12px', borderRadius: '8px' }}>
                  Question {idx + 1} of {quiz.questions.length}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748b' }}>
                  [{q.marks} Marks]
                </span>
              </div>

              <h4 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#1a365d', marginBottom: '32px', lineHeight: '1.5' }}>
                {q.question}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {q.type === 'mcq' && q.options.map((opt, i) => (
                  <label key={i} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '16px', 
                    padding: '16px 20px', 
                    background: answers[q.id] === opt ? 'rgba(15, 52, 96, 0.05)' : '#f8fafc',
                    border: answers[q.id] === opt ? '2px solid var(--primary)' : '2px solid transparent',
                    borderRadius: '16px', 
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}>
                    <input 
                      type="radio" 
                      name={`q_${q.id}`} 
                      value={opt} 
                      checked={answers[q.id] === opt} 
                      onChange={() => handleSelectAnswer(q.id, opt)}
                      style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }}
                    />
                    <span style={{ fontSize: '1rem', fontWeight: answers[q.id] === opt ? 700 : 500, color: '#1a365d' }}>{opt}</span>
                  </label>
                ))}

                {q.type === 'true_false' && ['True', 'False'].map((opt, i) => (
                  <label key={i} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '16px', 
                    padding: '16px 20px', 
                    background: answers[q.id] === opt ? 'rgba(15, 52, 96, 0.05)' : '#f8fafc',
                    border: answers[q.id] === opt ? '2px solid var(--primary)' : '2px solid transparent',
                    borderRadius: '16px', 
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}>
                    <input 
                      type="radio" 
                      name={`q_${q.id}`} 
                      value={opt} 
                      checked={answers[q.id] === opt} 
                      onChange={() => handleSelectAnswer(q.id, opt)}
                      style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }}
                    />
                    <span style={{ fontSize: '1rem', fontWeight: answers[q.id] === opt ? 700 : 500, color: '#1a365d' }}>{opt}</span>
                  </label>
                ))}

                {q.type === 'short_answer' && (
                  <input 
                    type="text" 
                    placeholder="Type your answer here..."
                    value={answers[q.id] || ''}
                    onChange={(e) => handleSelectAnswer(q.id, e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '20px', 
                      borderRadius: '16px', 
                      border: '2px solid #e2e8f0', 
                      outline: 'none', 
                      fontSize: '1rem', 
                      transition: 'all 0.2s',
                      background: answers[q.id] ? 'rgba(15, 52, 96, 0.02)' : 'white'
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                    onBlur={e => e.target.style.borderColor = answers[q.id] ? 'var(--primary)' : '#e2e8f0'}
                  />
                )}
              </div>
            </div>
          ))}

          <div style={{ marginTop: '40px', padding: '24px', background: 'white', borderRadius: '24px', border: '1px solid #edf2f7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
              Ensure you have answered all {quiz.questions.length} questions before submitting.
            </p>
            <button 
              type="submit"
              disabled={isSubmitting}
              style={{ padding: '16px 32px', borderRadius: '16px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 15px rgba(15,52,96,0.2)' }}
            >
              <Save size={20} /> {isSubmitting ? 'Submitting...' : 'Submit Final Answers'}
            </button>
          </div>
        </form>

      </div>
    </Layout>
  );
};

export default TakeQuiz;
