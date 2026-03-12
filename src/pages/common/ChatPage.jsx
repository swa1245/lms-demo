import { useState, useEffect, useRef } from 'react';
import Layout from '../../components/common/Layout';
import { getItem, KEYS, addItem } from '../../utils/storage';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../../components/common/Avatar';
import { Send, Search, Phone, Video, MoreVertical, MessageSquare, Clock } from 'lucide-react';

const ChatPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    setMessages(getItem(KEYS.MESSAGES));
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedChat, messages]);

  // Group messages into chats
  const chatHistory = messages.reduce((acc, msg) => {
    const isSender = msg.senderId === user.id;
    const partnerId = isSender ? msg.receiverId : msg.senderId;
    const partnerName = isSender ? msg.receiverName : msg.senderName;
    
    if (!acc[partnerId]) {
      acc[partnerId] = { id: partnerId, name: partnerName, lastMsg: msg.message, time: msg.timestamp, messages: [] };
    }
    acc[partnerId].messages.push(msg);
    if (new Date(msg.timestamp) > new Date(acc[partnerId].time)) {
      acc[partnerId].lastMsg = msg.message;
      acc[partnerId].time = msg.timestamp;
    }
    return acc;
  }, {});

  const chats = Object.values(chatHistory).sort((a, b) => new Date(b.time) - new Date(a.time));

  useEffect(() => {
    if (!selectedChat && chats.length > 0) {
      setSelectedChat(chats[0]);
    }
  }, [chats]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedChat) return;

    const newMsg = {
      id: `MSG${Date.now()}`,
      chatId: `CHAT_${user.id}_${selectedChat.id}`,
      senderId: user.id,
      senderName: user.name,
      receiverId: selectedChat.id,
      receiverName: selectedChat.name,
      message: inputText,
      timestamp: new Date().toISOString(),
      read: false
    };

    addItem(KEYS.MESSAGES, newMsg);
    setMessages([...messages, newMsg]);
    setInputText('');
  };

  return (
    <Layout title="Messages" subtitle="Connect with faculty and peers">
      <div style={{ height: 'calc(100vh - 180px)', display: 'flex', padding: '10px 24px 24px 24px' }}>
        <div style={{ display: 'flex', width: '100%', background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid #edf2f7' }}>
          
          {/* Sidebar */}
          <div style={{ width: '350px', borderRight: '1px solid #edf2f7', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '24px' }}>
              <div style={{ position: 'relative', marginBottom: '20px' }}>
                <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={16} />
                <input
                  type="text"
                  placeholder="Search chats..."
                  style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none', fontSize: '0.9rem' }}
                />
              </div>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {chats.map(chat => (
                <div 
                  key={chat.id} 
                  onClick={() => setSelectedChat(chat)}
                  style={{ 
                    padding: '16px 24px', 
                    display: 'flex', 
                    gap: '12px', 
                    cursor: 'pointer',
                    background: selectedChat?.id === chat.id ? 'rgba(15, 52, 96, 0.05)' : 'white',
                    borderLeft: `4px solid ${selectedChat?.id === chat.id ? 'var(--primary)' : 'transparent'}`,
                    transition: 'all 0.2s'
                  }}
                >
                  <Avatar name={chat.name} size={45} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1a365d' }}>{chat.name}</h4>
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{new Date(chat.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.lastMsg}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
            {selectedChat ? (
              <>
                {/* Chat Header */}
                <div style={{ padding: '16px 24px', background: 'white', borderBottom: '1px solid #edf2f7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Avatar name={selectedChat.name} size={40} />
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a365d' }}>{selectedChat.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>Online</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '10px', borderRadius: '10px', border: 'none', background: 'transparent', color: '#64748b' }}><Phone size={20} /></button>
                    <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '10px', borderRadius: '10px', border: 'none', background: 'transparent', color: '#64748b' }}><Video size={20} /></button>
                    <button onClick={() => window.alert("This feature is coming soon!")} style={{ padding: '10px', borderRadius: '10px', border: 'none', background: 'transparent', color: '#64748b' }}><MoreVertical size={20} /></button>
                  </div>
                </div>

                {/* Message List */}
                <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {messages.filter(m => m.senderId === selectedChat.id || m.receiverId === selectedChat.id).map(msg => {
                    const isMine = msg.senderId === user.id;
                    return (
                      <div key={msg.id} style={{ alignSelf: isMine ? 'flex-end' : 'flex-start', maxWidth: '70%', transition: 'all 0.3s' }}>
                        <div style={{ 
                          padding: '12px 16px', 
                          borderRadius: isMine ? '20px 20px 4px 20px' : '20px 20px 20px 4px', 
                          background: isMine ? 'var(--primary)' : 'white', 
                          color: isMine ? 'white' : '#1a365d',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
                        }}>
                          <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>{msg.message}</p>
                        </div>
                        <p style={{ fontSize: '0.65rem', color: '#94a3b8', marginTop: '4px', textAlign: isMine ? 'right' : 'left' }}>
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    );
                  })}
                  <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <div style={{ padding: '24px', background: 'white', borderTop: '1px solid #edf2f7' }}>
                  <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '12px' }}>
                    <input
                      type="text"
                      placeholder="Type your message here..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      style={{ flex: 1, padding: '12px 20px', borderRadius: '12px', border: '1px solid #e2e8f0', outline: 'none' }}
                    />
                    <button type="submit" style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--primary)', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      <Send size={20} />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
                <MessageSquare size={100} style={{ opacity: 0.1, marginBottom: '20px' }} />
                <h3>Select a chat to start messaging</h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ChatPage;
