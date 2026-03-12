import { useState } from 'react';
import Layout from '../../components/common/Layout';
import { useToast } from '../../components/common/Toast';
import Avatar from '../../components/common/Avatar';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CalendarCheck, Save, CheckCircle, XCircle } from 'lucide-react';

const AttendancePage = () => {
  const { addToast } = useToast();
  const courses = getItem(KEYS.COURSES);
  const allUsers = getItem(KEYS.USERS);
  const students = allUsers.filter(u => u.role === 'student');

  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState(() => getItem(KEYS.ATTENDANCE));

  const course = courses.find(c => c.id === selectedCourse);
  const courseStudents = course ? students.filter(s => s.department === course.department) : [];

  // Get existing attendance for this date/course
  const existing = attendance.find(a => a.courseId === selectedCourse && a.date === selectedDate.split('-').reverse().join('/'));
  const [records, setRecords] = useState(() => {
    if (existing) return existing.records;
    return courseStudents.map(s => ({ studentId: s.id, status: 'present' }));
  });

  const handleCourseChange = (courseId) => {
    setSelectedCourse(courseId);
    const c = courses.find(c => c.id === courseId);
    const cs = c ? students.filter(s => s.department === c.department) : [];
    const dateStr = selectedDate.split('-').reverse().join('/');
    const ex = attendance.find(a => a.courseId === courseId && a.date === dateStr);
    setRecords(ex ? ex.records : cs.map(s => ({ studentId: s.id, status: 'present' })));
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    const dateStr = date.split('-').reverse().join('/');
    const ex = attendance.find(a => a.courseId === selectedCourse && a.date === dateStr);
    setRecords(ex ? ex.records : courseStudents.map(s => ({ studentId: s.id, status: 'present' })));
  };

  const toggleStatus = (studentId) => {
    setRecords(prev => prev.map(r => r.studentId === studentId ? { ...r, status: r.status === 'present' ? 'absent' : 'present' } : r));
  };

  const selectAll = (status) => setRecords(prev => prev.map(r => ({ ...r, status })));

  const saveAttendance = () => {
    const dateStr = selectedDate.split('-').reverse().join('/');
    const updated = [...attendance.filter(a => !(a.courseId === selectedCourse && a.date === dateStr)), { date: dateStr, courseId: selectedCourse, records }];
    setItem(KEYS.ATTENDANCE, updated);
    setAttendance(updated);
    addToast('Attendance saved successfully!', 'success');
  };

  const presentCount = records.filter(r => r.status === 'present').length;
  const absentCount = records.filter(r => r.status === 'absent').length;
  const percentage = records.length > 0 ? Math.round((presentCount / records.length) * 100) : 0;

  // Chart data: last 7 entries for this course
  const courseAtt = attendance.filter(a => a.courseId === selectedCourse).slice(-7);
  const chartData = courseAtt.map(a => ({
    date: a.date,
    attendance: a.records.length > 0 ? Math.round((a.records.filter(r => r.status === 'present').length / a.records.length) * 100) : 0,
  }));

  return (
    <Layout title="Attendance" subtitle="Mark and manage attendance">
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">📋 Attendance Management</h2>
        </div>

        <div className="grid-60-40">
          <div>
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
            <div className="card">
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Mark Attendance — {course?.name || ''}</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button className="btn btn-sm btn-success" onClick={() => selectAll('present')}>All Present</button>
                  <button className="btn btn-sm btn-danger" onClick={() => selectAll('absent')}>All Absent</button>
                </div>
              </div>
              <div>
                {courseStudents.map(student => {
                  const record = records.find(r => r.studentId === student.id);
                  const isPresent = record?.status === 'present';
                  return (
                    <div key={student.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 20px',
                      borderBottom: '1px solid var(--border)',
                      transition: 'background 0.2s',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Avatar name={student.name} size={34} />
                        <div>
                          <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{student.name}</p>
                          <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{student.rollNo}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleStatus(student.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 16px',
                          borderRadius: '20px',
                          border: 'none',
                          fontWeight: 600,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                          background: isPresent ? '#d1fae5' : '#fee2e2',
                          color: isPresent ? '#065f46' : '#991b1b',
                          transition: 'all 0.2s',
                        }}
                      >
                        {isPresent ? <CheckCircle size={14} /> : <XCircle size={14} />}
                        {isPresent ? 'Present' : 'Absent'}
                      </button>
                    </div>
                  );
                })}
              </div>
              <div style={{ padding: '16px 20px' }}>
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={saveAttendance}>
                  <Save size={18} /> Save Attendance
                </button>
              </div>
            </div>
          </div>

          {/* Right: Chart */}
          <div className="card" style={{ padding: '20px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px' }}>Attendance Trend</h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--text-light)' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-light)' }} unit="%" />
                  <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid var(--border)', fontSize: '0.8rem' }} />
                  <Bar dataKey="attendance" name="Attendance %" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                No attendance data recorded for this course yet
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AttendancePage;
