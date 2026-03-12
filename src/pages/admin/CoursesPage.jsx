import { useState } from 'react';
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import Avatar from '../../components/common/Avatar';
import { useToast } from '../../components/common/Toast';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { departments } from '../../data/indianData';
import { PlusCircle, Users, Clock, MapPin, BookOpen } from 'lucide-react';

const CoursesPage = () => {
  const { addToast } = useToast();
  const [courses, setCourses] = useState(() => getItem(KEYS.COURSES));
  const [activeDept, setActiveDept] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState(null);

  const faculty = getItem(KEYS.USERS).filter(u => u.role === 'faculty');

  const [form, setForm] = useState({
    code: '', name: '', department: 'Computer Science', facultyId: '', year: 'First Year',
    credits: 3, maxStudents: 60, schedule: '', room: '', description: '',
  });

  const filtered = activeDept === 'All' ? courses : courses.filter(c => c.department === activeDept);

  const handleAdd = () => {
    const f = faculty.find(f => f.id === form.facultyId);
    const newCourse = {
      ...form,
      id: `CRS${String(courses.length + 1).padStart(3, '0')}`,
      facultyName: f ? f.name : '',
      enrolled: 0,
      credits: Number(form.credits),
      maxStudents: Number(form.maxStudents),
      status: 'active',
    };
    const updated = [...courses, newCourse];
    setItem(KEYS.COURSES, updated);
    setCourses(updated);
    setShowAdd(false);
    addToast('Course added successfully!', 'success');
  };

  const handleDelete = (id) => {
    if (!confirm('Delete this course?')) return;
    const updated = courses.filter(c => c.id !== id);
    setItem(KEYS.COURSES, updated);
    setCourses(updated);
    addToast('Course deleted', 'error');
  };

  const deptTabs = ['All', ...new Set(courses.map(c => c.department))];

  return (
    <Layout title="Courses" subtitle="Manage all academic courses">
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2 className="page-title">Courses ({filtered.length})</h2>
            <p className="page-subtitle">Active courses across departments</p>
          </div>
          <button className="btn btn-primary" onClick={() => { setForm({ code: '', name: '', department: 'Computer Science', facultyId: '', year: 'First Year', credits: 3, maxStudents: 60, schedule: '', room: '', description: '' }); setShowAdd(true); }}>
            <PlusCircle size={18} /> Add Course
          </button>
        </div>

        {/* Department Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '4px' }}>
          {deptTabs.map(dept => (
            <button
              key={dept}
              onClick={() => setActiveDept(dept)}
              style={{
                padding: '8px 18px',
                borderRadius: '20px',
                border: 'none',
                background: activeDept === dept ? 'var(--primary)' : 'var(--white)',
                color: activeDept === dept ? 'white' : 'var(--text-light)',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: activeDept === dept ? '0 2px 8px rgba(15,52,96,0.3)' : '0 1px 3px rgba(0,0,0,0.06)',
                transition: 'all 0.2s',
              }}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Course Cards Grid */}
        <div className="grid-3">
          {filtered.map((course, idx) => {
            const progress = course.maxStudents ? (course.enrolled / course.maxStudents) * 100 : 0;
            return (
              <div key={course.id} className="card animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms`, animationFillMode: 'both' }}>
                <div style={{ padding: '20px' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>{course.code}</span>
                    <span className={`badge ${course.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                      {course.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px', lineHeight: 1.3 }}>{course.name}</h3>
                  <span className="badge badge-gold" style={{ marginBottom: '12px', fontSize: '0.7rem' }}>{course.department}</span>

                  {/* Faculty */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', marginBottom: '14px' }}>
                    <Avatar name={course.facultyName} size={28} />
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-light)' }}>{course.facultyName}</span>
                  </div>

                  {/* Enrollment Progress */}
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Users size={12} /> {course.enrolled}/{course.maxStudents} enrolled
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{Math.round(progress)}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${progress}%`, background: progress > 90 ? 'var(--danger)' : progress > 70 ? 'var(--warning)' : 'var(--success)' }} />
                    </div>
                  </div>

                  {/* Schedule + Room */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={13} /> {course.schedule}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={13} /> {course.room}</div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                    <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => setShowView(course)}>View Details</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(course.id)}>Delete</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add Course Modal */}
        <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Course" size="lg"
          footer={<><button className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}>Add Course</button></>}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group"><label className="form-label">Course Code *</label><input className="form-input" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} placeholder="e.g. CS401" /></div>
            <div className="form-group"><label className="form-label">Course Name *</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Department</label><select className="form-select" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>{departments.map(d => <option key={d}>{d}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Faculty</label><select className="form-select" value={form.facultyId} onChange={e => setForm({ ...form, facultyId: e.target.value })}><option value="">Select Faculty</option>{faculty.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Year</label><select className="form-select" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })}>{['First Year', 'Second Year', 'Third Year', 'Final Year'].map(y => <option key={y}>{y}</option>)}</select></div>
            <div className="form-group"><label className="form-label">Credits</label><input className="form-input" type="number" value={form.credits} onChange={e => setForm({ ...form, credits: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Max Students</label><input className="form-input" type="number" value={form.maxStudents} onChange={e => setForm({ ...form, maxStudents: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Room</label><input className="form-input" value={form.room} onChange={e => setForm({ ...form, room: e.target.value })} /></div>
          </div>
          <div className="form-group"><label className="form-label">Schedule</label><input className="form-input" value={form.schedule} onChange={e => setForm({ ...form, schedule: e.target.value })} placeholder="e.g. Mon/Wed/Fri - 10:00 AM" /></div>
          <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ resize: 'vertical' }} /></div>
        </Modal>

        {/* View Course Modal */}
        <Modal isOpen={!!showView} onClose={() => setShowView(null)} title="Course Details" size="lg">
          {showView && (
            <div>
              <div style={{ padding: '20px', background: 'var(--bg)', borderRadius: '12px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <span className="badge badge-primary">{showView.code}</span>
                  <span className="badge badge-success">{showView.status}</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '4px' }}>{showView.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{showView.department} • {showView.year}</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { label: 'Faculty', val: showView.facultyName },
                  { label: 'Credits', val: showView.credits },
                  { label: 'Schedule', val: showView.schedule },
                  { label: 'Room', val: showView.room },
                  { label: 'Enrolled', val: `${showView.enrolled}/${showView.maxStudents}` },
                ].map(i => (
                  <div key={i.label}><p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)' }}>{i.label}</p><p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{i.val}</p></div>
                ))}
              </div>
              {showView.description && (
                <div style={{ marginTop: '16px' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '4px' }}>Description</p>
                  <p style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>{showView.description}</p>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  );
};

export default CoursesPage;
