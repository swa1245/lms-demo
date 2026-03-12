import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/common/Toast';
import { useEffect } from 'react';
import { initStorage, KEYS } from './utils/storage';
import { initialUsers, initialCourses, initialAssignments, initialSubmissions, initialAttendance, initialGrades, initialNotifications, initialTimetable, initialNotices, initialMaterials, initialFees, initialExams, initialMessages, initialLeave, initialLibrary, initialEvents, initialQuizzes, initialQuizResults, initialSettings, initialInfra } from './data/indianData';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import StudentsPage from './pages/admin/StudentsPage';
import TeachersPage from './pages/admin/TeachersPage';
import CoursesPage from './pages/admin/CoursesPage';
import AttendancePage from './pages/admin/AttendancePage';
import ReportsPage from './pages/admin/ReportsPage';
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import MyCoursesPage from './pages/faculty/MyCoursesPage';
import MarkAttendance from './pages/faculty/MarkAttendance';
import GradeAssignments from './pages/faculty/GradeAssignments';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentCourses from './pages/student/MyCoursesPage';
import AssignmentsPage from './pages/student/AssignmentsPage';
import StudentAttendance from './pages/student/AttendancePage';
import ResultsPage from './pages/student/ResultsPage';

// Common & New Pages
import ProfilePage from './pages/common/ProfilePage';
import TimetablePage from './pages/common/TimetablePage';
import NoticeBoard from './pages/common/NoticeBoard';
import CourseMaterials from './pages/common/CourseMaterials';
import EventCalendar from './pages/common/EventCalendar';
import LibraryPage from './pages/common/LibraryPage';
import ChatPage from './pages/common/ChatPage';
import LeaveManagement from './pages/common/LeaveManagement';
import FeeManagement from './pages/admin/FeeManagement';
import FeesPage from './pages/student/FeesPage';
import ExamsPage from './pages/student/ExamsPage';
import QuizManagement from './pages/faculty/QuizManagement';
import QuizBuilder from './pages/faculty/QuizBuilder';
import QuizList from './pages/student/QuizList';
import TakeQuiz from './pages/student/TakeQuiz';
import AttendanceAnalytics from './pages/faculty/AttendanceAnalytics';
import GradeBook from './pages/faculty/GradeBook';
import CommandCenter from './pages/admin/CommandCenter';
import FacultyManagement from './pages/admin/FacultyManagement';
import InfrastructureExams from './pages/admin/InfrastructureExams';
import RevenueIntelligence from './pages/admin/RevenueIntelligence';
import CourseDetail from './pages/student/CourseDetail';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/login" />;
  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  useEffect(() => {
    initStorage({
      [KEYS.USERS]: initialUsers,
      [KEYS.COURSES]: initialCourses,
      [KEYS.ASSIGNMENTS]: initialAssignments,
      [KEYS.SUBMISSIONS]: initialSubmissions,
      [KEYS.ATTENDANCE]: initialAttendance,
      [KEYS.GRADES]: initialGrades,
      [KEYS.NOTIFICATIONS]: initialNotifications,
      [KEYS.TIMETABLE]: initialTimetable,
      [KEYS.NOTICES]: initialNotices,
      [KEYS.MATERIALS]: initialMaterials,
      [KEYS.FEES]: initialFees,
      [KEYS.EXAMS]: initialExams,
      [KEYS.MESSAGES]: initialMessages,
      [KEYS.LEAVE]: initialLeave,
      [KEYS.LIBRARY]: initialLibrary,
      [KEYS.EVENTS]: initialEvents,
      [KEYS.QUIZZES]: initialQuizzes,
      [KEYS.QUIZ_RESULTS]: initialQuizResults,
      [KEYS.SETTINGS]: initialSettings,
      [KEYS.INFRA]: initialInfra,
    });
  }, []);

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to={`/${user.role}`} />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/students" element={<ProtectedRoute allowedRoles={['admin']}><StudentsPage /></ProtectedRoute>} />
      <Route path="/admin/teachers" element={<ProtectedRoute allowedRoles={['admin']}><TeachersPage /></ProtectedRoute>} />
      <Route path="/admin/courses" element={<ProtectedRoute allowedRoles={['admin']}><CoursesPage /></ProtectedRoute>} />
      <Route path="/admin/attendance" element={<ProtectedRoute allowedRoles={['admin']}><AttendancePage /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><ReportsPage /></ProtectedRoute>} />
      <Route path="/admin/profile" element={<ProtectedRoute allowedRoles={['admin']}><ProfilePage /></ProtectedRoute>} />
      <Route path="/admin/notices" element={<ProtectedRoute allowedRoles={['admin']}><NoticeBoard /></ProtectedRoute>} />
      <Route path="/admin/events" element={<ProtectedRoute allowedRoles={['admin']}><EventCalendar /></ProtectedRoute>} />
      <Route path="/admin/library" element={<ProtectedRoute allowedRoles={['admin']}><LibraryPage /></ProtectedRoute>} />
      <Route path="/admin/fees" element={<ProtectedRoute allowedRoles={['admin']}><FeeManagement /></ProtectedRoute>} />
      <Route path="/admin/command-center" element={<ProtectedRoute allowedRoles={['admin']}><CommandCenter /></ProtectedRoute>} />
      <Route path="/admin/faculty-management" element={<ProtectedRoute allowedRoles={['admin']}><FacultyManagement /></ProtectedRoute>} />
      <Route path="/admin/infrastructure" element={<ProtectedRoute allowedRoles={['admin']}><InfrastructureExams /></ProtectedRoute>} />
      <Route path="/admin/revenue" element={<ProtectedRoute allowedRoles={['admin']}><RevenueIntelligence /></ProtectedRoute>} />

      {/* Faculty Routes */}
      <Route path="/faculty" element={<ProtectedRoute allowedRoles={['faculty']}><FacultyDashboard /></ProtectedRoute>} />
      <Route path="/faculty/courses" element={<ProtectedRoute allowedRoles={['faculty']}><MyCoursesPage /></ProtectedRoute>} />
      <Route path="/faculty/attendance" element={<ProtectedRoute allowedRoles={['faculty']}><MarkAttendance /></ProtectedRoute>} />
      <Route path="/faculty/grades" element={<ProtectedRoute allowedRoles={['faculty']}><GradeAssignments /></ProtectedRoute>} />
      <Route path="/faculty/profile" element={<ProtectedRoute allowedRoles={['faculty']}><ProfilePage /></ProtectedRoute>} />
      <Route path="/faculty/timetable" element={<ProtectedRoute allowedRoles={['faculty']}><TimetablePage /></ProtectedRoute>} />
      <Route path="/faculty/notices" element={<ProtectedRoute allowedRoles={['faculty']}><NoticeBoard /></ProtectedRoute>} />
      <Route path="/faculty/materials" element={<ProtectedRoute allowedRoles={['faculty']}><CourseMaterials /></ProtectedRoute>} />
      <Route path="/faculty/leave" element={<ProtectedRoute allowedRoles={['faculty']}><LeaveManagement /></ProtectedRoute>} />
      <Route path="/faculty/chat" element={<ProtectedRoute allowedRoles={['faculty']}><ChatPage /></ProtectedRoute>} />
      <Route path="/faculty/quizzes" element={<ProtectedRoute allowedRoles={['faculty']}><QuizManagement /></ProtectedRoute>} />
      <Route path="/faculty/quizzes/create" element={<ProtectedRoute allowedRoles={['faculty']}><QuizBuilder /></ProtectedRoute>} />
      <Route path="/faculty/attendance/analytics" element={<ProtectedRoute allowedRoles={['faculty']}><AttendanceAnalytics /></ProtectedRoute>} />
      <Route path="/faculty/grades/summary" element={<ProtectedRoute allowedRoles={['faculty']}><GradeBook /></ProtectedRoute>} />

      {/* Student Routes */}
      <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/courses" element={<ProtectedRoute allowedRoles={['student']}><StudentCourses /></ProtectedRoute>} />
      <Route path="/student/courses/:id" element={<ProtectedRoute allowedRoles={['student']}><CourseDetail /></ProtectedRoute>} />
      <Route path="/student/assignments" element={<ProtectedRoute allowedRoles={['student']}><AssignmentsPage /></ProtectedRoute>} />
      <Route path="/student/attendance" element={<ProtectedRoute allowedRoles={['student']}><StudentAttendance /></ProtectedRoute>} />
      <Route path="/student/results" element={<ProtectedRoute allowedRoles={['student']}><ResultsPage /></ProtectedRoute>} />
      <Route path="/student/profile" element={<ProtectedRoute allowedRoles={['student']}><ProfilePage /></ProtectedRoute>} />
      <Route path="/student/timetable" element={<ProtectedRoute allowedRoles={['student']}><TimetablePage /></ProtectedRoute>} />
      <Route path="/student/notices" element={<ProtectedRoute allowedRoles={['student']}><NoticeBoard /></ProtectedRoute>} />
      <Route path="/student/materials" element={<ProtectedRoute allowedRoles={['student']}><CourseMaterials /></ProtectedRoute>} />
      <Route path="/student/exams" element={<ProtectedRoute allowedRoles={['student']}><ExamsPage /></ProtectedRoute>} />
      <Route path="/student/fees" element={<ProtectedRoute allowedRoles={['student']}><FeesPage /></ProtectedRoute>} />
      <Route path="/student/library" element={<ProtectedRoute allowedRoles={['student']}><LibraryPage /></ProtectedRoute>} />
      <Route path="/student/events" element={<ProtectedRoute allowedRoles={['student']}><EventCalendar /></ProtectedRoute>} />
      <Route path="/student/chat" element={<ProtectedRoute allowedRoles={['student']}><ChatPage /></ProtectedRoute>} />
      <Route path="/student/quizzes" element={<ProtectedRoute allowedRoles={['student']}><QuizList /></ProtectedRoute>} />
      <Route path="/student/quizzes/:id" element={<ProtectedRoute allowedRoles={['student']}><TakeQuiz /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to={user ? `/${user.role}` : '/login'} />} />
    </Routes>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
