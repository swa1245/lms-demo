import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from './Avatar';
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, CalendarCheck,
  FileBarChart, ClipboardList, PenLine, LogOut, X, Award,
  Bell, CreditCard, Library, Calendar, User, FileText, Clock,
  FileClock, MessageSquare, FileSpreadsheet, CheckSquare, Settings, Database
} from 'lucide-react';
import { COLLEGE_SHORT } from '../../data/indianData';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const adminLinks = [
    { path: '/admin', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/admin/command-center', icon: <Settings size={20} />, label: 'Command Center' },
    { path: '/admin/faculty-management', icon: <GraduationCap size={20} />, label: 'Faculty & HR' },
    { path: '/admin/revenue', icon: <CreditCard size={20} />, label: 'Financial Hub' },
    { path: '/admin/infrastructure', icon: <Database size={20} />, label: 'Inventory & Infra' },
    { path: '/admin/students', icon: <Users size={20} />, label: 'Student Directory' },
    { path: '/admin/courses', icon: <BookOpen size={20} />, label: 'Curriculum' },
    { path: '/admin/attendance', icon: <CalendarCheck size={20} />, label: 'Attendance' },
    { path: '/admin/notices', icon: <Bell size={20} />, label: 'Notice Board' },
    { path: '/admin/library', icon: <Library size={20} />, label: 'Library' },
    { path: '/admin/events', icon: <Calendar size={20} />, label: 'Events' },
    { path: '/admin/reports', icon: <FileBarChart size={20} />, label: 'Reports' },
    { path: '/admin/profile', icon: <User size={20} />, label: 'My Profile' },
  ];

  const facultyLinks = [
    { path: '/faculty', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/faculty/courses', icon: <BookOpen size={20} />, label: 'My Courses' },
    { path: '/faculty/materials', icon: <FileText size={20} />, label: 'Study Material' },
    { path: '/faculty/attendance', icon: <CalendarCheck size={20} />, label: 'Mark Attendance' },
    { path: '/faculty/grades', icon: <PenLine size={20} />, label: 'Grade Assignments' },
    { path: '/faculty/quizzes', icon: <CheckSquare size={20} />, label: 'Online Quizzes' },
    { path: '/faculty/timetable', icon: <Clock size={20} />, label: 'Timetable' },
    { path: '/faculty/leave', icon: <FileClock size={20} />, label: 'Leave Apps' },
    { path: '/faculty/notices', icon: <Bell size={20} />, label: 'Notice Board' },
    { path: '/faculty/chat', icon: <MessageSquare size={20} />, label: 'Messages' },
    { path: '/faculty/profile', icon: <User size={20} />, label: 'My Profile' },
  ];

  const studentLinks = [
    { path: '/student', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { path: '/student/courses', icon: <BookOpen size={20} />, label: 'My Courses' },
    { path: '/student/materials', icon: <FileText size={20} />, label: 'Study Material' },
    { path: '/student/assignments', icon: <ClipboardList size={20} />, label: 'Assignments' },
    { path: '/student/attendance', icon: <CalendarCheck size={20} />, label: 'Attendance' },
    { path: '/student/quizzes', icon: <CheckSquare size={20} />, label: 'Online Quizzes' },
    { path: '/student/timetable', icon: <Clock size={20} />, label: 'Timetable' },
    { path: '/student/exams', icon: <FileSpreadsheet size={20} />, label: 'Exams' },
    { path: '/student/results', icon: <Award size={20} />, label: 'Results' },
    { path: '/student/fees', icon: <CreditCard size={20} />, label: 'Fees' },
    { path: '/student/library', icon: <Library size={20} />, label: 'Library' },
    { path: '/student/notices', icon: <Bell size={20} />, label: 'Notices' },
    { path: '/student/events', icon: <Calendar size={20} />, label: 'Events' },
    { path: '/student/chat', icon: <MessageSquare size={20} />, label: 'Messages' },
    { path: '/student/profile', icon: <User size={20} />, label: 'My Profile' },
  ];

  const links = user?.role === 'admin' ? adminLinks : user?.role === 'faculty' ? facultyLinks : studentLinks;

  const roleBadge = {
    admin: { label: 'Admin', bg: '#fee2e2', color: '#991b1b' },
    faculty: { label: 'Faculty', bg: '#dbeafe', color: '#1e40af' },
    student: { label: 'Student', bg: '#d1fae5', color: '#065f46' },
  };

  const badge = roleBadge[user?.role] || roleBadge.student;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998,
            display: 'none',
          }}
          className="sidebar-overlay"
        />
      )}

      <aside style={{
        width: 'var(--sidebar-width)',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        background: 'var(--primary-gradient)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 999,
        transition: 'transform 0.3s ease',
        transform: isOpen ? 'translateX(0)' : undefined,
        boxShadow: '4px 0 24px rgba(0,0,0,0.15)',
      }}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: 42,
              height: 42,
              borderRadius: '12px',
              background: 'var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: '1.2rem',
              color: 'var(--primary)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
            }}>
              C
            </div>
            <div>
              <h3 style={{ color: 'white', fontSize: '1.1rem', fontWeight: 800 }}>Clg LMS</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem', fontWeight: 600 }}>The Future of Education</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="sidebar-close-btn"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
          <p style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 8px', marginBottom: '8px' }}>
            Menu
          </p>
          {links.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '11px 14px',
                  borderRadius: '10px',
                  color: isActive ? 'var(--primary)' : 'rgba(255,255,255,0.7)',
                  background: isActive ? 'var(--gold)' : 'transparent',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.9rem',
                  marginBottom: '4px',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.color = 'white';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                  }
                }}
              >
                {link.icon}
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* User info + logout */}
        <div style={{
          padding: '16px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <Avatar name={user?.name} size={36} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user?.name}
              </p>
              <span style={{
                display: 'inline-block',
                fontSize: '0.65rem',
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: '10px',
                background: badge.bg,
                color: badge.color,
              }}>
                {badge.label}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '10px',
              borderRadius: '10px',
              background: 'rgba(233,69,96,0.15)',
              color: '#ff6b81',
              border: 'none',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(233,69,96,0.25)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(233,69,96,0.15)'}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          aside {
            transform: ${isOpen ? 'translateX(0)' : 'translateX(-100%)'} !important;
          }
          .sidebar-overlay {
            display: block !important;
          }
          .sidebar-close-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
