import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { DollarSign, TrendingUp, Users, AlertCircle, Bell, Search, CheckCircle, FileText, PieChart } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

const RevenueIntelligence = () => {
  const { addToast } = useToast();
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab ] = useState('Analytics');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setFees(getItem(KEYS.FEES));
    setStudents(getItem(KEYS.USERS).filter(u => u.role === 'student'));
  }, []);

  const defaulters = fees.filter(f => f.dueAmount > 0);
  const totalDue = defaulters.reduce((acc, f) => acc + f.dueAmount, 0);
  const totalCollected = fees.reduce((acc, f) => acc + f.paidAmount, 0);

  const handleSendReminder = (studentName) => {
    addToast(`Payment reminder sent to ${studentName}!`, 'success');
  };

  const filteredDefaulters = defaulters.filter(d => {
    const student = students.find(s => s.id === d.studentId);
    return student?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           student?.rollNo?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <Layout title="Financial Intelligence" subtitle="Track revenue, manage defaulters, and verify scholarship receipts">
      <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '32px' }}>
           {[
             { label: 'Total Revenue Collected', value: `₹${totalCollected.toLocaleString('en-IN')}`, icon: <DollarSign />, color: '#10b981' },
             { label: 'Pending Receivables', value: `₹${totalDue.toLocaleString('en-IN')}`, icon: <AlertCircle />, color: '#ef4444' },
             { label: 'Active Defaulters', value: defaulters.length, icon: <Users />, color: '#f59e0b' },
             { label: 'Collection Rate', value: '84.2%', icon: <TrendingUp />, color: 'var(--primary)' }
           ].map((stat, i) => (
             <div key={i} className="card" style={{ padding: '24px', borderLeft: `6px solid ${stat.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div>
                     <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>{stat.label}</p>
                     <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b' }}>{stat.value}</h3>
                   </div>
                   <div style={{ padding: '12px', borderRadius: '12px', background: `${stat.color}15`, color: stat.color }}>
                     {stat.icon}
                   </div>
                </div>
             </div>
           ))}
        </div>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          {['Analytics', 'Defaulters List', 'Receipt Verification'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                border: 'none',
                background: activeTab === tab ? 'var(--primary)' : 'white',
                color: activeTab === tab ? 'white' : '#64748b',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Analytics' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
             <div className="card" style={{ padding: '32px' }}>
                <h4 style={{ fontWeight: 800, marginBottom: '24px' }}>Revenue Trends (Simulated)</h4>
                <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '20px', paddingBottom: '20px', borderBottom: '1px solid #f1f5f9' }}>
                   {[
                     { m: 'Jan', v: 45 }, { m: 'Feb', v: 70 }, { m: 'Mar', v: 90 }, { m: 'Apr', v: 40 }, { m: 'May', v: 30 }, { m: 'Jun', v: 85 }
                   ].map((bar, i) => (
                     <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '100%', height: `${bar.v}%`, background: 'var(--primary)', borderRadius: '8px 8px 0 0', opacity: 0.8 }} />
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700 }}>{bar.m}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="card" style={{ padding: '32px' }}>
                <h4 style={{ fontWeight: 800, marginBottom: '24px' }}>Payment Mode Split</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[
                     { mode: 'Online UPI', percent: 65, color: 'var(--primary)' },
                     { mode: 'Bank Transfer', percent: 20, color: '#10b981' },
                     { mode: 'Scholarship Adjust', percent: 10, color: '#f59e0b' },
                     { mode: 'Cash/Check', percent: 5, color: '#94a3b8' }
                   ].map((item, i) => (
                     <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                           <span>{item.mode}</span>
                           <span>{item.percent}%</span>
                        </div>
                        <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                           <div style={{ width: `${item.percent}%`, height: '100%', background: item.color }} />
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === 'Defaulters List' && (
          <div className="card animate-fade-in">
             <div style={{ padding: '24px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontWeight: 800 }}>Fee Defaulters</h4>
                <div style={{ position: 'relative', width: '300px' }}>
                   <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                   <input 
                     type="text" 
                     placeholder="Search by name or roll no..." 
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     style={{ width: '100%', padding: '10px 10px 10px 42px', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '0.85rem' }}
                   />
                </div>
             </div>
             
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                   <tr style={{ background: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                      <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Student</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Roll No</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Paid</th>
                      <th style={{ padding: '16px', textAlign: 'left', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Balance Due</th>
                      <th style={{ padding: '16px', textAlign: 'center', fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Action</th>
                   </tr>
                </thead>
                <tbody>
                   {filteredDefaulters.map((fee, idx) => {
                     const stu = students.find(s => s.id === fee.studentId);
                     return (
                       <tr key={idx} style={{ borderBottom: '1px solid #f8fafc' }}>
                          <td style={{ padding: '16px', fontSize: '0.9rem', fontWeight: 700 }}>{stu?.name || 'Unknown Student'}</td>
                          <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>{stu?.rollNo}</td>
                          <td style={{ padding: '16px', fontSize: '0.85rem', color: '#10b981', fontWeight: 700 }}>₹{fee.paidAmount.toLocaleString('en-IN')}</td>
                          <td style={{ padding: '16px', fontSize: '0.85rem', color: '#ef4444', fontWeight: 800 }}>₹{fee.dueAmount.toLocaleString('en-IN')}</td>
                          <td style={{ padding: '16px', textAlign: 'center' }}>
                             <button 
                               onClick={() => handleSendReminder(stu?.name)}
                               style={{ padding: '8px 16px', borderRadius: '10px', background: '#fffbeb', color: '#d97706', border: '1px solid #fef3c7', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}
                             >
                               <Bell size={16} /> Send Reminder
                             </button>
                          </td>
                       </tr>
                     );
                   })}
                </tbody>
             </table>
          </div>
        )}

        {activeTab === 'Receipt Verification' && (
           <div className="card animate-fade-in" style={{ padding: '40px', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto' }}>
                 <CheckCircle size={40} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>All Receipts Verified</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', maxWidth: '400px', margin: '16px auto' }}>
                There are currently no pending scholarship or offline fee receipts awaiting manual verification.
              </p>
              <button disabled style={{ padding: '12px 24px', borderRadius: '12px', background: '#f1f5f9', color: '#94a3b8', border: 'none', fontWeight: 700, cursor: 'not-allowed' }}>
                Refresh Queue
              </button>
           </div>
        )}
      </div>
    </Layout>
  );
};

export default RevenueIntelligence;
