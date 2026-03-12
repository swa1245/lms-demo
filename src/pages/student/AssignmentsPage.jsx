import { useState } from 'react';
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { FileText, Upload, CheckCircle, Clock, AlertCircle, Star, ClipboardList, Download } from 'lucide-react';

const AssignmentsPage = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const courses = getItem(KEYS.COURSES).filter(c => c.department === user?.department);
  const [assignments] = useState(() => getItem(KEYS.ASSIGNMENTS));
  const [submissions, setSubmissions] = useState(() => getItem(KEYS.SUBMISSIONS));
  const [activeTab, setActiveTab] = useState('all');
  const [submitModal, setSubmitModal] = useState(null);
  const [fileName, setFileName] = useState('');

  const courseIds = new Set(courses.map(c => c.id));
  const relevantAssignments = assignments.filter(a => courseIds.has(a.courseId));
  const submittedIds = new Map(submissions.filter(s => s.studentId === user?.id).map(s => [s.assignmentId, s]));

  const getStatus = (a) => {
    const sub = submittedIds.get(a.id);
    if (sub?.status === 'graded') return 'graded';
    if (sub) return 'submitted';
    if (a.status === 'closed') return 'closed';
    return 'pending';
  };

  const filtered = relevantAssignments.filter(a => {
    if (activeTab === 'all') return true;
    return getStatus(a) === activeTab;
  });

  const handleSubmit = () => {
    const newSub = {
      id: `SUB${String(Date.now()).slice(-6)}`,
      assignmentId: submitModal.id,
      studentId: user.id,
      studentName: user.name,
      submittedOn: new Date().toLocaleDateString('en-GB'),
      file: fileName || `assignment_${user.name.toLowerCase().replace(' ', '_')}.pdf`,
      marks: null,
      feedback: null,
      status: 'submitted',
    };
    const updated = [...submissions, newSub];
    setItem(KEYS.SUBMISSIONS, updated);
    setSubmissions(updated);
    setSubmitModal(null);
    setFileName('');
    addToast('Assignment submitted successfully!', 'success');
  };

  const statusConfig = {
    pending: { label: 'Pending', badge: 'badge-warning', icon: <Clock size={14} /> },
    submitted: { label: 'Submitted', badge: 'badge-info', icon: <CheckCircle size={14} /> },
    graded: { label: 'Graded', badge: 'badge-success', icon: <Star size={14} /> },
    closed: { label: 'Closed', badge: 'badge-danger', icon: <AlertCircle size={14} /> },
  };

  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'submitted', label: 'Submitted' },
    { key: 'graded', label: 'Graded' },
  ];

  return (
    <Layout title="Assignments" subtitle="View and submit your assignments">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">📝 My Assignments</h2>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: 'var(--white)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border)', width: 'fit-content' }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '8px 20px',
                borderRadius: '10px',
                border: 'none',
                background: activeTab === tab.key ? 'var(--primary)' : 'transparent',
                color: activeTab === tab.key ? 'white' : 'var(--text-light)',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Assignment Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filtered.length === 0 ? (
            <div className="card" style={{ padding: '60px', textAlign: 'center' }}>
              <ClipboardList size={48} style={{ color: 'var(--text-light)', margin: '0 auto 12px', opacity: 0.4 }} />
              <h3 style={{ color: 'var(--text-light)', fontWeight: 600 }}>No assignments found</h3>
            </div>
          ) : (
            filtered.map((a, idx) => {
              const status = getStatus(a);
              const sub = submittedIds.get(a.id);
              const config = statusConfig[status];

              return (
                <div key={a.id} className="card animate-fade-in" style={{ animationDelay: `${idx * 80}ms`, animationFillMode: 'both' }}>
                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '4px' }}>{a.title}</h3>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>{a.courseName}</p>
                      </div>
                      <span className={`badge ${config.badge}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {config.icon} {config.label}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.83rem', color: 'var(--text-light)', lineHeight: 1.5, marginBottom: '14px' }}>
                      {a.description}
                    </p>

                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>📅 Due: <strong style={{ color: 'var(--danger)' }}>{a.dueDate}</strong></span>
                      <span>📊 Marks: <strong>{a.totalMarks}</strong></span>
                      {sub?.submittedOn && <span>✅ Submitted: <strong>{sub.submittedOn}</strong></span>}
                      {sub?.marks !== null && sub?.marks !== undefined && (
                        <span style={{ fontWeight: 700, color: sub.marks >= (a.totalMarks * 0.8) ? 'var(--success)' : 'var(--warning)' }}>
                          Score: {sub.marks}/{a.totalMarks}
                        </span>
                      )}
                    </div>

                    {sub?.feedback && (
                      <div style={{ marginTop: '12px', padding: '12px', background: 'var(--bg)', borderRadius: '8px', borderLeft: '3px solid var(--success)' }}>
                        <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text)', marginBottom: '2px' }}>Faculty Feedback:</p>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>{sub.feedback}</p>
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                      {a.questionFile && (
                        <button 
                          className="btn btn-outline" 
                          style={{ borderColor: '#6366f1', color: '#6366f1', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', padding: '8px 16px' }}
                          onClick={() => addToast(`Downloading ${a.questionFile}...`, 'info')}
                        >
                          <FileText size={16} /> Download Questions
                        </button>
                      )}
                      
                      {status === 'pending' && (
                        <button className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.8rem' }} onClick={() => setSubmitModal(a)}>
                          <Upload size={16} /> Submit Assignment
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Submit Modal */}
        <Modal
          isOpen={!!submitModal}
          onClose={() => setSubmitModal(null)}
          title={`Submit: ${submitModal?.title}`}
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setSubmitModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                <Upload size={16} /> Submit
              </button>
            </>
          }
        >
          <div>
            <div style={{ padding: '14px', background: 'var(--bg)', borderRadius: '10px', marginBottom: '16px' }}>
              <p style={{ fontSize: '0.85rem' }}><strong>Course:</strong> {submitModal?.courseName}</p>
              <p style={{ fontSize: '0.85rem' }}><strong>Due Date:</strong> {submitModal?.dueDate}</p>
              <p style={{ fontSize: '0.85rem' }}><strong>Total Marks:</strong> {submitModal?.totalMarks}</p>
            </div>

            <div className="form-group">
              <label className="form-label">Upload File</label>
              <div style={{
                border: '2px dashed var(--border)',
                borderRadius: '12px',
                padding: '32px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'border-color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <Upload size={32} style={{ color: 'var(--text-light)', margin: '0 auto 8px' }} />
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>Click to upload or drag & drop</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>PDF, ZIP, DOCX up to 10MB</p>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">File Name (optional)</label>
              <input className="form-input" value={fileName} onChange={e => setFileName(e.target.value)} placeholder="e.g. avl_tree_solution.cpp" />
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default AssignmentsPage;
