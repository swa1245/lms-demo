import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { Printer, MapPin, Users, BookOpen, CheckCircle, Clock, Calendar, ShieldAlert, Plus, Download } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

const InfrastructureExams = () => {
  const { addToast } = useToast();
  const [activeTab, setActiveTab ] = useState('Exams');
  const [infra, setInfra] = useState([]);
  const [exams, setExams] = useState([]);

  useEffect(() => {
    setInfra(getItem(KEYS.INFRA));
    setExams(getItem(KEYS.EXAMS));
  }, []);

  const handlePublishExams = () => {
    addToast('Exam schedules published and Hall Tickets generated for all students!', 'success');
  };

  const handleBooking = (id) => {
    const updated = infra.map(item => {
      if (item.id === id) {
        const isCurrentlyAvailable = item.status === 'available';
        return {
          ...item,
          status: isCurrentlyAvailable ? 'booked' : 'available',
          bookedBy: isCurrentlyAvailable ? 'Admin (System)' : null
        };
      }
      return item;
    });
    setItem(KEYS.INFRA, updated);
    setInfra(updated);
    addToast(`Resource ${id} is now ${updated.find(i => i.id === id).status}.`, 'info');
  };

  return (
    <Layout title="Inventory & Exams" subtitle="Hall ticket generation, classroom booking, and infrastructure management">
      <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', background: 'white', padding: '10px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: 'fit-content' }}>
          {['Exams', 'Infrastructure', 'Planning'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 24px',
                borderRadius: '10px',
                border: 'none',
                background: activeTab === tab ? 'var(--primary)' : 'transparent',
                color: activeTab === tab ? 'white' : '#64748b',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Exams' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
             <div className="card" style={{ padding: '32px', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div>
                     <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>Active Exam Cycle: March 2026</h3>
                     <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Generate hall tickets and allocate seating arrangements for 1,200+ students.</p>
                   </div>
                   <button 
                     onClick={handlePublishExams}
                     style={{ padding: '14px 28px', borderRadius: '14px', background: 'white', color: '#0f172a', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
                   >
                     <Printer size={20} /> Publish & Print All Hall Tickets
                   </button>
                </div>
             </div>

             <div className="card" style={{ padding: '24px' }}>
                <h4 style={{ fontWeight: 800, color: '#1a365d', marginBottom: '20px' }}>Schedule Overview</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                   {exams.map(exam => (
                     <div key={exam.id} style={{ padding: '20px', borderRadius: '16px', border: '1px solid #f1f5f9', background: '#f8fafc' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                           <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#6366f1', textTransform: 'uppercase', background: 'rgba(99, 102, 241, 0.1)', padding: '4px 10px', borderRadius: '12px' }}>{exam.subjectCode}</span>
                           <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#10b981' }}>CONFIRMED</span>
                        </div>
                        <h5 style={{ fontSize: '1rem', fontWeight: 800, color: '#1e293b', marginBottom: '10px' }}>{exam.subjectName}</h5>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: '#64748b' }}>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={14} /> {exam.date} • {exam.time}</span>
                           <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={14} /> Room: {exam.hall}</span>
                        </div>
                        <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px dashed #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                           <button style={{ color: 'var(--primary)', background: 'none', border: 'none', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><Download size={14} /> Seat Map</button>
                           <button style={{ color: '#64748b', background: 'none', border: 'none', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Edit</button>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === 'Infrastructure' && (
          <div className="card">
             <div style={{ padding: '24px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>Campus Resource Booking</h3>
                <button style={{ padding: '8px 16px', borderRadius: '10px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                   <Plus size={18} /> New Resource
                </button>
             </div>
             <div>
                {infra.map(item => (
                  <div key={item.id} style={{ padding: '24px', borderBottom: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                     <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           {item.type === 'Hall' ? <Users size={28} color="#64748b" /> : <BookOpen size={28} color="#64748b" />}
                        </div>
                        <div>
                           <h4 style={{ fontWeight: 800, color: '#1e293b' }}>{item.name}</h4>
                           <div style={{ display: 'flex', gap: '15px', marginTop: '4px' }}>
                              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Type: {item.type}</span>
                              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Capacity: {item.capacity}</span>
                              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: item.status === 'available' ? '#10b981' : '#f59e0b' }}>
                                {item.status === 'available' ? '● Available' : `● Booked by ${item.bookedBy || 'Unknown'}`}
                              </span>
                           </div>
                        </div>
                     </div>
                     <button 
                       onClick={() => handleBooking(item.id)}
                       style={{ 
                         padding: '10px 20px', 
                         borderRadius: '12px', 
                         background: item.status === 'available' ? 'white' : '#fef3c7', 
                         color: item.status === 'available' ? 'var(--primary)' : '#92400e', 
                         border: item.status === 'available' ? '1px solid var(--primary)' : '1px solid #fde68a',
                         fontWeight: 700,
                         cursor: 'pointer'
                       }}
                     >
                       {item.status === 'available' ? 'Book Room' : 'Release Room'}
                     </button>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'Planning' && (
           <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
             <ShieldAlert size={48} color="#94a3b8" style={{ marginBottom: '20px' }} />
             <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>Campus Layout Visualization</h3>
             <p style={{ color: '#64748b', fontSize: '0.9rem', maxWidth: '400px', margin: '16px auto' }}>
               Interactive 3D maps and floor planning tools are under development for the next maintenance cycle.
             </p>
             <button disabled style={{ padding: '12px 24px', borderRadius: '12px', background: '#f1f5f9', color: '#94a3b8', border: 'none', fontWeight: 700, cursor: 'not-allowed' }}>
               Launching Q3 2026
             </button>
           </div>
        )}
      </div>
    </Layout>
  );
};

export default InfrastructureExams;
