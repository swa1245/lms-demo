import { useState } from 'react'; 
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import Avatar from '../../components/common/Avatar';
import { useToast } from '../../components/common/Toast';
import { getItem, setItem, KEYS } from '../../utils/storage';
import { departments } from '../../data/indianData';
import { UserPlus, Search, Eye, Pencil, Trash2, Download, X } from 'lucide-react';

const StudentsPage = () => {
  const { addToast } = useToast();
  const [students, setStudents] = useState(() => getItem(KEYS.USERS).filter(u => u.role === 'student'));
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState(null);
  const [editStudent, setEditStudent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [form, setForm] = useState({
    name: '', email: '', password: 'student123', rollNo: '', department: 'Computer Science',
    year: 'First Year', phone: '', dob: '', address: '', parentName: '', parentPhone: '',
    attendance: 85, cgpa: 8.0,
  });

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo?.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = !deptFilter || s.department === deptFilter;
    const matchYear = !yearFilter || s.year === yearFilter;
    return matchSearch && matchDept && matchYear;
  });

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const resetForm = () => setForm({
    name: '', email: '', password: 'student123', rollNo: '', department: 'Computer Science',
    year: 'First Year', phone: '', dob: '', address: '', parentName: '', parentPhone: '',
    attendance: 85, cgpa: 8.0,
  });

  const handleAdd = () => {
    const all = getItem(KEYS.USERS);
    const newStudent = {
      ...form,
      id: `S${String(all.filter(u => u.role === 'student').length + 1).padStart(3, '0')}`,
      role: 'student',
      attendance: Number(form.attendance),
      cgpa: Number(form.cgpa),
    };
    all.push(newStudent);
    setItem(KEYS.USERS, all);
    setStudents(all.filter(u => u.role === 'student'));
    setShowAdd(false);
    resetForm();
    addToast('Student added successfully!', 'success');
  };

  const handleEdit = () => {
    const all = getItem(KEYS.USERS);
    const updated = all.map(u => u.id === editStudent.id ? { ...u, ...form, attendance: Number(form.attendance), cgpa: Number(form.cgpa) } : u);
    setItem(KEYS.USERS, updated);
    setStudents(updated.filter(u => u.role === 'student'));
    setEditStudent(null);
    resetForm();
    addToast('Student updated successfully!', 'success');
  };

  const handleDelete = (id) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    const all = getItem(KEYS.USERS).filter(u => u.id !== id);
    setItem(KEYS.USERS, all);
    setStudents(all.filter(u => u.role === 'student'));
    addToast('Student deleted', 'error');
  };

  const openEdit = (student) => {
    setEditStudent(student);
    setForm({ name: student.name, email: student.email, password: '', rollNo: student.rollNo || '', department: student.department, year: student.year, phone: student.phone, dob: student.dob || '', address: student.address || '', parentName: student.parentName || '', parentPhone: student.parentPhone || '', attendance: student.attendance, cgpa: student.cgpa });
  };

  const exportCSV = () => {
    const headers = ['Name', 'Roll No', 'Department', 'Year', 'Phone', 'Attendance%', 'CGPA'];
    const rows = filtered.map(s => [s.name, s.rollNo, s.department, s.year, s.phone, s.attendance, s.cgpa]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'students_export.csv'; a.click();
    addToast('CSV exported successfully!', 'success');
  };

  const attendanceBadge = (att) => {
    if (att >= 85) return <span className="badge badge-success">{att}%</span>;
    if (att >= 75) return <span className="badge badge-warning">{att}%</span>;
    return <span className="badge badge-danger">{att}%</span>;
  };

  const FormFields = () => (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
        <div className="form-group"><label className="form-label">Email *</label><input className="form-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
        <div className="form-group"><label className="form-label">Roll No *</label><input className="form-input" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} required /></div>
        <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
        <div className="form-group"><label className="form-label">Department</label><select className="form-select" value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>{departments.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Year</label><select className="form-select" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })}>{['First Year', 'Second Year', 'Third Year', 'Final Year'].map(y => <option key={y} value={y}>{y}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Date of Birth</label><input className="form-input" placeholder="DD/MM/YYYY" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} /></div>
        <div className="form-group"><label className="form-label">CGPA</label><input className="form-input" type="number" step="0.1" min="0" max="10" value={form.cgpa} onChange={e => setForm({ ...form, cgpa: e.target.value })} /></div>
      </div>
      <div className="form-group"><label className="form-label">Address</label><input className="form-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div className="form-group"><label className="form-label">Parent Name</label><input className="form-input" value={form.parentName} onChange={e => setForm({ ...form, parentName: e.target.value })} /></div>
        <div className="form-group"><label className="form-label">Parent Phone</label><input className="form-input" value={form.parentPhone} onChange={e => setForm({ ...form, parentPhone: e.target.value })} /></div>
      </div>
    </>
  );

  return (
    <Layout title="Students" subtitle="Manage all student records">
      <div className="page-container">
        <div className="page-header">
          <div>
            <h2 className="page-title">Students ({filtered.length})</h2>
            <p className="page-subtitle">Total students across all departments</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-outline btn-sm" onClick={exportCSV}><Download size={16} /> Export CSV</button>
            <button className="btn btn-primary" onClick={() => { resetForm(); setShowAdd(true); }}><UserPlus size={18} /> Add Student</button>
          </div>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input className="form-input" placeholder="Search by name, roll no, email..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} style={{ paddingLeft: '36px', width: '100%' }} />
          </div>
          <select className="form-select" value={deptFilter} onChange={e => { setDeptFilter(e.target.value); setCurrentPage(1); }}>
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select className="form-select" value={yearFilter} onChange={e => { setYearFilter(e.target.value); setCurrentPage(1); }}>
            <option value="">All Years</option>
            {['First Year', 'Second Year', 'Third Year', 'Final Year'].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="table-container animate-fade-in">
          <table className="table">
            <thead>
              <tr>
                <th>#</th><th>Student</th><th>Roll No</th><th>Department</th><th>Year</th><th>Phone</th><th>Attendance</th><th>CGPA</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={9} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>No students found</td></tr>
              ) : paginated.map((s, idx) => (
                <tr key={s.id}>
                  <td>{(currentPage - 1) * pageSize + idx + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Avatar name={s.name} size={32} />
                      <div>
                        <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{s.name}</p>
                        <p style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-primary">{s.rollNo}</span></td>
                  <td style={{ fontSize: '0.83rem' }}>{s.department}</td>
                  <td style={{ fontSize: '0.83rem' }}>{s.year}</td>
                  <td style={{ fontSize: '0.83rem' }}>{s.phone}</td>
                  <td>{attendanceBadge(s.attendance)}</td>
                  <td><span style={{ fontWeight: 700, color: 'var(--primary)' }}>{s.cgpa}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button className="btn btn-ghost btn-icon" onClick={() => setShowView(s)} title="View"><Eye size={16} color="var(--primary)" /></button>
                      <button className="btn btn-ghost btn-icon" onClick={() => openEdit(s)} title="Edit"><Pencil size={16} color="var(--warning)" /></button>
                      <button className="btn btn-ghost btn-icon" onClick={() => handleDelete(s.id)} title="Delete"><Trash2 size={16} color="var(--danger)" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Page {currentPage} of {totalPages}</p>
            <div className="pagination">
              <button className="pagination-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i + 1} className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`} onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
              ))}
              <button className="pagination-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</button>
            </div>
          </div>
        )}

        {/* Add Modal */}
        <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add New Student" size="lg"
          footer={<><button className="btn btn-outline" onClick={() => setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={handleAdd}>Add Student</button></>}
        >
          <FormFields />
        </Modal>

        {/* Edit Modal */}
        <Modal isOpen={!!editStudent} onClose={() => setEditStudent(null)} title="Edit Student" size="lg"
          footer={<><button className="btn btn-outline" onClick={() => setEditStudent(null)}>Cancel</button><button className="btn btn-primary" onClick={handleEdit}>Save Changes</button></>}
        >
          <FormFields />
        </Modal>

        {/* View Modal */}
        <Modal isOpen={!!showView} onClose={() => setShowView(null)} title="Student Profile" size="lg">
          {showView && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', padding: '20px', background: 'var(--bg)', borderRadius: '12px' }}>
                <Avatar name={showView.name} size={60} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{showView.name}</h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{showView.rollNo} • {showView.department}</p>
                  <span className="badge badge-success" style={{ marginTop: '4px' }}>Active</span>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { label: 'Email', value: showView.email },
                  { label: 'Phone', value: showView.phone },
                  { label: 'Year', value: showView.year },
                  { label: 'Date of Birth', value: showView.dob },
                  { label: 'Address', value: showView.address },
                  { label: 'Parent', value: showView.parentName },
                  { label: 'Parent Phone', value: showView.parentPhone },
                  { label: 'CGPA', value: showView.cgpa },
                  { label: 'Attendance', value: `${showView.attendance}%` },
                ].map(item => (
                  <div key={item.label}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)', marginBottom: '2px' }}>{item.label}</p>
                    <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{item.value || '—'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  );
};

export default StudentsPage;
