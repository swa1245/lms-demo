import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, addItem, updateItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { FileClock, Plus, CheckCircle2, XCircle, Clock, Calendar, User, FileText, AlertCircle } from 'lucide-react';

const LeaveManagement = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ type: 'Medical Leave', fromDate: '', toDate: '', reason: '' });

  useEffect(() => {
    const allLeaves = getItem(KEYS.LEAVE);
    if (user.role === 'faculty') {
      // Faculty see their own leave applications
      setLeaves(allLeaves.filter(l => l.userId === user.id));
    } else if (user.role === 'admin') {
      // Admins see all leave applications (from faculty)
      setLeaves(allLeaves);
    } else {
      setLeaves([]);
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newLeave = {
      id: `LV${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      department: user.department,
      ...formData,
      days: Math.ceil((new Date(formData.toDate) - new Date(formData.fromDate)) / (1000 * 60 * 60 * 24)) + 1,
      status: 'pending',
      appliedOn: new Date().toLocaleDateString(),
    };
    addItem(KEYS.LEAVE, newLeave);
    setLeaves([...leaves, newLeave]);
    setShowForm(false);
    setFormData({ type: 'Medical Leave', fromDate: '', toDate: '', reason: '' });
  };

  const handleStatus = (id, status) => {
    updateItem(KEYS.LEAVE, id, { status, approvedBy: user.id, approvedByName: user.name });
    setLeaves(leaves.map(l => l.id === id ? { ...l, status, approvedByName: user.name } : l));
  };

  const getStatusBadge = (status) => {
    const styles = {
      approved: { bg: '#ecfdf5', color: '#059669', icon: <CheckCircle2 size={14} /> },
      rejected: { bg: '#fef2f2', color: '#dc2626', icon: <XCircle size={14} /> },
      pending: { bg: '#fffbeb', color: '#d97706', icon: <Clock size={14} /> }
    };
    const s = styles[status] || styles.pending;
    return (
      <span style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '5px', 
        padding: '4px 10px', 
        borderRadius: '20px', 
        background: s.bg, 
        color: s.color, 
        fontSize: '0.75rem', 
        fontWeight: 700,
        textTransform: 'uppercase'
      }}>
        {s.icon} {status}
      </span>
    );
  };

  if (user.role === 'student') {
    return (
      <Layout title="Leave Applications" subtitle="Feature restricted">
        <div style={{ padding: '60px 24px', textAlign: 'center' }}>
          <AlertCircle size={60} color="var(--text-light)" style={{ opacity: 0.2, margin: '0 auto 20px' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Feature Not Required</h2>
          <p style={{ color: 'var(--text-light)', maxWidth: '500px', margin: '10px auto' }}>Students are not required to submit formal leave applications through the portal. Please inform your department head directly if needed.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Leave Management" subtitle={user.role === 'faculty' ? 'Apply for leave and track your requests' : 'Manage faculty leave requests'}>
      <div style={{ padding: '24px' }}>
        {/* Header Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ padding: '15px 20px', background: 'white', borderRadius: '12px', border: '1px solid #edf2f7', textAlign: 'center' }}>
              <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Annual Limit</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>15</p>
            </div>
            <div style={{ padding: '15px 20px', background: 'white', borderRadius: '12px', border: '1px solid #edf2f7', textAlign: 'center' }}>
              <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Used Leave</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#e94560' }}>{leaves.filter(l => l.status === 'approved' && l.userId === user.id).length}</p>
            </div>
          </div>
          
          {user.role === 'faculty' && (
            <button
              onClick={() => setShowForm(true)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: 'var(--primary)', color: 'white', borderRadius: '12px', border: 'none', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 15px rgba(15,52,96,0.2)' }}
            >
              <Plus size={20} /> Request Leave
            </button>
          )}
        </div>

        {/* Modal Form for Faculty */}
        {showForm && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <div style={{ background: 'white', width: '100%', maxWidth: '500px', borderRadius: '20px', padding: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1a365d', marginBottom: '24px' }}>Leave Request (to Admin)</h2>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#4a5568', marginBottom: '8px' }}>Leave Type</label>
                  <select 
                    value={formData.type} 
                    onChange={e => setFormData({...formData, type: e.target.value})}
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none' }}
                  >
                    <option>Medical Leave</option>
                    <option>Casual Leave</option>
                    <option>Sabbatical</option>
                    <option>Duty Leave</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#4a5568', marginBottom: '8px' }}>From Date</label>
                    <input type="date" required onChange={e => setFormData({...formData, fromDate: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#4a5568', marginBottom: '8px' }}>To Date</label>
                    <input type="date" required onChange={e => setFormData({...formData, toDate: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#4a5568', marginBottom: '8px' }}>Reason / Description</label>
                  <textarea 
                    rows="3" 
                    required
                    placeholder="Briefly explain the reason..."
                    onChange={e => setFormData({...formData, reason: e.target.value})}
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', resize: 'none' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                  <button type="button" onClick={() => setShowForm(false)} style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'white', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ flex: 2, padding: '12px', borderRadius: '10px', border: 'none', background: 'var(--primary)', color: 'white', fontWeight: 700, cursor: 'pointer' }}>Submit to Admin</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Leave Table / List */}
        <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '1px solid #edf2f7' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #edf2f7' }}>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                  Applicant Details
                </th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Leave Period</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id} style={{ borderBottom: '1px solid #edf2f7' }}>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '36px', height: '36px', background: 'rgba(15,52,96,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary)' }}>
                        {leave.userName[0]}
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, color: '#1a365d' }}>{leave.userName}</p>
                        <p style={{ fontSize: '0.75rem', color: '#718096' }}>{leave.department} • {leave.userRole}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{leave.type}</p>
                    <p style={{ fontSize: '0.8rem', color: '#718096' }}>{leave.fromDate} to {leave.toDate} ({leave.days} days)</p>
                  </td>
                  <td style={{ padding: '20px 24px' }}>{getStatusBadge(leave.status)}</td>
                  <td style={{ padding: '20px 24px' }}>
                    {user.role === 'admin' && leave.status === 'pending' ? (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => handleStatus(leave.id, 'approved')} style={{ padding: '8px', borderRadius: '8px', background: '#ecfdf5', color: '#059669', border: 'none', cursor: 'pointer' }}><CheckCircle2 size={18} /></button>
                        <button onClick={() => handleStatus(leave.id, 'rejected')} style={{ padding: '8px', borderRadius: '8px', background: '#fef2f2', color: '#dc2626', border: 'none', cursor: 'pointer' }}><XCircle size={18} /></button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                         <FileText size={18} color="#94a3b8" />
                         <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{leave.status !== 'pending' ? `Processed` : 'In Review'}</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {leaves.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
                    <FileClock size={40} style={{ opacity: 0.1, marginBottom: '12px' }} />
                    <p>No leave requests found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default LeaveManagement;
