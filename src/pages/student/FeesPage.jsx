import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import { useToast } from '../../components/common/Toast';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { CreditCard, Download, ExternalLink, ShieldCheck, Clock, Receipt, AlertCircle, Printer, Check, Smartphone, Landmark } from 'lucide-react';

const FeesPage = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [feeRecord, setFeeRecord] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('upi');

  useEffect(() => {
    if (!user?.id) return;
    const allFees = getItem(KEYS.FEES);
    setFeeRecord(allFees.find(f => f.studentId === user.id));
  }, [user]);

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      const allFees = getItem(KEYS.FEES);
      const updatedRecord = {
        ...feeRecord,
        paidAmount: feeRecord.paidAmount + feeRecord.dueAmount,
        dueAmount: 0,
        status: 'paid',
        paidDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        receiptNo: `REC${Math.floor(Math.random() * 100000)}`
      };
      
      const updatedFees = allFees.map(f => f.studentId === user.id ? updatedRecord : f);
      setItem(KEYS.FEES, updatedFees);
      setFeeRecord(updatedRecord);
      setProcessing(false);
      setShowPayModal(false);
      addToast('Payment successful! Your receipt has been generated.', 'success');
    }, 2000);
  };

  if (!feeRecord) return <Layout title="My Fees"><div style={{ padding: '24px' }}>No fee records found.</div></Layout>;

  return (
    <Layout title="Fee Payment" subtitle="Manage your college fees and download payment receipts">
      <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          {/* Summary Card */}
          <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', borderRadius: '24px', padding: '32px', color: 'white', position: 'relative', overflow: 'hidden', boxShadow: '0 10px 30px rgba(15,52,96,0.2)' }}>
            <div style={{ position: 'absolute', right: '-20px', bottom: '-20px', opacity: 0.1 }}><CreditCard size={150} /></div>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '8px', fontWeight: 600 }}>Total Outstanding Balance</p>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px' }}>₹{(feeRecord.dueAmount ?? 0).toLocaleString()}</h2>
            <div style={{ display: 'flex', gap: '15px' }}>
              {(feeRecord.dueAmount ?? 0) > 0 ? (
                <button onClick={() => setShowPayModal(true)} style={{ padding: '12px 24px', borderRadius: '12px', background: 'var(--gold)', color: 'var(--primary)', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Pay Now <ExternalLink size={18} />
                </button>
              ) : (
                <div style={{ padding: '12px 24px', borderRadius: '12px', background: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,255,255,0.3)' }}>
                  <Check size={18} /> Fully Paid
                </div>
              )}
              <button onClick={() => addToast('Downloading fee structure...', 'info')} style={{ padding: '12px 24px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', fontWeight: 600, cursor: 'pointer' }}>
                View Plans
              </button>
            </div>
          </div>

          {/* Details Card */}
          <div style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #edf2f7', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d', marginBottom: '8px' }}>Fee Breakdown</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Tuition Fee', value: feeRecord.tuitionFee ?? 0 },
                { label: 'Examination Fee', value: feeRecord.examFee ?? 0 },
                { label: 'Library Fee', value: feeRecord.libraryFee ?? 0 },
                { label: 'Lab Fee', value: feeRecord.labFee ?? 0 },
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid #f8fafc' }}>
                  <span style={{ color: '#64748b', fontWeight: 500 }}>{item.label}</span>
                  <span style={{ color: '#1a365d', fontWeight: 700 }}>₹{item.value.toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px' }}>
                <span style={{ color: '#1a365d', fontWeight: 800 }}>Total Bill ({feeRecord.semester || 'Current'})</span>
                <span style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.1rem' }}>₹{(feeRecord.totalFee ?? 0).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div style={{ background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #edf2f7' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Receipt size={24} /> Payment History
            </h3>
            <button onClick={() => addToast('Exporting transaction history...', 'info')} style={{ padding: '8px 16px', borderRadius: '10px', background: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0', fontSize: '0.85rem', fontWeight: 600, display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Download size={16} /> Download CSV
            </button>
          </div>

          <div style={{ borderRadius: '15px', overflow: 'hidden', border: '1px solid #edf2f7' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Receipt No</th>
                  <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Date</th>
                  <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Description</th>
                  <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Amount</th>
                  <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Status</th>
                  <th style={{ padding: '16px', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {(feeRecord.paidAmount ?? 0) > 0 && (
                  <tr>
                    <td style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 700, color: '#1a365d' }}>{feeRecord.receiptNo || 'N/A'}</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>{feeRecord.paidDate || '--'}</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>Academic Fees - {feeRecord.semester || 'Current'}</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 700, color: '#10b981' }}>₹{(feeRecord.paidAmount ?? 0).toLocaleString()}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ padding: '4px 8px', borderRadius: '6px', background: '#ecfdf5', color: '#059669', fontSize: '0.7rem', fontWeight: 800 }}>SUCCESS</span>
                    </td>
                    <td style={{ padding: '16px' }}>
                      <button onClick={() => addToast(`Printing ${feeRecord.receiptNo || 'Receipt'}...`, 'success')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Printer size={14} /> Print Receipt
                      </button>
                    </td>
                  </tr>
                )}
                {(feeRecord.dueAmount ?? 0) > 0 && (
                  <tr>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#94a3b8' }}>PENDING</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#94a3b8' }}>--</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', color: '#64748b' }}>Remaining Balance - {feeRecord.semester || 'Current'}</td>
                    <td style={{ padding: '16px', fontSize: '0.85rem', fontWeight: 700, color: '#e94560' }}>₹{(feeRecord.dueAmount ?? 0).toLocaleString()}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{ padding: '4px 8px', borderRadius: '6px', background: '#fffbeb', color: '#d97706', fontSize: '0.7rem', fontWeight: 800 }}>PENDING</span>
                    </td>
                    <td style={{ padding: '16px' }}>--</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security / Info */}
        <div style={{ marginTop: '24px', display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1, padding: '20px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '15px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <ShieldCheck size={24} color="#10b981" />
            <p style={{ fontSize: '0.85rem', color: '#065f46', fontWeight: 500 }}>Your transactions are secured with 256-bit encryption. Always verify the registrar's name on receipts.</p>
          </div>
          <div style={{ flex: 1, padding: '20px', background: 'rgba(245, 166, 35, 0.05)', borderRadius: '15px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <AlertCircle size={24} color="var(--gold-dark)" />
            <p style={{ fontSize: '0.85rem', color: '#92400e', fontWeight: 500 }}>Late fee of ₹500 will be applicable after 31st March 2026. Please settle dues early.</p>
          </div>
        </div>

        {/* Payment Modal */}
        <Modal
          isOpen={showPayModal}
          onClose={() => !processing && setShowPayModal(false)}
          title="Secure Fee Payment"
          size="medium"
          footer={
            <>
              <button className="btn btn-outline" disabled={processing} onClick={() => setShowPayModal(false)}>Cancel</button>
              <button className="btn btn-primary" disabled={processing} onClick={handlePayment}>
                {processing ? 'Processing...' : `Securely Pay ₹${(feeRecord.dueAmount ?? 0).toLocaleString()}`}
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
             <div style={{ padding: '16px', background: 'var(--bg)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '4px', textAlign: 'center' }}>Total Amount to Pay</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)', textAlign: 'center' }}>₹{(feeRecord.dueAmount ?? 0).toLocaleString()}</p>
             </div>

             <label style={{ fontSize: '0.9rem', fontWeight: 700 }}>Choose Payment Method</label>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { id: 'upi', label: 'UPI (Paytm, GPay)', icon: <Smartphone size={18} /> },
                  { id: 'card', label: 'Credit/Debit Card', icon: <CreditCard size={18} /> },
                  { id: 'net', label: 'Net Banking', icon: <Landmark size={18} /> },
                ].map(m => (
                  <button 
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px', 
                      padding: '16px', 
                      borderRadius: '12px', 
                      border: `2px solid ${paymentMethod === m.id ? 'var(--primary)' : 'var(--border)'}`,
                      background: paymentMethod === m.id ? 'rgba(15, 52, 96, 0.05)' : 'white',
                      transition: 'all 0.2s',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ color: paymentMethod === m.id ? 'var(--primary)' : '#64748b' }}>{m.icon}</div>
                    <span style={{ fontWeight: 600, color: '#1a365d' }}>{m.label}</span>
                  </button>
                ))}
             </div>
             
             <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '0.75rem' }}>
                <ShieldCheck size={14} color="#10b981" /> 256-bit Secure Transaction
             </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default FeesPage;
