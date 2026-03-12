import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { CreditCard, Search, Filter, Download, DollarSign, CheckCircle, AlertCircle, Clock, User } from 'lucide-react';

const FeeManagement = () => {
  const [fees, setFees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setFees(getItem(KEYS.FEES));
  }, []);

  const filteredFees = fees.filter(f => 
    f.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = [
    { label: 'Total Expected', value: '₹4.8M', icon: <DollarSign />, color: '#0f3460' },
    { label: 'Total Collected', value: '₹3.2M', icon: <CheckCircle />, color: '#10b981' },
    { label: 'Outstanding', value: '₹1.6M', icon: <AlertCircle />, color: '#e94560' },
  ];

  const getStatusBadge = (status) => {
    const styles = {
      paid: { bg: '#ecfdf5', color: '#059669' },
      partial: { bg: '#fffbeb', color: '#d97706' },
      unpaid: { bg: '#fef2f2', color: '#dc2626' }
    };
    const s = styles[status] || styles.unpaid;
    return (
      <span style={{ padding: '4px 10px', borderRadius: '20px', background: s.bg, color: s.color, fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>
        {status}
      </span>
    );
  };

  return (
    <Layout title="Fee Management" subtitle="Track student payments, dues, and generate receipts">
      <div style={{ padding: '24px' }}>
        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ background: 'white', padding: '24px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ width: '55px', height: '55px', borderRadius: '15px', background: `${stat.color}10`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>{stat.label}</p>
                <p style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1a365d' }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ position: 'relative', minWidth: '400px' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={18} />
            <input
              type="text"
              placeholder="Search by student name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '12px 12px 12px 42px', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '12px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', fontWeight: 600, color: '#64748b', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Filter size={18} /> Filter By Year
            </button>
            <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '12px 20px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Download size={18} /> Export Report
            </button>
          </div>
        </div>

        {/* Fees Table */}
        <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', border: '1px solid #edf2f7' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1px solid #edf2f7' }}>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Student Detail</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Total Fee</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Paid</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Dues</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Status</th>
                <th style={{ padding: '16px 24px', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredFees.map((fee) => (
                <tr key={fee.id} style={{ borderBottom: '1px solid #edf2f7' }}>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', background: 'rgba(15, 52, 96, 0.05)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={20} color="var(--primary)" />
                      </div>
                      <div>
                        <p style={{ fontWeight: 700, color: '#1a365d', marginBottom: '2px' }}>{fee.studentName}</p>
                        <p style={{ fontSize: '0.75rem', color: '#718096' }}>{fee.rollNo} • {fee.department}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px', fontWeight: 700, color: '#1a365d' }}>₹{fee.totalFee.toLocaleString()}</td>
                  <td style={{ padding: '20px 24px', fontWeight: 700, color: '#10b981' }}>₹{fee.paidAmount.toLocaleString()}</td>
                  <td style={{ padding: '20px 24px', fontWeight: 700, color: '#e94560' }}>₹{fee.dueAmount.toLocaleString()}</td>
                  <td style={{ padding: '20px 24px' }}>{getStatusBadge(fee.status)}</td>
                  <td style={{ padding: '20px 24px' }}>
                    <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', color: '#1a365d', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}>
                      View Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default FeeManagement;
