export const COLLEGE_NAME = "Clg LMS";
export const COLLEGE_SHORT = "CLG";
export const COLLEGE_LOCATION = "Mumbai, Maharashtra, India";
export const COLLEGE_TAGLINE = "Empowering Digital Education";
export const ACADEMIC_YEAR = "2024-25";

export const departments = [
  'Computer Science',
  'Information Technology',
  'Mechanical Engineering',
  'Electronics & Telecommunication',
  'Civil Engineering',
  'Electrical Engineering'
];

export const academicYears = [
  'First Year',
  'Second Year',
  'Third Year',
  'Final Year'
];

export const gradeScale = [
  { grade: 'O', label: 'Outstanding', minMarks: 90, points: 10 },
  { grade: 'A+', label: 'Excellent', minMarks: 80, points: 9 },
  { grade: 'A', label: 'Very Good', minMarks: 70, points: 8 },
  { grade: 'B+', label: 'Good', minMarks: 60, points: 7 },
  { grade: 'B', label: 'Above Average', minMarks: 50, points: 6 },
  { grade: 'C', label: 'Average', minMarks: 40, points: 5 },
  { grade: 'F', label: 'Fail', minMarks: 0, points: 0 },
];

// Mock Chart Data
export const weeklyAttendance = [
  { day: 'Mon', attendance: 85 },
  { day: 'Tue', attendance: 88 },
  { day: 'Wed', attendance: 92 },
  { day: 'Thu', attendance: 89 },
  { day: 'Fri', attendance: 84 },
  { day: 'Sat', attendance: 70 },
];

export const deptDistribution = [
  { name: 'Computer Science', value: 450, color: '#0f3460' },
  { name: 'Information Tech', value: 380, color: '#e94560' },
  { name: 'Mechanical', value: 320, color: '#f5a623' },
  { name: 'Electronics', value: 290, color: '#10b981' },
  { name: 'Civil', value: 210, color: '#6366f1' },
];

export const monthlyEnrollment = [
  { month: 'Jan', count: 120 },
  { month: 'Feb', count: 150 },
  { month: 'Mar', count: 180 },
  { month: 'Apr', count: 210 },
  { month: 'May', count: 250 },
  { month: 'Jun', count: 300 },
];

// Initial Users according to Login.jsx demo credentials
export const initialUsers = [
  { id: 'admin1', name: 'Dr. Vivek Agrawal', role: 'admin', email: 'admin@clg.edu.in', password: 'admin123', department: 'Administration', phone: '+91 98765 43210', address: 'Bandra Kurla Complex, Mumbai', dob: '15 Aug 1975' },
  { id: 'faculty1', name: 'Prof. Rajesh Sharma', role: 'faculty', email: 'rajesh@clg.edu.in', password: 'faculty123', department: 'Computer Science', phone: '+91 88776 65544', address: 'Powai, Mumbai', designation: 'Assistant Professor', qualification: 'Ph.D. in AI', experience: '12 Years', joinDate: '10 June 2012' },
  { id: 'faculty2', name: 'Dr. Sunita Kulkarni', role: 'faculty', email: 'sunita@clg.edu.in', password: 'faculty123', department: 'Computer Science', phone: '+91 77665 54433', address: 'Juhu, Mumbai', designation: 'HOD & Professor', qualification: 'Ph.D. in Cyber Security', experience: '18 Years', joinDate: '05 Jan 2008' },
  { id: 'student1', name: 'Aarav Patel', role: 'student', email: 'aarav@clg.edu.in', password: 'student123', department: 'Computer Science', rollNo: 'CS2024001', year: 'Second Year', attendance: 82, cgpa: 8.9, phone: '+91 99887 76655', address: 'Vile Parle, Mumbai', dob: '20 Oct 2005' },
  { id: 'student2', name: 'Ishita Khare', role: 'student', email: 'ishita@clg.edu.in', password: 'student123', department: 'Computer Science', rollNo: 'CS2024002', year: 'Second Year', attendance: 71, cgpa: 7.5, phone: '+91 99223 34455', address: 'Andheri West, Mumbai', dob: '12 Dec 2004' },
  { id: 'student3', name: 'Varun Sharma', role: 'student', email: 'varun@clg.edu.in', password: 'student123', department: 'Information Technology', rollNo: 'IT2024001', year: 'Second Year', attendance: 90, cgpa: 9.2, phone: '+91 88112 23344', address: 'Kandivali East, Mumbai', dob: '05 Mar 2005' },
];

export const initialCourses = [
  { 
    id: 'c1', 
    name: 'Data Structures & Algorithms', 
    code: 'CS301', 
    department: 'Computer Science', 
    facultyId: 'faculty1', 
    facultyName: 'Prof. Rajesh Sharma', 
    year: 'Second Year', 
    credits: 4, 
    schedule: 'Mon, Tue 9:00 AM', 
    room: 'L-101', 
    enrolled: 60, 
    maxStudents: 60, 
    description: 'Learn fundamental data structures and algorithmic complexity analysis.',
    curriculum: [
      {
        id: 'ch1',
        title: 'Module 1: Basic Data Structures',
        pdf: 'Module1_Full_Notes.pdf',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        lessons: [
          { id: 'l1', title: 'Array Representations and Sparse Matrices', duration: '25:00', pdf: 'Arrays_Sparse_Matrices.pdf', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
          { id: 'l2', title: 'Linked List Operations & Applications', duration: '35:00', pdf: 'Linked_Lists_Notes.pdf' },
          { id: 'l3', title: 'Circular and Doubly Linked Lists', duration: '30:00' }
        ],
        questionBank: [
          'Difference between Array and Linked List?',
          'How to detect a loop in a Linked List?',
          'Advantages of Doubly Linked List.'
        ]
      },
      {
        id: 'ch2',
        title: 'Module 2: Stacks and Queues',
        pdf: 'Module2_Full_Notes.pdf',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        lessons: [
          { id: 'l4', title: 'Stack Implementation using Arrays', duration: '20:00', pdf: 'Stack_Arrays.pdf' },
          { id: 'l5', title: 'Expression Evaluation using Stacks', duration: '40:00', pdf: 'Expression_Stacks.pdf' },
          { id: 'l6', title: 'Queue Variations: Circular & Priority', duration: '30:00', pdf: 'Queue_Variations.pdf' }
        ],
        questionBank: [
          'What is LIFO property?',
          'Applications of Priority Queues.',
          'Infix to Postfix conversion steps.'
        ]
      }
    ]
  },
  { 
    id: 'c2', 
    name: 'Database Management Systems', 
    code: 'CS302', 
    department: 'Computer Science', 
    facultyId: 'faculty1', 
    facultyName: 'Prof. Rajesh Sharma', 
    year: 'Second Year', 
    credits: 3, 
    schedule: 'Mon 10:00 AM, Wed 11:00 AM', 
    room: 'L-101', 
    enrolled: 58, 
    maxStudents: 60, 
    description: 'Relational databases, SQL, and normalization techniques.',
    curriculum: [
      {
        id: 'ch3',
        title: 'Module 1: Database Architecture',
        pdf: 'DBMS_Architecture_Main.pdf',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        lessons: [
          { id: 'l7', title: '3-Schema Architecture & Data Independence', duration: '15:00', pdf: 'Three_Schema_Arch.pdf' },
          { id: 'l8', title: 'ER Modeling and Constraints', duration: '45:00', pdf: 'ER_Modeling.pdf' }
        ],
        questionBank: [
          'What is Data Independence?',
          'Explain Weak Entity set with example.'
        ]
      }
    ]
  },
  { id: 'c3', name: 'Computer Networks', code: 'CS303', department: 'Computer Science', facultyId: 'faculty1', facultyName: 'Dr. Amit Verma', year: 'Third Year', credits: 4, schedule: 'Tue, Thu 11:00 AM', room: 'L-202', enrolled: 55, maxStudents: 60, description: 'OSI layers, protocols, and network security basics.' },
  { id: 'c4', name: 'Operating Systems', code: 'CS304', department: 'Computer Science', facultyId: 'faculty1', facultyName: 'Prof. Sneha Patil', year: 'Second Year', credits: 4, schedule: 'Wed, Fri 9:00 AM', room: 'L-102', enrolled: 59, maxStudents: 60, description: 'Process management, memory allocation, and file systems.' },
  { id: 'c5', name: 'Discrete Mathematics', code: 'CS101', department: 'Computer Science', facultyId: 'faculty1', facultyName: 'Dr. M. K. Jain', year: 'First Year', credits: 3, schedule: 'Mon, Wed 2:00 PM', room: 'L-001', enrolled: 120, maxStudents: 120, description: 'Logic, set theory, and graph theory foundations.' },
  { id: 'c6', name: 'Artificial Intelligence', code: 'CS401', department: 'Computer Science', facultyId: 'faculty2', facultyName: 'Dr. S. K. Gupta', year: 'Final Year', credits: 3, schedule: 'Mon, Thu 10:00 AM', room: 'Seminar Hall 1', enrolled: 45, maxStudents: 50, description: 'Search algorithms, neural networks, and expert systems.' },
];

export const initialAssignments = [
  { id: 'a1', title: 'Binary Search Tree Implementation', courseId: 'c1', dueDate: '2026-03-15', status: 'pending', facultyId: 'faculty1', courseName: 'Data Structures & Algorithms', submittedCount: 0, totalMarks: 100, description: 'Implement a BST with all core operations.' },
];

export const initialSubmissions = [
  { id: 's1', assignmentId: 'a1', studentId: 'student1', studentName: 'Aarav Patel', submittedOn: '2026-03-11 10:30 AM', file: 'bst_implementation.cpp', status: 'pending' }
];

export const initialAttendance = [
  { 
    id: 'att1', 
    date: '11/03/2026', 
    courseId: 'c1', 
    records: [
      { studentId: 'student1', status: 'present' },
      { studentId: 'student2', status: 'absent' },
    ],
    updatedAt: '2026-03-11 10:00:00'
  },
  { 
    id: 'att2', 
    date: '11/03/2026', 
    courseId: 'c2', 
    records: [
      { studentId: 'student3', status: 'present' },
    ],
    updatedAt: '2026-03-11 11:00:00'
  }
];

export const initialGrades = [
  { id: 'g1', studentId: 'student1', courseId: 'c1', grade: 'A+', marks: 88 },
  { id: 'g2', studentId: 'student3', courseId: 'c2', grade: 'O', marks: 95 },
];

export const initialNotifications = [
  { id: 'n1', title: 'Welcome to Clg LMS', message: 'The new semester portal is now live.', date: '2026-03-10', read: false },
  { id: 'n2', title: 'Fee Reminder', message: 'Please clear your semester fees by 20th March.', date: '2026-03-11', read: false },
];

export const initialTimetable = [
  { id: 'tt1', day: 'Monday', startTime: '09:00 AM', endTime: '10:00 AM', courseName: 'Data Structures', courseCode: 'CS301', room: 'L-101', facultyName: 'Prof. Rajesh Sharma', facultyId: 'faculty1', department: 'Computer Science', year: 'Second Year', color: '#0f3460' },
  { id: 'tt2', day: 'Monday', startTime: '10:00 AM', endTime: '11:00 AM', courseName: 'DBMS', courseCode: 'CS302', room: 'L-101', facultyName: 'Prof. Rajesh Sharma', facultyId: 'faculty1', department: 'Computer Science', year: 'Second Year', color: '#e94560' },
  { id: 'tt3', day: 'Tuesday', startTime: '09:00 AM', endTime: '10:00 AM', courseName: 'Data Structures', courseCode: 'CS301', room: 'L-101', facultyName: 'Prof. Rajesh Sharma', facultyId: 'faculty1', department: 'Computer Science', year: 'Second Year', color: '#0f3460' },
  { id: 'tt4', day: 'Wednesday', startTime: '11:00 AM', endTime: '12:00 PM', courseName: 'DBMS Lab', courseCode: 'CS302L', room: 'Lab-1', facultyName: 'Prof. Rajesh Sharma', facultyId: 'faculty1', department: 'Computer Science', year: 'Second Year', color: '#10b981' },
];

export const initialNotices = [
  { id: 'nt1', title: 'Mid-Sem Exam Dates', content: 'Exams start from 25th March.', date: '2026-03-11' }
];

export const initialMaterials = [
  { id: 'm1', title: 'DSA Lecture 1 Notes', courseId: 'c1', type: 'pdf', facultyId: 'faculty1', courseName: 'Data Structures & Algorithms' }
];

export const initialFees = [
  { 
    id: 'f1', studentId: 'student1', totalFee: 85000, paidAmount: 60000, dueAmount: 25000, 
    status: 'partial', semester: 'Semester IV', tuitionFee: 65000, examFee: 5000, libraryFee: 5000, labFee: 10000,
    receiptNo: 'REC89231', paidDate: '10 Feb 2024'
  },
  { 
    id: 'f2', studentId: 'student2', totalFee: 85000, paidAmount: 85000, dueAmount: 0, 
    status: 'paid', semester: 'Semester IV', tuitionFee: 65000, examFee: 5000, libraryFee: 5000, labFee: 10000,
    receiptNo: 'REC89232', paidDate: '12 Feb 2024'
  }
];

export const initialExams = [
  { id: 'e1', subjectName: 'Data Structures', subjectCode: 'CS301', date: '2026-03-25', time: '10:00 AM', hall: 'L-101', type: 'Theory', seats: 'B-12', invigilator: 'Prof. K. Verma', maxMarks: 100 }
];

export const initialMessages = [
  { id: 'm1', senderId: 'faculty1', receiverId: 'student1', text: 'Please submit your DSA assignment by today evening.', time: '10:15 AM', date: '2026-03-11' },
  { id: 'm2', senderId: 'student1', receiverId: 'faculty1', text: 'Yes sir, I am almost done with it.', time: '11:00 AM', date: '2026-03-11' }
];

export const initialLeave = [
  { id: 'lv1', facultyId: 'faculty1', facultyName: 'Prof. Rajesh Sharma', type: 'Sick Leave', startDate: '2026-03-15', endDate: '2026-03-16', reason: 'Fever and cold', status: 'pending', submittedAt: '2026-03-11' },
];

export const initialGradesList = [
  { id: 'gr1', studentId: 'student1', courseId: 'c1', grade: 'A', marks: 85, comments: 'Good work!' }
];
export const initialLibrary = [
  { 
    id: 'lb1', title: 'Data Structures & Algorithms in C++', author: 'Robert Lafore', 
    category: 'Computer Science', copies: 12, available: 8, shelf: '4A',
    issuedTo: [
      { studentId: 'student1', dueDate: '25 Mar 2026', returned: false }
    ]
  },
  { 
    id: 'lb2', title: 'Database System Concepts', author: 'Silberschatz', 
    category: 'Information Tech', copies: 10, available: 5, shelf: '3B',
    issuedTo: []
  },
  { 
    id: 'lb3', title: 'The C Programming Language', author: 'Kernighan & Ritchie', 
    category: 'Computer Science', copies: 15, available: 2, shelf: '4A',
    issuedTo: [
      { studentId: 'student1', dueDate: '15 Mar 2026', returned: false },
      { studentId: 'student2', dueDate: '18 Mar 2026', returned: false }
    ]
  },
  { 
    id: 'lb4', title: 'Computer Networks', author: 'Andrew S. Tanenbaum', 
    category: 'Computer Science', copies: 8, available: 0, shelf: '4C',
    issuedTo: [
      { studentId: 'student3', dueDate: '20 Mar 2026', returned: false }
    ]
  },
  { 
    id: 'lb5', title: 'Operating Systems - Internals', author: 'William Stallings', 
    category: 'Computer Science', copies: 6, available: 4, shelf: '4B',
    issuedTo: []
  },
  { 
    id: 'lb6', title: 'Design Patterns (E-Book)', author: 'Erich Gamma', 
    category: 'Digital Resource', copies: 999, available: 999, shelf: 'Online',
    type: 'pdf', downloadUrl: '#',
    issuedTo: []
  },
  { 
    id: 'lb7', title: 'Clean Code (E-Book)', author: 'Robert C. Martin', 
    category: 'Digital Resource', copies: 999, available: 999, shelf: 'Online',
    type: 'pdf', downloadUrl: '#',
    issuedTo: []
  }
];
export const initialEvents = [
  { id: 'ev1', title: 'Tech Fest 2026', date: '15/03/2026', venue: 'Main Auditorium', color: '#6366f1', type: 'Event' },
  { id: 'ev2', title: 'Mid-Term Exam Starts', date: '20/03/2026', venue: 'Respective Classrooms', color: '#ef4444', type: 'Academic' },
  { id: 'ev3', title: 'Holi Holiday', date: '14/03/2026', venue: 'Campus Wide', color: '#f59e0b', type: 'Holiday' },
  { id: 'ev4', title: 'Placement Drive', date: '11/03/2026', venue: 'Placement Cell', color: '#10b981', type: 'Career' },
  { id: 'ev5', title: 'Yoga Workshop', date: '12/03/2026', venue: 'Sports Ground', color: '#ec4899', type: 'Workshop' },
  { id: 'ev6', title: 'Guest Lecture: AI', date: '18/03/2026', venue: 'Hall B-2', color: '#8b5cf6', type: 'Academic' }
];
export const initialSettings = {
  collegeName: "Clg LMS",
  collegeShort: "CLG",
  location: "Mumbai, Maharashtra, India",
  tagline: "Empowering Digital Education",
  academicYear: "2024-25",
  logo: "https://via.placeholder.com/150",
  departments: [
    { name: 'Computer Science', hod: 'Dr. Vivek Agrawal', established: '1995' },
    { name: 'Information Technology', hod: 'Dr. Sunita Kulkarni', established: '2001' },
    { name: 'Mechanical Engineering', hod: 'Prof. Amit Sharma', established: '1995' }
  ]
};

export const initialInfra = [
  { id: 'h1', name: 'Main Auditorium', type: 'Hall', capacity: 500, status: 'available' },
  { id: 'h2', name: 'Seminar Hall 1', type: 'Hall', capacity: 100, status: 'booked', bookedBy: 'faculty1' },
  { id: 'l1', name: 'Computer Lab 1', type: 'Lab', capacity: 60, status: 'available' },
];

export const initialQuizzes = [
  { id: 'q1', title: 'Data Structures MCQ 1', courseId: 'c1', courseName: 'Data Structures', totalQuestions: 10, duration: 15, status: 'active', facultyId: 'faculty1' },
  { id: 'q2', title: 'DBMS Normalization Quiz', courseId: 'c2', courseName: 'Database Management', totalQuestions: 20, duration: 30, status: 'upcoming', facultyId: 'faculty1' }
];

export const initialQuizResults = [
  { id: 'qr1', quizId: 'q1', studentId: 'student1', score: 80, total: 100, date: '2026-03-10' },
  { id: 'qr2', quizId: 'q1', studentId: 'student3', score: 90, total: 100, date: '2026-03-10' }
];

const indianData = {
  COLLEGE_NAME,
  COLLEGE_SHORT,
  COLLEGE_LOCATION,
  COLLEGE_TAGLINE,
  ACADEMIC_YEAR,
  departments,
  academicYears,
  gradeScale,
  weeklyAttendance,
  deptDistribution,
  monthlyEnrollment,
};

export default indianData;
