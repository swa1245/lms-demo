import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { FileSpreadsheet, Calendar, Clock, MapPin, User, Info, Download, AlertTriangle } from 'lucide-react';

const ExamsPage = () => {
  const { user } = useAuth();
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const allExams = getItem(KEYS.EXAMS);
    if (user.role === 'student' || user.role === 'faculty') {
      setExams(allExams.filter(e => e.department === user.department));
    } else {
      setExams(allExams);
    }
  }, [user]);

  const handleDownload = () => {
    const btn = document.getElementById('dl-hall-ticket');
    btn.innerText = 'Generating...';
    btn.style.opacity = '0.7';
    setTimeout(() => {
      btn.innerText = 'Downloaded! ✅';
      btn.style.background = 'var(--success)';
      alert("Hall Ticket has been downloaded to your system as PDF.");
    }, 1500);
  };

  return (
    <Layout title="Exam Center" subtitle="Schedule • Seat Mapping • Hall Tickets">
      <div className="page-container">
        
        {/* Hall Ticket Section */}
        <div className="card animate-fade-in glass-card" style={{ 
          background: 'var(--primary-gradient)', 
          color: 'white',
          padding: '32px', 
          marginBottom: '32px', 
          border: 'none', 
          display: 'flex', 
          gap: '24px', 
          alignItems: 'center' 
        }}>
          <div style={{ padding: '16px', borderRadius: '20px', background: 'rgba(255,255,255,0.2)' }}>
            <FileSpreadsheet size={40} />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}>Mid-Semester Hall Tickets</h4>
            <p style={{ fontSize: '0.95rem', opacity: 0.9, fontWeight: 500 }}>Global Exam Session: March 2026. Required for entry into the Examination Hall.</p>
          </div>
          <button 
            id="dl-hall-ticket"
            onClick={handleDownload} 
            style={{ 
              padding: '14px 28px', 
              borderRadius: '12px', 
              background: 'white', 
              color: 'var(--primary)', 
              border: 'none', 
              fontWeight: 800, 
              cursor: 'pointer',
              fontSize: '1rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}
          >
            Download Ticket
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
          {exams.map((exam) => (
            <div key={exam.id} style={{ background: 'white', borderRadius: '24px', padding: '24px', border: '1px solid #edf2f7', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <span style={{ 
                  padding: '5px 12px', 
                  borderRadius: '20px', 
                  background: exam.type === 'practical' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(15, 52, 96, 0.1)', 
                  color: exam.type === 'practical' ? '#10b981' : 'var(--primary)', 
                  fontSize: '0.7rem', 
                  fontWeight: 800,
                  textTransform: 'uppercase'
                }}>
                  {exam.type}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>{exam.subjectCode}</span>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1a365d', marginBottom: '20px', height: '3rem', overflow: 'hidden' }}>{exam.subjectName}</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Calendar size={18} color="#94a3b8" />
                  <div>
                    <p style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>DATE</p>
                    <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>{exam.date}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={18} color="#94a3b8" />
                  <div>
                    <p style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>TIME</p>
                    <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>{exam.time}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={18} color="#94a3b8" />
                  <div>
                    <p style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>VENUE</p>
                    <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>{exam.hall}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <User size={18} color="#94a3b8" />
                  <div>
                    <p style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>INVIGILATOR</p>
                    <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#475569' }}>{exam.invigilator}</p>
                  </div>
                </div>
              </div>

              <div style={{ padding: '15px', background: '#f8fafc', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>SEAT ASSIGNMENT</p>
                  <p style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--primary)' }}>{exam.seats}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>MAX MARKS</p>
                  <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1a365d' }}>{exam.maxMarks}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guidelines */}
        <div style={{ marginTop: '32px', background: 'white', borderRadius: '24px', padding: '32px', border: '1px solid #edf2f7' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Info size={24} color="var(--primary)" /> Examination Guidelines
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            <ul style={{ paddingLeft: '20px', color: '#4a5568', fontSize: '0.9rem', lineHeight: '2' }}>
              <li>Arrive at the examination hall 30 minutes before the start time.</li>
              <li>Carry your physical Hall Ticket and College ID Card.</li>
              <li>Calculators are allowed only for Mathematics and Applied Science.</li>
            </ul>
            <ul style={{ paddingLeft: '20px', color: '#4a5568', fontSize: '0.9rem', lineHeight: '2' }}>
              <li>Mobile phones and smartwatches are strictly prohibited.</li>
              <li>Blue or black ink only for all written answers.</li>
              <li>Candidates arriving after 30 minutes will not be admitted.</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ExamsPage;
