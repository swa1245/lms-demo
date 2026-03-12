import { useState } from 'react';
import Layout from '../../components/common/Layout';
import Avatar from '../../components/common/Avatar';
import Modal from '../../components/common/Modal'; // Assuming Modal exists in common
import { useToast } from '../../components/common/Toast';
import { useAuth } from '../../context/AuthContext';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { Save, CheckCircle, XCircle, AlertTriangle, FileText, Upload } from 'lucide-react';

const MarkAttendance = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const courses = getItem(KEYS.COURSES).filter(c => c.facultyId === user?.id);
  const allUsers = getItem(KEYS.USERS);
  const students = allUsers.filter(u => u.role === 'student');

  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState(() => getItem(KEYS.ATTENDANCE));
  const [pastReason, setPastReason] = useState('');
  const [pastFile, setPastFile] = useState(null);
  const [showPastModal, setShowPastModal] = useState(false);
  
  const todayStr = new Date().toISOString().split('T')[0];
  const isPastDate = selectedDate < todayStr;

  const course = courses.find(c => c.id === selectedCourse);
  const courseStudents = course ? students.filter(s => s.department === course.department) : [];

  const dateStr = selectedDate.split('-').reverse().join('/');
  const existing = attendance.find(a => a.courseId === selectedCourse && a.date === dateStr);

  const [records, setRecords] = useState(() => {
    if (existing) return existing.records;
    return courseStudents.map(s => ({ studentId: s.id, status: 'present' }));
  });

  const handleCourseChange = (courseId) => {
    setSelectedCourse(courseId);
    const c = courses.find(c => c.id === courseId);
    const cs = c ? students.filter(s => s.department === c.department) : [];
    const ex = attendance.find(a => a.courseId === courseId && a.date === dateStr);
    setRecords(ex ? ex.records : cs.map(s => ({ studentId: s.id, status: 'present' })));
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    const ds = date.split('-').reverse().join('/');
    const ex = attendance.find(a => a.courseId === selectedCourse && a.date === ds);
    const cs = course ? students.filter(s => s.department === course.department) : [];
    setRecords(ex ? ex.records : cs.map(s => ({ studentId: s.id, status: 'present' })));
    // Clear reason when date changes
    setPastReason('');
    setPastFile(null);
  };

  const toggleStatus = (studentId) => {
    if (isPastDate && !pastReason) {
      setShowPastModal(true);
    }
    setRecords(prev => prev.map(r => r.studentId === studentId ? { ...r, status: r.status === 'present' ? 'absent' : 'present' } : r));
  };

  const selectAll = (status) => {
    if (isPastDate && !pastReason) {
      setShowPastModal(true);
    }
    setRecords(prev => prev.map(r => ({ ...r, status })));
  };

  const saveAttendance = () => {
    if (isPastDate && !pastReason.trim()) {
      setShowPastModal(true);
      addToast('Reason required for past attendance updates.', 'warning');
      return;
    }

    const ds = selectedDate.split('-').reverse().join('/');
    const updated = [...attendance.filter(a => !(a.courseId === selectedCourse && a.date === ds)), { 
      date: ds, 
      courseId: selectedCourse, 
      records,
      pastReason: isPastDate ? pastReason : null,
      updatedAt: new Date().toLocaleString()
    }];
    setItem(KEYS.ATTENDANCE, updated);
    setAttendance(updated);
    addToast('Attendance saved successfully!', 'success');
  };

  const presentCount = records.filter(r => r.status === 'present').length;
  const absentCount = records.filter(r => r.status === 'absent').length;
  const percentage = records.length > 0 ? Math.round((presentCount / records.length) * 100) : 0;

  return (
    <Layout title="Mark Attendance" subtitle="Record daily attendance for your courses">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">✅ Mark Attendance</h2>
        </div>

        {/* Controls */}
        <div className="card" style={{ padding: '20px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '200px', marginBottom: 0 }}>
              <label className="form-label">Select Course</label>
              <select className="form-select" value={selectedCourse} onChange={e => handleCourseChange(e.target.value)}>
                {courses.map(c => <option key={c.id} value={c.id}>{c.code} - {c.name}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ minWidth: '180px', marginBottom: 0 }}>
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={selectedDate} onChange={e => handleDateChange(e.target.value)} />
            </div>
            {isPastDate && (
              <div style={{ 
                background: '#fffbeb', 
                padding: '8px 12px', 
                borderRadius: '8px', 
                border: '1px solid #fde68a',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#b45309',
                fontSize: '0.8rem',
                fontWeight: 600
              }}>
                <AlertTriangle size={16} /> Past Update Mode
              </div>
            )}
          </div>
        </div>

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--success)' }}>{presentCount}</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Present</p>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--danger)' }}>{absentCount}</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Absent</p>
          </div>
          <div className="card" style={{ padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{percentage}%</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>Attendance</p>
          </div>
        </div>

        {/* Student List */}
        <div className="card animate-fade-in">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Students — {course?.name || ''}</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-sm btn-success" onClick={() => selectAll('present')}>All Present</button>
              <button className="btn btn-sm btn-danger" onClick={() => selectAll('absent')}>All Absent</button>
            </div>
          </div>
          <div>
            {courseStudents.map((student, idx) => {
              const record = records.find(r => r.studentId === student.id);
              const isPresent = record?.status === 'present';
              return (
                <div key={student.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 20px',
                  borderBottom: '1px solid var(--border)',
                  animation: 'fadeIn 0.3s ease',
                  animationDelay: `${idx * 40}ms`,
                  animationFillMode: 'both',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ width: '24px', fontSize: '0.78rem', color: 'var(--text-light)', fontWeight: 600 }}>{idx + 1}</span>
                    <Avatar name={student.name} size={34} />
                    <div>
                      <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{student.name}</p>
                      <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{student.rollNo} • {student.year}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleStatus(student.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 20px',
                      borderRadius: '20px',
                      border: 'none',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      background: isPresent ? '#d1fae5' : '#fee2e2',
                      color: isPresent ? '#065f46' : '#991b1b',
                      transition: 'all 0.2s',
                    }}
                  >
                    {isPresent ? <CheckCircle size={16} /> : <XCircle size={16} />}
                    {isPresent ? 'Present' : 'Absent'}
                  </button>
                </div>
              );
            })}
          </div>
          
          <div style={{ padding: '20px' }}>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={saveAttendance}>
              <Save size={20} /> Save Attendance
            </button>
          </div>
        </div>

        {/* Past Attendance Modal */}
        {showPastModal && (
          <Modal
            isOpen={showPastModal}
            onClose={() => setShowPastModal(false)}
            title="Reason for Past Update"
            size="medium"
          >
            <div style={{ padding: '8px' }}>
              <div style={{ background: '#fffbeb', padding: '16px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #fde68a' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <AlertTriangle size={24} color="#b45309" />
                  <div>
                    <p style={{ fontWeight: 700, color: '#b45309', fontSize: '0.9rem' }}>Justification Required</p>
                    <p style={{ fontSize: '0.8rem', color: '#b45309', opacity: 0.9 }}>You are modifying attendance for <strong>{dateStr}</strong>. Please provide a brief reason for this retrospective change.</p>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ fontWeight: 700 }}>Brief Reason <span style={{ color: 'var(--danger)' }}>*</span></label>
                <textarea 
                  className="form-input" 
                  rows="3"
                  value={pastReason}
                  onChange={e => setPastReason(e.target.value)}
                  placeholder="E.g., System was down, late entry for medical reasons..."
                  style={{ resize: 'none' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '32px' }}>
                <label className="form-label" style={{ fontWeight: 700 }}>Supporting Document (PDF/JPG)</label>
                <div style={{ 
                  border: '2px dashed #e2e8f0', 
                  borderRadius: '12px', 
                  padding: '20px', 
                  textAlign: 'center',
                  background: pastFile ? '#f0f9ff' : 'transparent',
                  cursor: 'pointer',
                  position: 'relative'
                }}>
                  <input 
                    type="file" 
                    onChange={e => setPastFile(e.target.files[0])}
                    style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
                  />
                  {pastFile ? (
                    <div style={{ color: '#0369a1' }}>
                      <FileText size={32} style={{ margin: '0 auto 8px' }} />
                      <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{pastFile.name}</p>
                    </div>
                  ) : (
                    <div style={{ color: '#94a3b8' }}>
                      <Upload size={32} style={{ margin: '0 auto 8px' }} />
                      <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>Click or drag to upload document</p>
                    </div>
                  )}
                </div>
              </div>

              <button 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '14px' }}
                onClick={() => {
                  if(!pastReason.trim()) {
                    addToast('Please enter a reason.', 'error');
                    return;
                  }
                  setShowPastModal(false);
                  addToast('Justification recorded. You can now save.', 'success');
                }}
              >
                Continue Updating
              </button>
            </div>
          </Modal>
        )}
      </div>
    </Layout>
  );
};

export default MarkAttendance;
