import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/common/Layout';
import Avatar from '../../components/common/Avatar';
import { User, Mail, Phone, MapPin, Calendar, BookOpen, Award, Shield } from 'lucide-react';

const ProfilePage = () => {
  const { user } = useAuth();
  
  const InfoItem = ({ icon: Icon, label, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '16px', background: 'white', borderRadius: '12px', border: '1px solid #edf2f7' }}>
      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(15, 52, 96, 0.05)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={20} />
      </div>
      <div>
        <p style={{ fontSize: '0.75rem', color: '#718096', fontWeight: 600, textTransform: 'uppercase', marginBottom: '2px' }}>{label}</p>
        <p style={{ fontSize: '0.95rem', color: '#2d3748', fontWeight: 600 }}>{value || 'Not Specified'}</p>
      </div>
    </div>
  );

  return (
    <Layout title="My Profile" subtitle="Manage your personal information and account settings">
      <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
        {/* Profile Header */}
        <div className="card animate-fade-in" style={{ 
          background: 'white', 
          borderRadius: '24px', 
          padding: '40px', 
          marginBottom: '24px', 
          border: '1px solid var(--border)', 
          position: 'relative', 
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.02)'
        }}>
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            height: '120px', 
            background: 'var(--primary-gradient)', 
            opacity: 0.85,
            zIndex: 0
          }} />
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px', position: 'relative', zIndex: 1, marginTop: '20px' }}>
            <div style={{ border: '4px solid white', borderRadius: '50%', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
              <Avatar name={user?.name} size={110} />
            </div>
            <div style={{ marginTop: '30px' }}>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1a1a1a', marginBottom: '8px' }}>{user?.name}</h1>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span className="badge badge-gold" style={{ padding: '6px 16px', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
                  <Shield size={14} style={{ marginRight: '6px' }} />
                  {user?.role.toUpperCase()}
                </span>
                <span style={{ color: '#64748b', fontSize: '0.95rem', fontWeight: 500 }}>• {user?.department || 'Administration'}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {/* Personal Information */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2d3748', marginBottom: '-5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <User size={20} /> Personal Information
            </h3>
            <InfoItem icon={Mail} label="Email Address" value={user?.email} />
            <InfoItem icon={Phone} label="Phone Number" value={user?.phone} />
            <InfoItem icon={MapPin} label="Residential Address" value={user?.address} />
            <InfoItem icon={Calendar} label="Date of Birth / Join Date" value={user?.dob || user?.joinDate} />
          </div>

          {/* Academic / Professional Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2d3748', marginBottom: '-5px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BookOpen size={20} /> Professional Details
            </h3>
            {user?.role === 'student' ? (
              <>
                <InfoItem icon={Award} label="Roll Number" value={user?.rollNo} />
                <InfoItem icon={Calendar} label="Academic Year" value={user?.year} />
                <InfoItem icon={BookOpen} label="Course" value={user?.department} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <InfoItem icon={Award} label="CGPA" value={user?.cgpa} />
                  <InfoItem icon={Calendar} label="Attendance" value={`${user?.attendance}%`} />
                </div>
              </>
            ) : (
              <>
                <InfoItem icon={Award} label="Designation" value={user?.designation} />
                <InfoItem icon={BookOpen} label="Qualification" value={user?.qualification} />
                <InfoItem icon={Calendar} label="Total Experience" value={user?.experience} />
                <InfoItem icon={Shield} label="Employee ID" value={user?.id} />
              </>
            )}
          </div>
        </div>

        {/* Action Section */}
        <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
          <button 
            onClick={() => {
              if(window.confirm("This will reset all your demo data to defaults. Are you sure?")) {
                Object.keys(localStorage).forEach(key => {
                  if(key.startsWith('lms_')) localStorage.removeItem(key);
                });
                window.location.reload();
              }
            }}
            style={{ 
              padding: '12px 24px', 
              borderRadius: '10px', 
              background: '#f1f5f9', 
              color: '#475569', 
              border: '1px solid #e2e8f0', 
              fontWeight: 600, 
              cursor: 'pointer'
            }}
          >
            Reset Demo Data
          </button>
          <button onClick={() => window.alert("This feature is coming soon!")} style={{ 
            padding: '12px 24px', 
            borderRadius: '10px', 
            background: 'var(--primary)', 
            color: 'white', 
            border: 'none', 
            fontWeight: 600, 
            cursor: 'not-allowed',
            opacity: 0.7 
          }}>
            Edit Profile (Coming Soon)
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default ProfilePage;
