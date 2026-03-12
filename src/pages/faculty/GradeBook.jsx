import { useState, useMemo } from 'react';
import Layout from '../../components/common/Layout';
import Avatar from '../../components/common/Avatar';
import { getItem, KEYS } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { Trophy, BookOpen, Star, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';

const GradeBook = () => {
  const { user } = useAuth();
  const allCourses = getItem(KEYS.COURSES).filter(c => c.facultyId === user?.id);
  const allAssignments = getItem(KEYS.ASSIGNMENTS).filter(a => a.facultyId === user?.id);
  const allSubmissions = getItem(KEYS.SUBMISSIONS);
  const allStudents = getItem(KEYS.USERS).filter(u => u.role === 'student');

  const [selectedCourse, setSelectedCourse] = useState(allCourses[0]?.id || '');

  const courseRatings = useMemo(() => {
    if (!selectedCourse) return [];
    
    const course = allCourses.find(c => c.id === selectedCourse);
    const courseStudents = allStudents.filter(s => s.department === course.department);
    const courseAssignments = allAssignments.filter(a => a.courseId === selectedCourse);

    const scores = courseStudents.map(student => {
      let totalObtained = 0;
      let totalPossible = 0;
      let submissionCount = 0;

      courseAssignments.forEach(asgn => {
        const sub = allSubmissions.find(s => s.assignmentId === asgn.id && s.studentId === student.id && s.status === 'graded');
        if (sub) {
          totalObtained += sub.marks;
          totalPossible += asgn.totalMarks;
          submissionCount++;
        }
      });

      const average = totalPossible > 0 ? Math.round((totalObtained / totalPossible) * 100) : 0;

      return {
        id: student.id,
        name: student.name,
        rollNo: student.rollNo,
        average,
        totalObtained,
        totalPossible,
        submissionCount,
        numAssignments: courseAssignments.length
      };
    }).sort((a, b) => b.average - a.average);

    return scores;
  }, [selectedCourse, allCourses, allAssignments, allSubmissions, allStudents]);

  const classAverage = useMemo(() => {
    if (courseRatings.length === 0) return 0;
    return Math.round(courseRatings.reduce((sum, s) => sum + s.average, 0) / courseRatings.length);
  }, [courseRatings]);

  return (
    <Layout title="Grade Book Summary" subtitle="View class rankings and student performance">
      <div className="page-container">
        
        {/* Course Select */}
        <div className="card" style={{ padding: '20px', marginBottom: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div className="form-group" style={{ marginBottom: 0, minWidth: '250px' }}>
            <label className="form-label" style={{ fontWeight: 700 }}>Select Class/Course</label>
            <select className="form-select" value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)}>
              {allCourses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
            </select>
          </div>
          <div style={{ flex: 1, display: 'flex', gap: '24px', justifyContent: 'flex-end' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>{classAverage}%</p>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Class Average</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>{courseRatings.length}</p>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Students</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
          {/* Main Grade List */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #edf2f7', background: '#f8fafc' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Trophy size={18} color="#f5a623" /> Ranking & Averages
              </h3>
            </div>
            <div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #edf2f7' }}>
                    <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', textAlign: 'left' }}>Rank</th>
                    <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', textAlign: 'left' }}>Student</th>
                    <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', textAlign: 'center' }}>Performance</th>
                    <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', textAlign: 'center' }}>Avg Score</th>
                    <th style={{ padding: '16px 20px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', textAlign: 'right' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {courseRatings.map((student, i) => (
                    <tr key={student.id} style={{ borderBottom: '1px solid #edf2f7', background: i === 0 ? '#fffbeb' : i === 1 ? '#f8fafc' : 'white' }}>
                      <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                        <span style={{ 
                          width: '28px', 
                          height: '28px', 
                          borderRadius: '50%', 
                          background: i === 0 ? '#f5a623' : i === 1 ? '#cbd5e1' : i === 2 ? '#d97706' : '#f1f5f9',
                          color: i < 3 ? 'white' : '#64748b',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.8rem',
                          fontWeight: 800
                        }}>
                          {i + 1}
                        </span>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <Avatar name={student.name} size={34} />
                          <div>
                            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1a365d' }}>{student.name}</p>
                            <p style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{student.rollNo}</p>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', position: 'relative', width: '120px', margin: '0 auto' }}>
                          <div style={{ 
                            position: 'absolute', 
                            left: 0, 
                            top: 0, 
                            height: '100%', 
                            width: `${student.average}%`, 
                            background: student.average > 75 ? '#10b981' : student.average > 40 ? '#f5a623' : '#ef4444',
                            borderRadius: '4px' 
                          }} />
                        </div>
                      </td>
                      <td style={{ padding: '14px 20px', textAlign: 'center' }}>
                        <p style={{ fontSize: '1rem', fontWeight: 800, color: '#1a365d' }}>{student.average}%</p>
                        <p style={{ fontSize: '0.65rem', color: '#94a3b8' }}>{student.submissionCount}/{student.numAssignments} assignments</p>
                      </td>
                      <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                        {student.average >= 75 ? (
                          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#10b981', background: '#ecfdf5', padding: '4px 8px', borderRadius: '6px' }}>EXCELLENT</span>
                        ) : student.average >= 40 ? (
                          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#d97706', background: '#fffbeb', padding: '4px 8px', borderRadius: '6px' }}>PASSED</span>
                        ) : (
                          <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#991b1b', background: '#fef2f2', padding: '4px 8px', borderRadius: '6px' }}>RE-TEST REQ.</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {courseRatings.length === 0 && (
                    <tr><td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>No grading data available for this course yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Analytics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
             <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '20px', color: '#1a365d' }}>Top Performers</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {courseRatings.slice(0, 3).map((s, i) => (
                    <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f8fafc', borderRadius: '12px' }}>
                       <div style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         {i === 0 ? <Star size={18} color="#f5a623" fill="#f5a623" /> : <Star size={18} color="#cbd5e1" />}
                       </div>
                       <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: 700, fontSize: '0.85rem' }}>{s.name}</p>
                          <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Avg. {s.average}%</p>
                       </div>
                       <TrendingUp size={16} color="#10b981" />
                    </div>
                  ))}
                </div>
             </div>

             <div className="card" style={{ padding: '24px', background: '#fff1f2' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '20px', color: '#991b1b' }}>Needs Attention</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {courseRatings.filter(s => s.average < 40).slice(0, 3).map((s, i) => (
                    <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'white', borderRadius: '12px' }}>
                       <AlertTriangle size={18} color="#ef4444" />
                       <div style={{ flex: 1 }}>
                          <p style={{ fontWeight: 700, fontSize: '0.85rem' }}>{s.name}</p>
                          <p style={{ fontSize: '0.7rem', color: '#64748b' }}>Avg. {s.average}%</p>
                       </div>
                       <TrendingDown size={16} color="#ef4444" />
                    </div>
                  ))}
                  {courseRatings.filter(s => s.average < 40).length === 0 && (
                    <p style={{ fontSize: '0.8rem', color: '#991b1b', textAlign: 'center' }}>Everyone is passing happily! 🌟</p>
                  )}
                </div>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GradeBook;
