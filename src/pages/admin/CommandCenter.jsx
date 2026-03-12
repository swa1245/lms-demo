import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { Settings, Shield, Globe, Award, Database, Plus, Trash2, Save, RefreshCw, Layers } from 'lucide-react';
import { useToast } from '../../components/common/Toast';

const CommandCenter = () => {
  const { addToast } = useToast();
  const [settings, setSettings] = useState(null);
  const [activeTab, setActiveTab] = useState('General');

  useEffect(() => {
    setSettings(getItem(KEYS.SETTINGS));
  }, []);

  const handleUpdateSettings = (e) => {
    e.preventDefault();
    setItem(KEYS.SETTINGS, settings);
    addToast('Global settings updated successfully!', 'success');
  };

  const handleAddDept = () => {
    const newDept = { name: 'New Department', hod: 'Pending Assign', established: new Date().getFullYear().toString() };
    const updated = { ...settings, departments: [...settings.departments, newDept] };
    setSettings(updated);
  };

  const handleRemoveDept = (index) => {
    const updatedDepts = settings.departments.filter((_, i) => i !== index);
    setSettings({ ...settings, departments: updatedDepts });
  };

  if (!settings) return null;

  return (
    <Layout title="Unified Command Center" subtitle="Manage global university configurations and departments">
      <div style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', background: 'white', padding: '8px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: 'fit-content' }}>
          {['General', 'Departments', 'Security'].map(tab => (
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

        {activeTab === 'General' && (
          <div className="card animate-fade-in" style={{ padding: '32px' }}>
             <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '24px', color: '#1a365d', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Globe size={24} color="var(--primary)" /> Global Identity Settings
             </h3>
             <form onSubmit={handleUpdateSettings}>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                 <div>
                   <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>College Name</label>
                   <input 
                     type="text" 
                     value={settings.collegeName} 
                     onChange={(e) => setSettings({...settings, collegeName: e.target.value})}
                     style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
                   />
                 </div>
                 <div>
                   <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>Abbreviation (Short Name)</label>
                   <input 
                     type="text" 
                     value={settings.collegeShort} 
                     onChange={(e) => setSettings({...settings, collegeShort: e.target.value})}
                     style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
                   />
                 </div>
                 <div>
                   <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>Tagline</label>
                   <input 
                     type="text" 
                     value={settings.tagline} 
                     onChange={(e) => setSettings({...settings, tagline: e.target.value})}
                     style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
                   />
                 </div>
                 <div>
                   <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>Active Academic Year</label>
                   <select 
                     value={settings.academicYear} 
                     onChange={(e) => setSettings({...settings, academicYear: e.target.value})}
                     style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
                   >
                     <option>2023-24</option>
                     <option>2024-25</option>
                     <option>2025-26</option>
                   </select>
                 </div>
               </div>
               
               <div style={{ marginBottom: '32px' }}>
                 <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>Campus Location</label>
                 <textarea 
                   rows="2"
                   value={settings.location} 
                   onChange={(e) => setSettings({...settings, location: e.target.value})}
                   style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
                 />
               </div>

               <button type="submit" style={{ padding: '12px 32px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                 <Save size={18} /> Update System Settings
               </button>
             </form>
          </div>
        )}

        {activeTab === 'Departments' && (
          <div className="card animate-fade-in" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Layers size={24} color="var(--primary)" /> Department Manager
              </h3>
              <button 
                onClick={handleAddDept}
                style={{ padding: '8px 16px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Plus size={18} /> Add New Dept
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
              {settings.departments.map((dept, idx) => (
                <div key={idx} style={{ padding: '20px', border: '1px solid #f1f5f9', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '20px', flex: 1 }}>
                     <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #e2e8f0' }}>
                       <Database size={20} color="#64748b" />
                     </div>
                     <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr', gap: '20px' }}>
                        <div>
                          <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Dept Name</p>
                          <input 
                            value={dept.name} 
                            onChange={(e) => {
                              const depts = [...settings.departments];
                              depts[idx].name = e.target.value;
                              setSettings({...settings, departments: depts});
                            }}
                            style={{ border: 'none', fontSize: '0.95rem', fontWeight: 700, padding: 0, width: '100%', outline: 'none', borderBottom: '1px solid transparent' }}
                            onFocus={e => e.target.style.borderBottom = '1px solid var(--primary)'}
                            onBlur={e => e.target.style.borderBottom = '1px solid transparent'}
                          />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Assigned HOD</p>
                          <input 
                            value={dept.hod} 
                            onChange={(e) => {
                              const depts = [...settings.departments];
                              depts[idx].hod = e.target.value;
                              setSettings({...settings, departments: depts});
                            }}
                            style={{ border: 'none', fontSize: '0.9rem', padding: 0, width: '100%', outline: 'none', color: '#64748b' }}
                          />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Est. Year</p>
                          <p style={{ fontWeight: 600, color: '#64748b' }}>{dept.established}</p>
                        </div>
                     </div>
                  </div>
                  <button onClick={() => handleRemoveDept(idx)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={18} /></button>
                </div>
              ))}
            </div>

            <button 
              onClick={handleUpdateSettings}
              style={{ marginTop: '32px', padding: '12px 32px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
            >
              <Save size={18} /> Save Department Changes
            </button>
          </div>
        )}

        {activeTab === 'Security' && (
          <div className="card animate-fade-in" style={{ padding: '32px' }}>
             <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '24px', color: '#1a365d', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Shield size={24} color="#ef4444" /> Platform Governance
             </h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderRadius: '12px', border: '1px solid #fca5a5', background: '#fff5f5' }}>
                   <div>
                     <h4 style={{ fontWeight: 700, color: '#b91c1c' }}>Clear System Cache</h4>
                     <p style={{ fontSize: '0.8rem', color: '#7f1d1d' }}>Resets all student profiles and log activities. Use with caution.</p>
                   </div>
                   <button style={{ padding: '8px 16px', borderRadius: '8px', background: '#ef4444', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Reset Cache</button>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc' }}>
                   <div>
                     <h4 style={{ fontWeight: 700, color: '#1e293b' }}>Global Notification Broadcast</h4>
                     <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Force broadcast important emergency alerts to all users.</p>
                   </div>
                   <button style={{ padding: '8px 16px', borderRadius: '8px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}>New Alert</button>
                </div>
             </div>
          </div>
        )}

      </div>
    </Layout>
  );
};

export default CommandCenter;
