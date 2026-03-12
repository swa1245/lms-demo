import { useState } from 'react';
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import Avatar from '../../components/common/Avatar';
import { useToast } from '../../components/common/Toast';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { departments } from '../../data/indianData';
import { UserPlus, Eye, Pencil, Trash2, Search } from 'lucide-react';

const TeachersPage = () => {
  const { addToast } = useToast();
  const [teachers, setTeachers] = useState(() => getItem(KEYS.USERS).filter(u => u.role === 'faculty'));
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState(null);
  const [editTeacher, setEditTeacher] = useState(null);

  const [form, setForm] = useState({
    name: '', email: '', password: 'faculty123', phone: '', department: 'Computer Science',
    designation: 'Assistant Professor', subjects: '', qualification: '', experience: '', joinDate: '',
  });

  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.email.toLowerCase().includes(search.toLowerCase()) ||
    t.department?.toLowerCase().includes(search.toLowerCase())
  );

  const courses = getItem(KEYS.COURSES);

  const resetForm = () => setForm({
    name: '', email: '', password: 'faculty123', phone: '', department: 'Computer Science',
    designation: 'Assistant Professor', subjects: '', qualification: '', experience: '', joinDate: '',
  });

  const handleAdd = () => {
    const all = getItem(KEYS.USERS);
    const newTeacher = {
      ...form,
      id: `F${String(all.filter(u => u.role === 'faculty').length + 1).padStart(3, '0')}`,
      role: 'faculty',
      subjects: form.subjects.split(',').map(s => s.trim()).filter(Boolean),
    };
    all.push(newTeacher);
    setItem(KEYS.USERS, all);
    setTeachers(all.filter(u => u.role === 'faculty'));
    setShowAdd(false);
    resetForm();
    addToast('Teacher added successfully!', 'success');
  };

  const handleEdit = () => {
    const all = getItem(KEYS.USERS);
    const updated = all.map(u => u.id === editTeacher.id ? {
      ...u, ...form,
      subjects: typeof form.subjects === 'string' ? form.subjects.split(',').map(s => s.trim()).filter(Boolean) : form.subjects,
    } : u);
    setItem(KEYS.USERS, updated);
    setTeachers(updated.filter(u => u.role === 'faculty'));
    setEditTeacher(null);
    resetForm();
    addToast('Teacher updated successfully!', 'success');
  };

  const handleDelete = (id) => {
    if (!confirm('Are you sure?')) return;
    const all = getItem(KEYS.USERS).filter(u => u.id !== id);
    setItem(KEYS.USERS, all);
    setTeachers(all.filter(u => u.role === 'faculty'));
    addToast('Teacher removed', 'error');
  };

  const openEdit = (teacher) => {
    setEditTeacher(teacher);
    setForm({
      name: teacher.name, email: teacher.email, password: '', phone: teacher.phone,
      department: teacher.department, designation: teacher.designation,
      subjects: Array.isArray(teacher.subjects) ? teacher.subjects.join(', ') : teacher.subjects || '',
      qualification: teacher.qualification || '', experience: teacher.experience || '', joinDate: teacher.joinDate || '',
    });
  };

  const FormFields = () => (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
        <div className="form-group"><label className="form-label">Email *</label><input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
        <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
        <div className="form-group"><label className="form-label">Designation</label><input className="form-input" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} /></div>
        <div className="form-group"><label className="form-label">Department</label><select className="form-select" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>{departments.map(d => <option key={d}>{d}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Qualification</label><input className="form-input" value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} /></div>
        <div className="form-group"><label className="form-label">Experience</label><input className="form-input" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 10 Years" /></div>
        <div className="form-group"><label className="form-label">Join Date</label><input className="form-input" value={form.joinDate} onChange={e => setForm({ ...form, joinDate: e.target.value })} placeholder="DD/MM/YYYY" /></div>
      </div>
      <div className="form-group"><label className="form-label">Subjects (comma separated)</label><input className="form-input" value={form.subjects} onChange={e => setForm({ ...form, subjects: e.target.value })} placeholder="e.g. Data Structures, Algorithms, DBMS" /></div>
    </>
  );

  return (
    <Layout title="Teachers" subtitle="Manage faculty members">
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2 className="page-title">Faculty ({filtered.length})</h2>
            <p className="page-subtitle">All teaching staff members</p>
          </div>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowAdd(true); }}><UserPlus size={18} /> Add Teacher</button>
        </div>

        {/* Search */}
        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: '250px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input className="form-input" placeholder="Search faculty by name, email, department..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '36px', width: '100%' }} />
          </div>
        </div>

        {/* Table */}
        <div className="table-container animate-fade-in">
          <table className="table">
            <thead>
              <tr>
                <th>Faculty</th><th>ID</th><th>Department</th><th>Designation</th><th>Subjects</th><th>Experience</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Avatar name={t.name} size={34} />
                      <div>
                        <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{t.name}</p>
                        <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{t.email}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-info">{t.id}</span></td>
                  <td style={{ fontSize: '0.83rem' }}>{t.department}</td>
                  <td style={{ fontSize: '0.83rem' }}>{t.designation}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {(Array.isArray(t.subjects) ? t.subjects : []).slice(0, 2).map(s => (
                        <span key={s} className="badge badge-gold" style={{ fontSize: '0.7rem' }}>{s}</span>
                      ))}
                      {t.subjects?.length > 2 && <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>+{t.subjects.length - 2}</span>}
                    </div>
                  </td>
                  <td style={{ fontSize: '0.83rem' }}>{t.experience}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button className="btn btn-ghost btn-icon" onClick={() => setShowView(t)}><Eye size={16} color="var(--primary)" /></button>
                      <button className="btn btn-ghost btn-icon" onClick={() => openEdit(t)}><Pencil size={16} color="var(--warning)" /></button>
                      <button className="btn btn-ghost btn-icon" onClick={() => handleDelete(t.id)}><Trash2 size={16} color="var(--danger)" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Modal */}
        <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Teacher" size="lg"
          footer={<><button className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}>Add Teacher</button></>}
        >
          <FormFields />
        </Modal>

        {/* Edit Modal */}
        <Modal isOpen={!!editTeacher} onClose={() => setEditTeacher(null)} title="Edit Teacher" size="lg"
          footer={<><button className="btn btn-outline" onClick={() => setEditTeacher(null)}>Cancel</button><button className="btn btn-primary" onClick={handleEdit}>Save Changes</button></>}
        >
          <FormFields />
        </Modal>

        {/* View Modal */}
        <Modal isOpen={!!showView} onClose={() => setShowView(null)} title="Teacher Profile" size="lg">
          {showView && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', padding: '20px', background: 'var(--bg)', borderRadius: '12px' }}>
                <Avatar name={showView.name} size={60} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{showView.name}</h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{showView.designation} • {showView.department}</p>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                {[
                  { label: 'Email', val: showView.email },
                  { label: 'Phone', val: showView.phone },
                  { label: 'Qualification', val: showView.qualification },
                  { label: 'Experience', val: showView.experience },
                  { label: 'Join Date', val: showView.joinDate },
                  { label: 'Employee ID', val: showView.id },
                ].map(i => (
                  <div key={i.label}><p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)' }}>{i.label}</p><p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{i.val || '—'}</p></div>
                ))}
              </div>
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '8px' }}>Subjects</p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {(Array.isArray(showView.subjects) ? showView.subjects : []).map(s => <span key={s} className="badge badge-primary">{s}</span>)}
                </div>
              </div>
              <div style={{ marginTop: '20px' }}>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '8px' }}>Assigned Courses</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {courses.filter(c => c.facultyId === showView.id).map(c => (
                    <div key={c.id} style={{ padding: '10px', background: 'var(--bg)', borderRadius: '8px', fontSize: '0.85rem' }}>
                      <span style={{ fontWeight: 600 }}>{c.code}</span> — {c.name} <span style={{ color: 'var(--text-light)' }}>({c.year})</span>
                    </div>
                  ))}
                  {courses.filter(c => c.facultyId === showView.id).length === 0 && (
                    <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>No courses assigned</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  );
};

export default TeachersPage;
