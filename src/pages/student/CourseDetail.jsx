import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { 
  FileText, 
  PlayCircle, 
  ChevronRight, 
  BookOpen, 
  HelpCircle, 
  ArrowLeft,
  Clock,
  Download
} from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [activeChapter, setActiveChapter] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [completion, setCompletion] = useState(35); // Mock completion percentage

  useEffect(() => {
    const courses = getItem(KEYS.COURSES);
    const found = courses.find(c => c.id === id);
    if (found) {
      setCourse(found);
      if (found.curriculum && found.curriculum.length > 0) {
        const firstChapter = found.curriculum[0];
        setActiveChapter(firstChapter);
        if (firstChapter.lessons && firstChapter.lessons.length > 0) {
          setActiveLesson(firstChapter.lessons[0]);
        }
      }
    }
  }, [id]);

  const handleChapterClick = (chapter) => {
    setActiveChapter(chapter);
    if (chapter.lessons && chapter.lessons.length > 0) {
      setActiveLesson(chapter.lessons[0]);
    } else {
      setActiveLesson(null);
    }
  };

  const handleLessonClick = (e, lesson) => {
    e.stopPropagation(); // Prevent chapter click
    setActiveLesson(lesson);
  };

  if (!course) {
    return (
      <Layout title="Course Details">
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <p>Course not found.</p>
          <button onClick={() => navigate('/student/courses')} className="btn btn-primary" style={{ marginTop: '20px' }}>
            Back to My Courses
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title={course.name} subtitle={`${course.code} • ${course.facultyName}`}>
      <div className="page-container" style={{ display: 'flex', gap: '24px', height: 'calc(100vh - 160px)', minHeight: '600px', paddingBottom: '20px' }}>
        
        {/* Left: Chapter Sidebar */}
        <div style={{ width: '320px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <button 
            onClick={() => navigate('/student/courses')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              background: 'white', 
              border: '1px solid var(--border)', 
              borderRadius: '12px',
              color: 'var(--text)', 
              fontWeight: 700, 
              cursor: 'pointer',
              padding: '12px 16px',
              fontSize: '0.85rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}
          >
            <ArrowLeft size={18} /> Back to My Courses
          </button>

          <div className="card glass-card" style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <div>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '6px', color: 'var(--primary)' }}>Course Curriculum</h3>
                <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden', marginTop: '12px' }}>
                   <div style={{ width: `${completion}%`, height: '100%', background: 'var(--primary-gradient)', borderRadius: '10px' }} />
                </div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: '6px', fontWeight: 600 }}>{completion}% Course Completed</p>
             </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
              {course.curriculum?.map((chapter) => (
                <div key={chapter.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button
                    onClick={() => handleChapterClick(chapter)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '12px',
                      border: 'none',
                      background: activeChapter?.id === chapter.id ? 'var(--primary-gradient)' : 'var(--bg)',
                      color: activeChapter?.id === chapter.id ? 'white' : 'var(--text)',
                      textAlign: 'left',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <span>{chapter.title}</span>
                    {activeChapter?.id === chapter.id && <ChevronRight size={16} />}
                  </button>
                  
                  {/* Lessons List if Active */}
                  {activeChapter?.id === chapter.id && (
                    <div style={{ padding: '8px 4px 8px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {chapter.lessons.map(lesson => (
                        <div 
                          key={lesson.id} 
                          onClick={(e) => handleLessonClick(e, lesson)}
                          style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            fontSize: '0.78rem', 
                            color: activeLesson?.id === lesson.id ? 'var(--primary)' : 'var(--text-light)',
                            fontWeight: activeLesson?.id === lesson.id ? 700 : 500,
                            cursor: 'pointer',
                            padding: '6px',
                            borderRadius: '8px',
                            background: activeLesson?.id === lesson.id ? 'rgba(15, 52, 96, 0.05)' : 'transparent'
                          }}
                        >
                          <PlayCircle size={14} />
                          <span style={{ flex: 1 }}>{lesson.title}</span>
                          <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Content Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {activeChapter ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', height: '100%' }}>
              
              {/* Left Column: PDF & Question Bank */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* PDF Viewer / Download Card */}
                <div className="card" style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FileText color="var(--primary)" /> Study Material
                    </h3>
                    <button className="btn btn-outline btn-sm" style={{ gap: '6px' }}>
                      <Download size={14} /> Download PDF
                    </button>
                  </div>
                  
                  <div style={{ 
                    flex: 1, 
                    background: '#f8fafc', 
                    borderRadius: '12px', 
                    border: '1px dashed var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    textAlign: 'center'
                  }}>
                    <BookOpen size={48} color="var(--text-light)" style={{ opacity: 0.2, marginBottom: '16px' }} />
                    <p style={{ fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>
                      {activeLesson?.pdf || activeChapter.pdf || 'Course_Material.pdf'}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                      {activeLesson ? `Lesson specific notes for ${activeLesson.title}` : `Main notes for ${activeChapter.title}`}
                    </p>
                    <div style={{ marginTop: '20px', width: '100%', height: '200px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                      {/* Simulation of a PDF Preview */}
                      <div style={{ padding: '20px', textAlign: 'left', fontSize: '0.75rem', color: '#94a3b8' }}>
                         <div style={{ height: '10px', width: '80%', background: '#f1f5f9', marginBottom: '8px' }} />
                         <div style={{ height: '10px', width: '90%', background: '#f1f5f9', marginBottom: '8px' }} />
                         <div style={{ height: '10px', width: '70%', background: '#f1f5f9', marginBottom: '8px' }} />
                         <div style={{ height: '10px', width: '85%', background: '#f1f5f9', marginBottom: '16px' }} />
                         
                         <div style={{ height: '10px', width: '60%', background: '#f1f5f9', marginBottom: '8px' }} />
                         <div style={{ height: '10px', width: '95%', background: '#f1f5f9', marginBottom: '8px' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Question Bank Card */}
                <div className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <HelpCircle color="var(--gold)" /> Question Bank
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {(activeLesson?.questionBank || activeChapter.questionBank)?.map((qst, idx) => (
                      <div key={idx} style={{ 
                        padding: '12px', 
                        background: 'var(--bg)', 
                        borderRadius: '10px', 
                        fontSize: '0.85rem', 
                        fontWeight: 600,
                        color: 'var(--text)',
                        borderLeft: '4px solid var(--gold)'
                      }}>
                        Q{idx + 1}: {qst}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Video Player */}
              <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <PlayCircle color="var(--accent)" /> Video Lecture
                </h3>
                
                <div style={{ 
                  flex: 1, 
                  background: 'black', 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  position: 'relative',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                  minHeight: '300px'
                }}>
                  {(activeLesson?.videoUrl || activeChapter.videoUrl) ? (
                    <iframe
                      src={`${activeLesson?.videoUrl || activeChapter.videoUrl}?autoplay=0`}
                      style={{ width: '100%', height: '100%', border: 'none' }}
                      title="Lecture Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexDirection: 'column', gap: '12px' }}>
                      <PlayCircle size={64} style={{ opacity: 0.1 }} />
                      <p style={{ opacity: 0.5 }}>Video lecture not available for this {activeLesson ? 'lesson' : 'chapter'}.</p>
                    </div>
                  )}
                </div>

                <div style={{ marginTop: '20px' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '8px' }}>
                    {activeLesson ? `Lesson: ${activeLesson.title}` : `Chapter Overview`}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', lineHeight: 1.6 }}>
                    This section covers {activeLesson ? activeLesson.title : activeChapter.title}. 
                    Students are advised to follow along with the provided {activeLesson?.pdf ? 'lesson-specific notes' : 'chapter notes'} and 
                    solve the question bank after watching.
                  </p>
                  <div style={{ marginTop: '16px', display: 'flex', gap: '16px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-light)' }}>
                        <Clock size={14} /> Duration: {activeLesson?.duration || '1h 30m'}
                     </div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-light)' }}>
                        <BookOpen size={14} /> {activeLesson ? 'Part of ' : ''} {activeChapter.lessons.length} Lessons
                     </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="card" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)' }}>
              <div style={{ textAlign: 'center' }}>
                <BookOpen size={64} style={{ opacity: 0.1, marginBottom: '20px' }} />
                <h3>Select a chapter to begin learning</h3>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default CourseDetail;
