import { useState, useEffect, useMemo } from 'react';
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import Avatar from '../../components/common/Avatar';
import { useToast } from '../../components/common/Toast';
import { useAuth } from '../../context/AuthContext';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { FileText, CheckCircle, Clock, Star, Plus, Upload, BookOpen } from 'lucide-react';

const GradeAssignments = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [assignments, setAssignments] = useState(() => getItem(KEYS.ASSIGNMENTS).filter(a => a.facultyId === user?.id));
  const [submissions, setSubmissions] = useState(() => getItem(KEYS.SUBMISSIONS));
  const [selectedAssignment, setSelectedAssignment] = useState(assignments[0]?.id || '');
  const [gradeModal, setGradeModal] = useState(null);
  const [marks, setMarks] = useState('');
  const [feedback, setFeedback] = useState('');

  // Create Assignment State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    courseId: '',
    dueDate: '',
    totalMarks: 100,
    description: '',
    questionFile: null
  });

  const allCourses = getItem(KEYS.COURSES);

  // Enrich assignments with year and department from courses
  const enrichedAssignments = useMemo(() => {
    return assignments.map(a => {
      const course = allCourses.find(c => c.id === a.courseId);
      return { 
        ...a, 
        year: course?.year || 'Unknown', 
        department: course?.department || 'Unknown',
        courseId: course?.id || '' 
      };
    });
  }, [assignments, allCourses]);

  const [yearFilter, setYearFilter] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [courseFilter, setCourseFilter] = useState('');

  const filteredAssignments = useMemo(() => {
    return enrichedAssignments.filter(a => {
      if (yearFilter && a.year !== yearFilter) return false;
      if (deptFilter && a.department !== deptFilter) return false;
      if (courseFilter && a.courseId !== courseFilter) return false;
      return true;
    });
  }, [enrichedAssignments, yearFilter, deptFilter, courseFilter]);

  useEffect(() => {
    if (filteredAssignments.length > 0 && !filteredAssignments.some(a => a.id === selectedAssignment)) {
      setSelectedAssignment(filteredAssignments[0].id);
    } else if (filteredAssignments.length === 0) {
      setSelectedAssignment('');
    }
  }, [filteredAssignments, selectedAssignment]);

  const availableYears = [...new Set(enrichedAssignments.map(a => a.year))].filter(y => y !== 'Unknown');
  const availableDepts = [...new Set(enrichedAssignments.map(a => a.department))].filter(d => d !== 'Unknown');
  const availableCourses = [...new Set(enrichedAssignments.map(a => a.courseId))].filter(c => c !== '');

  const assignment = filteredAssignments.find(a => a.id === selectedAssignment) || assignments.find(a => a.id === selectedAssignment);
  const assignmentSubs = submissions.filter(s => s.assignmentId === selectedAssignment);

  const handleGrade = () => {
    const updated = submissions.map(s =>
      s.id === gradeModal.id ? { ...s, marks: Number(marks), feedback, status: 'graded' } : s
    );
    setItem(KEYS.SUBMISSIONS, updated);
    setSubmissions(updated);
    setGradeModal(null);
    setMarks('');
    setFeedback('');
    addToast('Assignment graded successfully!', 'success');
  };

  const handleCreateAssignment = () => {
    if (!newAssignment.title || !newAssignment.courseId || !newAssignment.dueDate) {
      addToast('Please fill all required fields', 'error');
      return;
    }

    const course = allCourses.find(c => c.id === newAssignment.courseId);
    const assignmentToAdd = {
      id: `m-asgn-${Date.now()}`,
      ...newAssignment,
      questionFile: newAssignment.questionFile?.name || null,
      courseName: course?.name || '',
      facultyId: user.id,
      facultyName: user.name,
      status: 'active',
      submittedCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    const allAssignments = getItem(KEYS.ASSIGNMENTS);
    const updated = [...allAssignments, assignmentToAdd];
    setItem(KEYS.ASSIGNMENTS, updated);
    setAssignments(updated.filter(a => a.facultyId === user?.id));
    setIsCreateModalOpen(false);
    setNewAssignment({ title: '', courseId: '', dueDate: '', totalMarks: 100, description: '', questionFile: null });
    addToast('Assignment created with attachment and published!', 'success');
  };

  return (
    <Layout title="Grade Assignments" subtitle="Review and grade student submissions">
      <div className="page-container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="page-title">📝 Grade Assignments</h2>
          <button 
            className="btn btn-primary" 
            onClick={() => setIsCreateModalOpen(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(15, 52, 96, 0.2)' }}
          >
            <Plus size={18} /> Create Assignment
          </button>
        </div>

        {/* Assignment Selector with Filters */}
        <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text)' }}>Filter Assignments</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Year / Semester</label>
              <select className="form-select" value={yearFilter} onChange={e => setYearFilter(e.target.value)}>
                <option value="">All Years</option>
                {availableYears.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Branch (Department)</label>
              <select className="form-select" value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
                <option value="">All Branches</option>
                {availableDepts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Class (Course)</label>
              <select className="form-select" value={courseFilter} onChange={e => setCourseFilter(e.target.value)}>
                <option value="">All Classes</option>
                {availableCourses.map(c => {
                  const crs = allCourses.find(course => course.id === c);
                  return <option key={c} value={c}>{crs ? crs.name : c}</option>
                })}
              </select>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
            <label className="form-label" style={{ color: 'var(--primary)', fontWeight: 700 }}>Select Specific Assignment</label>
            <select className="form-select" style={{ borderColor: 'var(--primary)', borderWidth: '2px', background: '#f8fafc' }} value={selectedAssignment} onChange={e => setSelectedAssignment(e.target.value)}>
              {filteredAssignments.map(a => (
                <option key={a.id} value={a.id}>{a.title} ({a.courseName})</option>
              ))}
              {filteredAssignments.length === 0 && <option value="">No assignments match filters</option>}
            </select>
          </div>

          <div style={{ marginTop: '16px' }}>
          {assignment && (
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', padding: '16px', background: 'rgba(15, 52, 96, 0.03)', borderRadius: '12px', border: '1px dotted rgba(15, 52, 96, 0.2)' }}>
              <span className="badge badge-primary">{assignment.courseName}</span>
              <span className="badge badge-info">Total Marks: {assignment.totalMarks}</span>
              <span className="badge badge-gold">Due: {assignment.dueDate}</span>
              {assignment.questionFile && (
                <span className="badge" style={{ background: '#6366f1', color: 'white', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <FileText size={12} /> Questions: {assignment.questionFile}
                </span>
              )}
              <span className={`badge ${assignment.status === 'active' ? 'badge-success' : 'badge-danger'}`}>{assignment.status}</span>
            </div>
          )}
          </div>
        </div>

        {/* Submissions Table */}
        <div className="table-container animate-fade-in">
          <table className="table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Submitted On</th>
                <th>File</th>
                <th>Marks</th>
                <th>Feedback</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {assignmentSubs.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>No submissions yet for this assignment</td></tr>
              ) : (
                assignmentSubs.map(sub => (
                  <tr key={sub.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Avatar name={sub.studentName} size={32} />
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{sub.studentName}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.83rem' }}>{sub.submittedOn}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.83rem', color: 'var(--primary)' }}>
                        <FileText size={14} />
                        {sub.file}
                      </div>
                    </td>
                    <td>
                      {sub.marks !== null && sub.marks !== undefined ? (
                        <span style={{ fontWeight: 700, color: 'var(--success)' }}>{sub.marks}/{assignment?.totalMarks}</span>
                      ) : (
                        <span style={{ color: 'var(--text-light)' }}>—</span>
                      )}
                    </td>
                    <td>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {sub.feedback || '—'}
                      </p>
                    </td>
                    <td>
                      <span className={`badge ${sub.status === 'graded' ? 'badge-success' : 'badge-warning'}`}>
                        {sub.status === 'graded' ? <><CheckCircle size={12} /> Graded</> : <><Clock size={12} /> Pending</>}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => {
                          setGradeModal(sub);
                          setMarks(sub.marks !== null && sub.marks !== undefined ? String(sub.marks) : '');
                          setFeedback(sub.feedback || '');
                        }}
                      >
                        {sub.status === 'graded' ? 'Edit Grade' : 'Grade'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Grade Modal */}
        <Modal
          isOpen={!!gradeModal}
          onClose={() => setGradeModal(null)}
          title={`Grade ${gradeModal?.studentName}'s Submission`}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setGradeModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleGrade}>
                <Star size={16} /> Save Grade
              </button>
            </>
          }
        >
          {gradeModal && (
            <div>
              <div style={{ padding: '14px', background: 'var(--bg)', borderRadius: '10px', marginBottom: '16px' }}>
                <p style={{ fontSize: '0.85rem' }}><strong>Student:</strong> {gradeModal.studentName}</p>
                <p style={{ fontSize: '0.85rem' }}><strong>File:</strong> {gradeModal.file}</p>
                <p style={{ fontSize: '0.85rem' }}><strong>Submitted:</strong> {gradeModal.submittedOn}</p>
              </div>
              <div className="form-group">
                <label className="form-label">Marks (out of {assignment?.totalMarks})</label>
                <input
                  type="number"
                  className="form-input"
                  value={marks}
                  onChange={e => setMarks(e.target.value)}
                  min="0"
                  max={assignment?.totalMarks}
                  placeholder={`Enter marks (0-${assignment?.totalMarks})`}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Feedback</label>
                <textarea
                  className="form-input"
                  rows={4}
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  placeholder="Write your feedback here..."
                  style={{ resize: 'vertical' }}
                />
              </div>
            </div>
          )}
        </Modal>
        {/* Create Assignment Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Create New Assignment"
          size="medium"
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setIsCreateModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreateAssignment}>
                <Upload size={18} /> Publish Assignment
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Assignment Title *</label>
              <input 
                className="form-input" 
                placeholder="E.g. Database Normalization Quiz"
                value={newAssignment.title}
                onChange={e => setNewAssignment({...newAssignment, title: e.target.value})}
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ fontWeight: 700 }}>Select Course *</label>
                <select 
                  className="form-select" 
                  value={newAssignment.courseId}
                  onChange={e => setNewAssignment({...newAssignment, courseId: e.target.value})}
                >
                  <option value="">Choose Course...</option>
                  {allCourses.filter(c => c.facultyId === user.id).map(c => (
                    <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ fontWeight: 700 }}>Due Date *</label>
                <input 
                  type="date"
                  className="form-input" 
                  value={newAssignment.dueDate}
                  onChange={e => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Total Marks</label>
              <input 
                type="number"
                className="form-input" 
                value={newAssignment.totalMarks}
                onChange={e => setNewAssignment({...newAssignment, totalMarks: Number(e.target.value)})}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Instructions / Description</label>
              <textarea 
                className="form-input" 
                rows="3"
                placeholder="Provide details about the assignment..."
                value={newAssignment.description}
                onChange={e => setNewAssignment({...newAssignment, description: e.target.value})}
                style={{ resize: 'none' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Question Paper / Reference File (PDF/Docs)</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="file" 
                  id="asgnFile"
                  className="form-input" 
                  style={{ display: 'none' }}
                  onChange={e => setNewAssignment({...newAssignment, questionFile: e.target.files[0]})}
                />
                <label 
                  htmlFor="asgnFile"
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '10px', 
                    padding: '12px', 
                    border: '2px dashed var(--border)', 
                    borderRadius: '10px', 
                    cursor: 'pointer',
                    background: newAssignment.questionFile ? '#f0fdf4' : 'white',
                    borderColor: newAssignment.questionFile ? '#22c55e' : 'var(--border)'
                  }}
                >
                  <Upload size={18} color={newAssignment.questionFile ? '#22c55e' : '#64748b'} />
                  <span style={{ fontSize: '0.85rem', color: '#4b5563' }}>
                    {newAssignment.questionFile ? `Selected: ${newAssignment.questionFile.name}` : 'Click to upload question PDF/Doc'}
                  </span>
                </label>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default GradeAssignments;
