import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, addItem } from '../../utils/storage';
import { Plus, Trash2, Save, ArrowLeft, Settings, CheckCircle } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

import { departments, academicYears } from '../../data/indianData';

const QuizBuilder = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const courses = getItem(KEYS.COURSES);

  const [quizDetails, setQuizDetails] = useState({
    title: '',
    courseId: courses[0]?.id || '',
    duration: 30,
    passingMarks: 40,
    dueDate: '',
    targetDepartment: courses[0]?.department || departments[0],
    targetYear: courses[0]?.year || academicYears[1], // Default to Second Year for demo
  });

  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState({
    type: 'mcq',
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    marks: 5
  });

  const handleAddQuestion = () => {
    if (!currentQ.question.trim()) {
      addToast('Question text cannot be empty', 'error');
      return;
    }

    // Formatting the options and answer for saving
    let formattedOptions = [];
    let formattedAnswer = '';

    if (currentQ.type === 'mcq') {
      formattedOptions = currentQ.options.filter(o => o.trim() !== '');
      if (formattedOptions.length < 2) {
        addToast('MCQ requires at least 2 options', 'error');
        return;
      }
      formattedAnswer = currentQ.options[currentQ.correctAnswer];
    } else if (currentQ.type === 'true_false') {
      formattedOptions = ['True', 'False'];
      formattedAnswer = currentQ.correctAnswer === 0 ? 'True' : 'False';
    } else {
      formattedOptions = [];
      formattedAnswer = currentQ.options[0]; // For short answer, options[0] stores the key
      if (!formattedAnswer.trim()) {
        addToast('Answer key cannot be empty for Short Answer', 'error');
        return;
      }
    }

    setQuestions([...questions, {
      id: `q${Date.now()}`,
      type: currentQ.type,
      question: currentQ.question,
      options: formattedOptions,
      correctAnswer: formattedAnswer,
      marks: parseInt(currentQ.marks)
    }]);

    // Reset current
    setCurrentQ({ type: 'mcq', question: '', options: ['', '', '', ''], correctAnswer: 0, marks: 5 });
    addToast('Question added to quiz', 'success');
  };

  const handleCreateQuiz = () => {
    if (!quizDetails.title || !quizDetails.dueDate || questions.length === 0) {
      addToast('Please fill all details and add at least one question', 'error');
      return;
    }

    const totalMarks = questions.reduce((acc, q) => acc + q.marks, 0);

    const newQuiz = {
      id: `QZ${Date.now()}`,
      ...quizDetails,
      totalMarks,
      status: 'published',
      questions
    };

    addItem(KEYS.QUIZZES, newQuiz);
    addToast('Quiz successfully published!', 'success');
    navigate('/faculty/quizzes');
  };

  return (
    <Layout title="Quiz Builder" subtitle="Create interactive assessments">
      <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>

        <button
          onClick={() => navigate('/faculty/quizzes')}
          style={{ background: 'none', border: 'none', color: '#64748b', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '24px', fontWeight: 600 }}
        >
          <ArrowLeft size={18} /> Back to Quizzes
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>

          {/* Main Builder Area */}
          <div>
            {/* Question Creation Card */}
            <div style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #edf2f7', marginBottom: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Plus size={24} color="var(--primary)" /> Add New Question
              </h3>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <select
                  value={currentQ.type}
                  onChange={(e) => setCurrentQ({ ...currentQ, type: e.target.value })}
                  style={{ padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontWeight: 600, color: '#4a5568', background: '#f8fafc' }}
                >
                  <option value="mcq">Multiple Choice (MCQ)</option>
                  <option value="true_false">True / False</option>
                  <option value="short_answer">Short Answer</option>
                </select>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f8fafc', padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 700 }}>MARKS:</span>
                  <input type="number" min="1" value={currentQ.marks} onChange={e => setCurrentQ({ ...currentQ, marks: e.target.value })} style={{ width: '50px', border: 'none', background: 'transparent', outline: 'none', fontWeight: 800, color: '#1a365d' }} />
                </div>
              </div>

              <textarea
                placeholder="Type your question here..."
                value={currentQ.question}
                onChange={(e) => setCurrentQ({ ...currentQ, question: e.target.value })}
                style={{ width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0', minHeight: '100px', outline: 'none', fontSize: '1rem', marginBottom: '24px', resize: 'vertical' }}
              />

              {/* Dynamic Options UI */}
              <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px dashed #cbd5e1', marginBottom: '24px' }}>
                {currentQ.type === 'mcq' && (
                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748b', marginBottom: '16px' }}>ANSWERS (Select correct one)</h4>
                    {currentQ.options.map((opt, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                        <input
                          type="radio"
                          name="correctAnswer"
                          checked={currentQ.correctAnswer === idx}
                          onChange={() => setCurrentQ({ ...currentQ, correctAnswer: idx })}
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                        />
                        <input
                          type="text"
                          placeholder={`Option ${idx + 1}`}
                          value={opt}
                          onChange={(e) => {
                            const newOpts = [...currentQ.options];
                            newOpts[idx] = e.target.value;
                            setCurrentQ({ ...currentQ, options: newOpts });
                          }}
                          style={{ flex: 1, padding: '12px 16px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none', background: currentQ.correctAnswer === idx ? '#ecfdf5' : 'white', borderColor: currentQ.correctAnswer === idx ? '#10b981' : '#e2e8f0', transition: 'all 0.2s' }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {currentQ.type === 'true_false' && (
                  <div style={{ display: 'flex', gap: '20px' }}>
                    {['True', 'False'].map((val, idx) => (
                      <label key={idx} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer', background: currentQ.correctAnswer === idx ? '#ecfdf5' : 'white', borderColor: currentQ.correctAnswer === idx ? '#10b981' : '#e2e8f0', }}>
                        <input type="radio" name="tfAnswer" checked={currentQ.correctAnswer === idx} onChange={() => setCurrentQ({ ...currentQ, correctAnswer: idx })} style={{ width: '18px', height: '18px' }} />
                        <span style={{ fontWeight: 700, color: '#1a365d' }}>{val}</span>
                      </label>
                    ))}
                  </div>
                )}

                {currentQ.type === 'short_answer' && (
                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748b', marginBottom: '16px' }}>CORRECT ANSWER KEY (Case-insensitive)</h4>
                    <input
                      type="text"
                      placeholder="Enter the exact correct answer"
                      value={currentQ.options[0]}
                      onChange={(e) => setCurrentQ({ ...currentQ, options: [e.target.value] })}
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #10b981', outline: 'none', background: '#ecfdf5', color: '#059669', fontWeight: 600 }}
                    />
                  </div>
                )}
              </div>

              <div style={{ textAlign: 'right' }}>
                <button
                  onClick={handleAddQuestion}
                  style={{ padding: '12px 24px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                >
                  Add Question to Quiz
                </button>
              </div>
            </div>

            {/* Questions List */}
            {questions.length > 0 && (
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d', marginBottom: '16px' }}>Questions ({questions.length})</h3>
                {questions.map((q, i) => (
                  <div key={q.id} style={{ padding: '20px', background: 'white', borderRadius: '16px', border: '1px solid #edf2f7', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', background: 'rgba(15, 52, 96, 0.1)', padding: '4px 8px', borderRadius: '8px', marginRight: '10px' }}>Q{i + 1}</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b' }}>[{q.marks} Marks]</span>
                      <p style={{ fontSize: '1rem', fontWeight: 600, color: '#1a365d', marginTop: '8px', marginBottom: '8px' }}>{q.question}</p>
                      <p style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle size={14} /> Key: {q.correctAnswer}</p>
                    </div>
                    <button
                      onClick={() => setQuestions(questions.filter(qu => qu.id !== q.id))}
                      style={{ background: 'rgba(233, 69, 96, 0.1)', color: '#e94560', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar: Settings */}
          <div>
            <div style={{ background: '#f8fafc', borderRadius: '24px', padding: '24px', border: '1px solid #edf2f7', position: 'sticky', top: '100px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a365d', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Settings size={20} color="var(--primary)" /> Quiz Settings
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                 <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>Course</label>
                  <select
                    value={quizDetails.courseId}
                    onChange={e => {
                      const course = courses.find(c => c.id === e.target.value);
                      setQuizDetails({ ...quizDetails, courseId: e.target.value, targetDepartment: course?.department || quizDetails.targetDepartment, targetYear: course?.year || quizDetails.targetYear });
                    }}
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', background: 'white' }}
                  >
                    {courses.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>Target Dept</label>
                    <select
                      value={quizDetails.targetDepartment}
                      onChange={e => setQuizDetails({ ...quizDetails, targetDepartment: e.target.value })}
                      style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', background: 'white' }}
                    >
                      {departments.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>Target Year</label>
                    <select
                      value={quizDetails.targetYear}
                      onChange={e => setQuizDetails({ ...quizDetails, targetYear: e.target.value })}
                      style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none', background: 'white' }}
                    >
                      {academicYears.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>Quiz Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Midterm Test 1"
                    value={quizDetails.title}
                    onChange={e => setQuizDetails({ ...quizDetails, title: e.target.value })}
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>Duration (mins)</label>
                    <input
                      type="number"
                      value={quizDetails.duration}
                      onChange={e => setQuizDetails({ ...quizDetails, duration: e.target.value })}
                      style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>Passing Marks</label>
                    <input
                      type="number"
                      value={quizDetails.passingMarks}
                      onChange={e => setQuizDetails({ ...quizDetails, passingMarks: e.target.value })}
                      style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '6px', display: 'block' }}>End Date & Time</label>
                  <input
                    type="datetime-local"
                    value={quizDetails.dueDate}
                    onChange={e => setQuizDetails({ ...quizDetails, dueDate: e.target.value })}
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', outline: 'none' }}
                  />
                </div>

                <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', marginTop: '10px' }}>
                  <p style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 700, display: 'flex', justifyContent: 'space-between' }}>
                    <span>Total Marks:</span>
                    <span>{questions.reduce((acc, q) => acc + q.marks, 0)}</span>
                  </p>
                </div>

                <button
                  onClick={handleCreateQuiz}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '10px' }}
                >
                  <Save size={18} /> Publish Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default QuizBuilder;
