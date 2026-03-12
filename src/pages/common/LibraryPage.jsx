import { useState, useEffect } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, setItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import { Library, Search, Book, User, Info, CheckCircle, Clock, MapPin, Hash, Trash2, CreditCard, ExternalLink, BookOpen, Download, RotateCcw } from 'lucide-react';

const LibraryPage = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All Books');

  useEffect(() => {
    setBooks(getItem(KEYS.LIBRARY));
  }, []);

  const handleAction = (book, type) => {
    if (type === 'Reserve' && book.available <= 0) {
      addToast('No copies available for reservation.', 'error');
      return;
    }

    const allBooks = getItem(KEYS.LIBRARY);
    const updatedBooks = allBooks.map(b => {
      if (b.id === book.id) {
        if (type === 'Borrow') {
          const newIssue = { 
            studentId: user.id, 
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }), 
            returned: false 
          };
          return { ...b, available: b.available - 1, issuedTo: [...(b.issuedTo || []), newIssue] };
        }
        if (type === 'Return') {
          return { 
            ...b, 
            available: b.available + 1, 
            issuedTo: b.issuedTo?.map(i => i.studentId === user.id ? { ...i, returned: true } : i) 
          };
        }
      }
      return b;
    });

    setItem(KEYS.LIBRARY, updatedBooks);
    setBooks(updatedBooks);
    addToast(
      type === 'Borrow' 
        ? `"${book.title}" has been borrowed! You can now see it in your issued list.`
        : `Return request for "${book.title}" initiated. Please drop the book at the counter.`, 
      'success'
    );
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = (book.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                         (book.author?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                         (book.category?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    
    if (activeTab === 'My Issued') {
      return matchesSearch && book.issuedTo?.some(issue => issue.studentId === user.id && !issue.returned);
    }
    if (activeTab === 'E-Library') {
      return matchesSearch && book.category === 'Digital Resource';
    }
    return matchesSearch;
  });

  return (
    <Layout title="College Library" subtitle="Your portal to knowledge, both physical and digital">
      <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Statistics & Card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '24px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {/* Virtual Library Card */}
          <div style={{ 
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
            borderRadius: '24px', 
            padding: '24px', 
            color: 'white', 
            position: 'relative', 
            overflow: 'hidden',
            boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <div style={{ position: 'absolute', right: '-30px', top: '-30px', opacity: 0.1 }}><CreditCard size={180} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', height: '40px', background: 'var(--primary)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Library size={20} />
                </div>
                <span style={{ fontWeight: 800, letterSpacing: '2px', fontSize: '0.8rem' }}>LIBRO CARD</span>
              </div>
              <Hash size={24} style={{ opacity: 0.5 }} />
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '0.65rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Member Name</p>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{user.name}</h3>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '0.65rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Registration No</p>
                <p style={{ fontWeight: 600 }}>{user.rollNo || 'LIB-2024-XXX'}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.65rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>Status</p>
                <p style={{ color: '#10b981', fontWeight: 800 }}>ACTIVE MEMBER</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
             {[
               { label: 'Total Books', value: '14,821', icon: <Library />, color: 'var(--primary)' },
               { label: 'Active Borrowings', value: books.reduce((acc, b) => acc + (b.issuedTo?.filter(i => !i.returned).length || 0), 0), icon: <Book />, color: '#e94560' },
               { label: 'Reservations', value: '2', icon: <CheckCircle />, color: '#10b981' },
               { label: 'E-Resources', value: '500+', icon: <ExternalLink />, color: '#6366f1' },
             ].map((stat, i) => (
               <div key={i} style={{ background: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '16px' }}>
                 <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: `${stat.color}10`, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   {stat.icon}
                 </div>
                 <div>
                   <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>{stat.label}</p>
                   <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1a365d' }}>{stat.value}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>

        {/* Action Header */}
        <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9', marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', background: '#f8fafc', padding: '6px', borderRadius: '14px', gap: '8px' }}>
              {['All Books', 'My Issued', 'E-Library'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '10px',
                    border: 'none',
                    background: activeTab === tab ? 'white' : 'transparent',
                    color: activeTab === tab ? 'var(--primary)' : '#64748b',
                    boxShadow: activeTab === tab ? '0 4px 10px rgba(0,0,0,0.05)' : 'none',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
              <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={18} />
              <input
                type="text"
                placeholder="Search catalog or authors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '14px', border: '1px solid #e2e8f0', outline: 'none', background: '#f8fafc', fontSize: '0.9rem' }}
              />
            </div>
          </div>
        </div>

        {/* Help Banner */}
        <div style={{ marginBottom: '32px', padding: '16px 24px', background: 'rgba(99, 102, 241, 0.05)', borderRadius: '16px', borderLeft: '4px solid #6366f1', display: 'flex', alignItems: 'center', gap: '15px' }}>
           <Info size={24} color="#6366f1" />
           <p style={{ fontSize: '0.85rem', color: '#4338ca', fontWeight: 500 }}>
             <strong>Why use the digital library?</strong> Reserve physical textbooks before visiting the counter, or access thousands of licensed E-books and Research Papers directly from this portal. 
           </p>
        </div>

        {/* Book List */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {filteredBooks.map((book) => {
            const myIssue = book.issuedTo?.find(i => i.studentId === user.id && !i.returned);
            const isDigital = book.category === 'Digital Resource';

            return (
              <div key={book.id} style={{ 
                background: 'white', 
                borderRadius: '24px', 
                padding: '24px', 
                border: '1px solid #f1f5f9', 
                boxShadow: '0 4px 15px rgba(0,0,0,0.01)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.01)';
              }}
              >
                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ 
                    minWidth: '100px', 
                    height: '140px', 
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', 
                    borderRadius: '12px', 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: '1px solid #cbd5e1',
                    position: 'relative'
                  }}>
                    <Book size={40} color="#94a3b8" />
                    {isDigital && <div style={{ position: 'absolute', top: '8px', right: '8px', color: 'var(--primary)' }}><ExternalLink size={14} /></div>}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#6366f1', textTransform: 'uppercase', background: 'rgba(99, 102, 241, 0.1)', padding: '4px 10px', borderRadius: '20px' }}>
                        {book.category}
                      </span>
                      {myIssue && <span style={{ padding: '4px 10px', borderRadius: '20px', background: '#ecfdf5', color: '#059669', fontSize: '0.65rem', fontWeight: 800, border: '1px solid #d1fae5' }}>ISSUED</span>}
                    </div>
                    
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1a365d', marginBottom: '6px', lineHeight: '1.4' }}>{book.title}</h3>
                    <p style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 500 }}>by {book.author}</p>
                    
                    <div style={{ marginTop: '16px', display: 'flex', gap: '15px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#94a3b8' }}>
                        <MapPin size={14} /> {book.shelf}
                      </div>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '4px', 
                        fontSize: '0.75rem', 
                        color: (book.available ?? 0) > 0 ? '#10b981' : '#ef4444',
                        fontWeight: 700
                      }}>
                        <Hash size={14} /> {(book.available ?? 0)} available
                      </div>
                    </div>
                  </div>
                </div>

                {myIssue && (
                  <div style={{ 
                    marginTop: '20px', 
                    padding: '16px', 
                    background: 'rgba(239, 68, 68, 0.05)', 
                    borderRadius: '16px', 
                    border: '1px solid rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                       <p style={{ fontSize: '0.7rem', color: '#991b1b', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>Return Deadline</p>
                       <p style={{ fontSize: '0.9rem', color: '#ef4444', fontWeight: 800 }}>{myIssue.dueDate}</p>
                    </div>
                    <Clock size={20} color="#ef4444" />
                  </div>
                )}

                <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                  {isDigital ? (
                    <button 
                      onClick={() => handleAction(book, 'Download')}
                      style={{ flex: 1, padding: '12px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      <Download size={18} /> Access E-Book
                    </button>
                  ) : (
                    <>
                      <button 
                        onClick={() => handleAction(book, 'Borrow')}
                        disabled={!myIssue && (book.available ?? 0) === 0}
                        style={{ 
                          flex: 1, 
                          padding: '12px', 
                          borderRadius: '12px', 
                          background: myIssue ? 'white' : ((book.available ?? 0) === 0 ? '#f1f5f9' : 'var(--primary)'), 
                          color: myIssue ? 'var(--primary)' : ((book.available ?? 0) === 0 ? '#94a3b8' : 'white'),
                          border: myIssue ? '1px solid var(--primary)' : 'none',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          cursor: (book.available ?? 0) === 0 && !myIssue ? 'not-allowed' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                      >
                        {myIssue ? <Clock size={18} /> : <BookOpen size={18} />}
                        {myIssue ? 'Renew Request' : ((book.available ?? 0) === 0 ? 'Out of Stock' : 'Borrow Now')}
                      </button>
                      
                      {myIssue && (
                        <button 
                          onClick={() => handleAction(book, 'Return')}
                          style={{ 
                            padding: '12px 16px', 
                            borderRadius: '12px', 
                            background: '#fef2f2', 
                            color: '#ef4444', 
                            border: '1px solid #fee2e2',
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                        >
                          <RotateCcw size={18} /> Return
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        {filteredBooks.length === 0 && (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
              <Search size={32} color="#cbd5e1" />
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1a365d' }}>No resources found</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Try searching with a different keyword or category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default LibraryPage;
