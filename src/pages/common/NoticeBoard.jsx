import { useState, useEffect, useMemo } from 'react';
import Layout from '../../components/common/Layout';
import Modal from '../../components/common/Modal';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { Bell, Pin, Calendar, User, Search, Plus, Filter, MessageSquare, Info, AlertTriangle, BookOpen, Send, CheckCircle } from 'lucide-react';

const NoticeBoard = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [showPostModal, setShowPostModal] = useState(false);
  const [newNotice, setNewNotice] = useState({
    title: '',
    content: '',
    type: 'general',
    courseId: 'All',
    pinned: false
  });

  const facultyCourses = useMemo(() => {
    if (user?.role !== 'faculty') return [];
    return getItem(KEYS.COURSES).filter(c => c.facultyId === user.id);
  }, [user]);

  const [acknowledgedIds, setAcknowledgedIds] = useState([]);

  useEffect(() => {
    setNotices(getItem(KEYS.NOTICES));
    const acks = getItem(KEYS.NOTICE_ACK) || [];
    setAcknowledgedIds(acks.filter(a => a.userId === user?.id).map(a => a.noticeId));
  }, [user]);

  const handleAcknowledge = (noticeId) => {
    const acks = getItem(KEYS.NOTICE_ACK) || [];
    const updated = [...acks, { userId: user.id, noticeId, time: new Date().toISOString() }];
    setItem(KEYS.NOTICE_ACK, updated);
    setAcknowledgedIds(prev => [...prev, noticeId]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'exam': return <AlertTriangle size={18} color="#e94560" />;
      case 'event': return <Calendar size={18} color="#f5a623" />;
      case 'fee': return <Info size={18} color="#0f3460" />;
      default: return <Bell size={18} color="#10b981" />;
    }
  };

  const filteredNotices = useMemo(() => {
    return notices
      .filter(notice => {
        // Role-based visibility
        if (user?.role === 'student') {
          // Students see: General, their Department, or their specific Course notices
          const isGeneral = (!notice.courseId || notice.courseId === 'All') && 
                           (!notice.department || notice.department === 'All' || notice.department === user.department);
          const isForMyCourse = notice.courseId && notice.courseId !== 'All' && 
                               ((user.department && String(notice.courseId).includes(user.department)) || 
                                (user.rollNo && String(notice.courseId).includes(user.rollNo.split('-')[0])));
          if (!isGeneral && !isForMyCourse) return false;
        }

        const matchesType = filterType === 'All' || notice.type?.toLowerCase() === filterType.toLowerCase();
        const matchesSearch = (notice.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                             (notice.content?.toLowerCase() || '').includes(searchTerm.toLowerCase());
        
        return matchesType && matchesSearch;
      })
      .sort((a, b) => (a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1));
  }, [notices, user, filterType, searchTerm]);

  const handlePostNotice = () => {
    if (!newNotice.title || !newNotice.content) return;

    const noticeToAdd = {
      id: `n-${Date.now()}`,
      ...newNotice,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      postedByName: user.name,
      role: user.role,
      department: user.department || 'Administration'
    };

    const allNotices = getItem(KEYS.NOTICES);
    const updated = [noticeToAdd, ...allNotices];
    setItem(KEYS.NOTICES, updated);
    setNotices(updated);
    setShowPostModal(false);
    setNewNotice({ title: '', content: '', type: 'general', courseId: 'All', pinned: false });
  };

  return (
    <Layout title="Notice Board" subtitle="Official communication and announcements">
      <div style={{ padding: '24px' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '15px' }}>
          <div style={{ display: 'flex', gap: '12px', flex: 1, maxWidth: '600px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={18} />
              <input
                type="text"
                placeholder="Search notices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '12px 12px 12px 42px', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '0.9rem' }}
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{ padding: '10px 15px', borderRadius: '12px', border: '1px solid #e2e8f0', background: 'white', fontWeight: 600, fontSize: '0.85rem' }}
            >
              <option>All</option>
              <option>Exam</option>
              <option>Event</option>
              <option>Fee</option>
              <option>General</option>
            </select>
          </div>
          
          {user?.role !== 'student' && (
            <button 
              onClick={() => setShowPostModal(true)} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                padding: '12px 24px', 
                background: 'var(--primary)', 
                color: 'white', 
                borderRadius: '12px', 
                border: 'none', 
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(15, 52, 96, 0.2)'
              }}
            >
              <Plus size={18} /> Post Notice
            </button>
          )}
        </div>

        {/* Notice List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {filteredNotices.map((notice) => (
            <div key={notice.id} style={{ 
              background: 'white', 
              borderRadius: '20px', 
              padding: '24px', 
              border: notice.pinned ? '2px solid rgba(245, 166, 35, 0.2)' : '1px solid #edf2f7',
              boxShadow: notice.pinned ? '0 8px 24px rgba(245,166,35,0.06)' : 'none',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {notice.pinned && (
                <div style={{ position: 'absolute', top: '15px', right: '15px', display: 'flex', alignItems: 'center', gap: '5px', color: '#d97706', fontSize: '0.7rem', fontWeight: 800, background: '#fffbeb', padding: '4px 10px', borderRadius: '20px' }}>
                  <Pin size={12} /> PINNED
                </div>
              )}
              
              <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ minWidth: '56px', height: '56px', borderRadius: '16px', background: `${notice.pinned ? '#fffbeb' : '#f8fafc'}`, border: `1px solid ${notice.pinned ? '#fef3c7' : '#f1f5f9'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {getTypeIcon(notice.type)}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1a365d' }}>{notice.title}</h3>
                    {notice.courseId !== 'All' && (
                      <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#0f3460', background: 'rgba(15, 52, 96, 0.05)', padding: '2px 8px', borderRadius: '6px', textTransform: 'uppercase' }}>
                         <BookOpen size={10} style={{ marginRight: '4px' }} /> {notice.courseId}
                      </span>
                    )}
                  </div>
                  <p style={{ color: '#475569', lineHeight: '1.7', fontSize: '0.95rem', marginBottom: '20px', whiteSpace: 'pre-wrap' }}>{notice.content}</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid #f8fafc', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                        <User size={14} /> {notice.postedByName}
                        <span style={{ color: '#94a3b8', fontWeight: 400 }}>• {notice.role}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>
                        <Calendar size={14} /> {notice.date}
                      </div>

                      {user?.role === 'student' && (
                        acknowledgedIds.includes(notice.id) ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981', fontSize: '0.8rem', fontWeight: 700 }}>
                            <CheckCircle size={14} /> Acknowledged
                          </div>
                        ) : (
                          <button 
                            onClick={() => handleAcknowledge(notice.id)}
                            style={{ padding: '4px 12px', borderRadius: '6px', background: 'var(--primary-light)', color: 'white', border: 'none', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                          >
                            Mark Read
                          </button>
                        )
                      )}
                    </div>
                    <span style={{ padding: '6px 14px', borderRadius: '8px', background: '#f8fafc', color: '#1a365d', fontSize: '0.75rem', fontWeight: 700, border: '1px solid #f1f5f9' }}>
                      #{notice.department}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredNotices.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#94a3b8' }}>
              <Bell size={64} style={{ opacity: 0.1, marginBottom: '20px', margin: '0 auto' }} />
              <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>No notices found</p>
              <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Post Notice Modal */}
        <Modal
          isOpen={showPostModal}
          onClose={() => setShowPostModal(false)}
          title="Create New Announcement"
          size="medium"
          footer={
            <>
              <button className="btn btn-outline" onClick={() => setShowPostModal(false)}>Discard</button>
              <button className="btn btn-primary" onClick={handlePostNotice}>
                <Send size={18} /> Post Notice
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Notice Title *</label>
              <input 
                className="form-input" 
                placeholder="E.g. Class Schedule Change"
                value={newNotice.title}
                onChange={e => setNewNotice({...newNotice, title: e.target.value})}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ fontWeight: 700 }}>Notice Category</label>
                <select 
                  className="form-select" 
                  value={newNotice.type}
                  onChange={e => setNewNotice({...newNotice, type: e.target.value.toLowerCase()})}
                >
                  <option>General</option>
                  <option>Exam</option>
                  <option>Event</option>
                  <option>Fee</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ fontWeight: 700 }}>Target Audience</label>
                <select 
                  className="form-select" 
                  value={newNotice.courseId}
                  onChange={e => setNewNotice({...newNotice, courseId: e.target.value})}
                >
                  <option value="All">All Courses / Dept</option>
                  {facultyCourses.map(c => (
                    <option key={c.id} value={c.code}>{c.code} Students</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Announcement Details *</label>
              <textarea 
                className="form-input" 
                rows="6"
                placeholder="Enter the full message for students..."
                value={newNotice.content}
                onChange={e => setNewNotice({...newNotice, content: e.target.value})}
                style={{ resize: 'none' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
               <input 
                type="checkbox" 
                id="pinned" 
                checked={newNotice.pinned}
                onChange={e => setNewNotice({...newNotice, pinned: e.target.checked})}
               />
               <label htmlFor="pinned" style={{ fontSize: '0.9rem', color: '#4b5563', fontWeight: 600, cursor: 'pointer' }}>Pin this notice to the top</label>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default NoticeBoard;
