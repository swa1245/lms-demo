import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { FileCheck, FileX, Clock, User, MessageCircle, AlertCircle, Briefcase, Users } from 'lucide-react';

const FacultyManagement = () => {
  const { addToast } = useToast();
  const [leaves, setLeaves] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [activeTab, setActiveTab ] = useState('Leaves');

  useEffect(() => {
    // Initial dummy leaves if empty
    const savedLeaves = getItem(KEYS.LEAVE);
    if (savedLeaves.length === 0) {
      const initialLeaves = [
        { id: 'lv1', facultyId: 'faculty1', facultyName: 'Prof. Rajesh Sharma', reason: 'Medical Checkup', startDate: '2026-03-12', endDate: '2026-03-12', status: 'pending', appliedOn: '2026-03-10' },
        { id: 'lv2', facultyId: 'faculty2', facultyName: 'Dr. Amit Verma', reason: 'Academic Conference', startDate: '2026-03-15', endDate: '2026-03-17', status: 'approved', appliedOn: '2026-03-08' }
      ];
      setItem(KEYS.LEAVE, initialLeaves);
      setLeaves(initialLeaves);
    } else {
      setLeaves(savedLeaves);
    }
    
    setFaculty(getItem(KEYS.USERS).filter(u => u.role === 'faculty'));
  }, []);

  const handleLeaveAction = (id, action) => {
    const updated = leaves.map(l => l.id === id ? { ...l, status: action } : l);
    setItem(KEYS.LEAVE, updated);
    setLeaves(updated);
    addToast(`Leave request ${action} successfully.`, action === 'approved' ? 'success' : 'info');
  };

  return (
    <Layout title="Faculty & HR Management" subtitle="Approve leaves, track performance, and manage proxy teachers">
      <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          {['Leaves', 'Performance', 'Directory'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                background: activeTab === tab ? 'white' : 'transparent',
                color: activeTab === tab ? 'var(--primary)' : '#64748b',
                boxShadow: activeTab === tab ? '0 4px 15px rgba(0,0,0,0.05)' : 'none',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Leaves' && (
          <div className="card animate-fade-in">
            <div style={{ padding: '24px', borderBottom: '1px solid #f1f5f9' }}>
               <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>Leave Applications</h3>
            </div>
            <div style={{ padding: '0' }}>
               {leaves.map((leave, idx) => (
                 <div key={leave.id} style={{ padding: '24px', borderBottom: idx !== leaves.length-1 ? '1px solid #f8fafc' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div style={{ display: 'flex', gap: '20px' }}>
                     <div style={{ width: '50px', height: '50px', background: '#f8fafc', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #e2e8f0' }}>
                       <User size={24} color="#64748b" />
                     </div>
                     <div>
                       <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b' }}>{leave.facultyName}</h4>
                       <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '8px' }}>Reason: {leave.reason}</p>
                       <div style={{ display: 'flex', gap: '15px' }}>
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {leave.startDate} to {leave.endDate}</span>
                          <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', background: leave.status === 'pending' ? '#fef3c7' : leave.status === 'approved' ? '#dcfce7' : '#fee2e2', color: leave.status === 'pending' ? '#92400e' : leave.status === 'approved' ? '#166534' : '#991b1b', fontWeight: 700, textTransform: 'capitalize' }}>
                            {leave.status}
                          </span>
                       </div>
                     </div>
                   </div>
                   
                   {leave.status === 'pending' && (
                     <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => handleLeaveAction(leave.id, 'rejected')} style={{ padding: '8px 16px', borderRadius: '10px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fee2e2', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                           <FileX size={16} /> Reject
                        </button>
                        <button onClick={() => handleLeaveAction(leave.id, 'approved')} style={{ padding: '8px 16px', borderRadius: '10px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                           <FileCheck size={16} /> Approve & Assign Proxy
                        </button>
                     </div>
                   )}
                 </div>
               ))}
            </div>
          </div>
        )}

        {activeTab === 'Performance' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
             {faculty.map(f => (
               <div key={f.id} className="card animate-fade-in" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                     <div>
                       <h4 style={{ fontWeight: 800, fontSize: '1rem' }}>{f.name}</h4>
                       <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{f.department}</p>
                     </div>
                     <span style={{ padding: '4px 10px', borderRadius: '20px', background: '#ecfdf5', color: '#059669', fontSize: '0.7rem', fontWeight: 800 }}>ACTIVE</span>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                     <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: '6px' }}>
                           <span color="#64748b">Syllabus Completion</span>
                           <span color="var(--primary)">85%</span>
                        </div>
                        <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                           <div style={{ width: '85%', height: '100%', background: 'var(--primary)' }} />
                        </div>
                     </div>
                     <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: '6px' }}>
                           <span color="#64748b">Attendance Regularity</span>
                           <span color="#10b981">92%</span>
                        </div>
                        <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                           <div style={{ width: '92%', height: '100%', background: '#10b981' }} />
                        </div>
                     </div>
                  </div>
                  
                  <div style={{ marginTop: '24px', display: 'flex', gap: '8px' }}>
                     <button style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>View Detailed Report</button>
                     <button style={{ padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: 'var(--primary)', cursor: 'pointer' }}><MessageCircle size={16} /></button>
                  </div>
               </div>
             ))}
          </div>
        )}

        {activeTab === 'Directory' && (
           <div className="card animate-fade-in" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>Faculty Directory</h3>
                <div style={{ display: 'flex', gap: '10px' }}>
                   <div style={{ padding: '8px 16px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                      <Users size={16} color="#64748b" /> Total: {faculty.length}
                   </div>
                </div>
              </div>
              
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                 <thead>
                    <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                       <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Faculty Member</th>
                       <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Department</th>
                       <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Courses</th>
                       <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Experience</th>
                    </tr>
                 </thead>
                 <tbody>
                    {faculty.map(f => (
                       <tr key={f.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                          <td style={{ padding: '16px', fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>{f.name}</td>
                          <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>{f.department}</td>
                          <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>3 Courses</td>
                          <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>8+ Years</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        )}
      </div>
    </Layout>
  );
};

export default FacultyManagement;
