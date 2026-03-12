// localStorage helper functions

const KEYS = {
  USERS: 'lms_users',
  STUDENTS: 'lms_students',
  COURSES: 'lms_courses',
  ASSIGNMENTS: 'lms_assignments',
  SUBMISSIONS: 'lms_submissions',
  ATTENDANCE: 'lms_attendance',
  GRADES: 'lms_grades',
  NOTIFICATIONS: 'lms_notifications',
  CURRENT_USER: 'lms_current_user',
  TIMETABLE: 'lms_timetable',
  NOTICES: 'lms_notices',
  MATERIALS: 'lms_materials',
  FEES: 'lms_fees',
  EXAMS: 'lms_exams',
  MESSAGES: 'lms_messages',
  LEAVE: 'lms_leave',
  LIBRARY: 'lms_library',
  EVENTS: 'lms_events',
  QUIZZES: 'lms_quizzes',
  QUIZ_RESULTS: 'lms_quiz_results',
  NOTICE_ACK: 'lms_notice_acks',
  SETTINGS: 'lms_settings',
  INFRA: 'lms_infra',
};

// Initialize storage with dummy data on first load
export const initStorage = (data) => {
  // Temporary migration for domain change
  const cachedUsers = localStorage.getItem(KEYS.USERS);
  if (cachedUsers && !cachedUsers.includes('@clg.edu.in')) {
    localStorage.clear();
  }

  Object.entries(data).forEach(([key, value]) => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  });
};

// Generic get/set/update/delete helpers
export const getItem = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
};

export const setItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const addItem = (key, newItem) => {
  const items = getItem(key);
  items.push(newItem);
  setItem(key, items);
  return items;
};

export const updateItem = (key, id, updates) => {
  const items = getItem(key);
  const updated = items.map(item => item.id === id ? { ...item, ...updates } : item);
  setItem(key, updated);
  return updated;
};

export const deleteItem = (key, id) => {
  const items = getItem(key).filter(item => item.id !== id);
  setItem(key, items);
  return items;
};

export const getCurrentUser = () => {
  try { return JSON.parse(localStorage.getItem(KEYS.CURRENT_USER)); }
  catch { return null; }
};

export const setCurrentUser = (user) => {
  localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
};

export const clearCurrentUser = () => {
  localStorage.removeItem(KEYS.CURRENT_USER);
};

export { KEYS };
