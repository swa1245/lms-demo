import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, addItem, setItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import Modal from '../../components/common/Modal';
import { useToast } from '../../components/common/Toast';
import { FileText, Download, Upload, Search, Filter, Book, Clock, HardDrive, Trash2 } from 'lucide-react';

const CourseMaterials = () => {
  const { user } = useAuth();
  const [materials, setMaterials] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const { addToast } = useToast();

  const facultyCourses = getItem(KEYS.COURSES).filter(c => c.facultyId === user.id);

  const [newMaterial, setNewMaterial] = useState({
    title: '', courseName: facultyCourses[0]?.name || '', description: '', type: 'pdf'
  });

  useEffect(() => {
    const allMaterials = getItem(KEYS.MATERIALS);
    if (user.role === 'faculty') {
      setMaterials(allMaterials.filter(m => m.facultyId === user.id));
      if (facultyCourses.length > 0 && !newMaterial.courseName) {
        setNewMaterial(prev => ({ ...prev, courseName: facultyCourses[0].name }));
      }
    } else {
      setMaterials(allMaterials);
    }
  }, [user]);

  const uniqueCourses = ['All', ...new Set(materials.map(m => m.courseName))];

  const filteredMaterials = materials.filter(m =>
    (selectedCourse === 'All' || m.courseName === selectedCourse) &&
    (m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.courseName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return <FileText color="#ff4d4d" size={24} />;
      case 'pptx': return <FileText color="#ff8c1a" size={24} />;
      case 'doc': return <FileText color="#1a75ff" size={24} />;
      default: return <FileText color="#94a3b8" size={24} />;
    }
  };

  const handleUpload = () => {
    if (!newMaterial.title || !newMaterial.courseName) {
      addToast('Please fill in title and select course', 'error');
      return;
    }

    const materialToAdd = {
      id: `MAT${Date.now()}`,
      facultyId: user.id,
      title: newMaterial.title,
      courseName: newMaterial.courseName,
      description: newMaterial.description,
      type: newMaterial.type,
      size: `${Math.floor(Math.random() * 10) + 1}.${Math.floor(Math.random() * 9)} MB`,
      uploadDate: new Date().toLocaleDateString('en-GB')
    };

    addItem(KEYS.MATERIALS, materialToAdd);
    setMaterials(prev => [materialToAdd, ...prev]);
    setShowAddModal(false);
    setNewMaterial({ title: '', courseName: facultyCourses[0]?.name || '', description: '', type: 'pdf' });
    addToast('Material uploaded successfully!', 'success');
  };

  const handleDelete = (id) => {
    if (!confirm('Are you sure you want to delete this material?')) return;
    const allMaterials = getItem(KEYS.MATERIALS).filter(m => m.id !== id);
    setItem(KEYS.MATERIALS, allMaterials);
    setMaterials(prev => prev.filter(m => m.id !== id));
    addToast('Material deleted', 'info');
  };

  return (
    <Layout title="Study Materials" subtitle="Access course notes, presentations, and reference documents">
      <div style={{ padding: '24px' }}>
        {/* Statistics Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {[
            { label: 'Total Files', value: materials.length, icon: <HardDrive />, color: '#0f3460' },
            { label: 'Storage Used', value: '145 MB', icon: <FileText />, color: '#e94560' },
            { label: 'Downloads', value: '1.2k', icon: <Download />, color: '#10b981' },
            { label: 'Recent Uploads', value: '8', icon: <Clock />, color: '#f5a623' },
          ].map((stat, i) => (
            <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '15px', border: '1px solid #edf2f7', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: `${stat.color}10`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>{stat.label}</p>
                <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1a365d' }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '15px' }}>
          <div style={{ display: 'flex', gap: '10px', flex: 1, maxWidth: '600px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={18} />
              <input
                type="text"
                placeholder="Search materials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none' }}
              />
            </div>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              style={{ padding: '10px 15px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'white' }}
            >
              {uniqueCourses.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          {user?.role === 'faculty' && (
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: 'var(--primary)',
                color: 'white',
                borderRadius: '10px',
                border: 'none',
                fontWeight: 600,
                cursor: 'pointer'
              }}>
              <Upload size={18} /> Upload Material
            </button>
          )}
        </div>

        {/* Material Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {filteredMaterials.map((material) => (
            <div key={material.id} style={{
              background: 'white',
              borderRadius: '15px',
              padding: '20px',
              border: '1px solid #edf2f7',
              transition: 'all 0.2s',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative'
            }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                {getFileIcon(material.type)}
                <div style={{ display: 'flex', gap: '5px' }}>
                  <button onClick={() => addToast('Downloading file...', 'info')} style={{ padding: '6px', borderRadius: '8px', border: 'none', background: '#f8fafc', color: '#64748b', cursor: 'pointer' }}><Download size={16} /></button>
                  {user?.role === 'faculty' && <button onClick={(e) => { e.stopPropagation(); handleDelete(material.id); }} style={{ padding: '6px', borderRadius: '8px', border: 'none', background: '#fff1f2', color: '#e11d48', cursor: 'pointer' }}><Trash2 size={16} /></button>}
                </div>
              </div>

              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a365d', marginBottom: '8px' }}>{material.title}</h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '15px', lineHeight: '1.4' }}>{material.description}</p>

              <div style={{ marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Book size={14} color="#94a3b8" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#475569' }}>{material.courseName}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#94a3b8', fontSize: '0.7rem' }}>{material.size} • {material.uploadDate}</span>
                  <span style={{ padding: '2px 8px', borderRadius: '4px', background: '#f1f5f9', color: '#475569', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    {material.type}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredMaterials.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '100px 0', color: '#718096' }}>
              <FileText size={48} style={{ opacity: 0.2, marginBottom: '15px' }} />
              <p>No materials found matching your search.</p>
            </div>
          )}
        </div>

        {/* Upload Modal */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Upload Study Material"
          size="md"
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleUpload}>Save Material</button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Material Title *</label>
              <input
                className="form-input"
                placeholder="e.g. Chapter 1 Notes"
                value={newMaterial.title}
                onChange={e => setNewMaterial({ ...newMaterial, title: e.target.value })}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Select Course *</label>
              <select
                className="form-select"
                value={newMaterial.courseName}
                onChange={e => setNewMaterial({ ...newMaterial, courseName: e.target.value })}
              >
                <option value="">Select a Course</option>
                {facultyCourses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">File Type</label>
              <select
                className="form-select"
                value={newMaterial.type}
                onChange={e => setNewMaterial({ ...newMaterial, type: e.target.value })}
              >
                <option value="pdf">PDF Document</option>
                <option value="pptx">PowerPoint (PPTX)</option>
                <option value="doc">Word Document</option>
                <option value="zip">ZIP Archive</option>
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Select File (Mock)</label>
              <input type="file" className="form-input" style={{ padding: '8px' }} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Description</label>
              <textarea
                className="form-input"
                rows={3}
                style={{ resize: 'vertical' }}
                placeholder="Optional description..."
                value={newMaterial.description}
                onChange={e => setNewMaterial({ ...newMaterial, description: e.target.value })}
              />
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default CourseMaterials;
