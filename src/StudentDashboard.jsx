import { useState, useEffect } from 'react';

function StudentDashboard() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState({});
  const [marks, setMarks] = useState({});
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    const loadDashboard = () => {
      setStudents(
        JSON.parse(localStorage.getItem('students') || '[]')
      );

      setFees(
        JSON.parse(localStorage.getItem('studentFees') || '{}')
      );

      setMarks(
        JSON.parse(localStorage.getItem('studentMarks') || '{}')
      );

      const allAttendance = Object.keys(localStorage)
        .filter((key) => key.startsWith('attendance-'))
        .map((key) =>
          JSON.parse(localStorage.getItem(key) || '{}')
        );

      setAttendance(
        Object.assign({}, ...allAttendance)
      );
    };

    loadDashboard();

    window.addEventListener('studentsUpdated', loadDashboard);

    return () => {
      window.removeEventListener('studentsUpdated', loadDashboard);
    };
  }, []);

  const activeStudents = students.filter(
    (student) => student.status === 'Active'
  ).length;

  const totalFees = students.reduce(
    (sum, student) =>
      sum + Number(fees[student.id]?.total || 0),
    0
  );

  const paidFees = students.reduce(
    (sum, student) =>
      sum + Number(fees[student.id]?.paid || 0),
    0
  );

  const pendingFees = totalFees - paidFees;

  const presentCount = Object.values(attendance).filter(
    (status) => status === 'Present'
  ).length;

  const passCount = students.filter((student) => {
    const subjects = {
      'B.Tech': ['Mathematics', 'Programming', 'DBMS', 'Computer Networks', 'Operating Systems'],
      MBA: ['Management Principles', 'Marketing', 'Finance', 'HR', 'Business Analytics'],
      MCA: ['C Programming', 'Java', 'Data Structures', 'DBMS', 'Computer Networks'],
      'B.Sc': ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'],
      'B.Com': ['Financial Accounting', 'Business Economics', 'Business Law', 'Taxation', 'Cost Accounting']
    };

    const studentSubjects = subjects[student.course] || [];
    const studentMarks = marks[student.id] || {};

    return studentSubjects.length > 0 &&
      studentSubjects.every(
        (subject) =>
          studentMarks[subject] !== undefined &&
          studentMarks[subject] !== ''
      ) &&
      studentSubjects.every(
        (subject) => Number(studentMarks[subject]) >= 35
      );
  }).length;

  const failCount = students.filter((student) => {
    const subjects = {
      'B.Tech': ['Mathematics', 'Programming', 'DBMS', 'Computer Networks', 'Operating Systems'],
      MBA: ['Management Principles', 'Marketing', 'Finance', 'HR', 'Business Analytics'],
      MCA: ['C Programming', 'Java', 'Data Structures', 'DBMS', 'Computer Networks'],
      'B.Sc': ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'],
      'B.Com': ['Financial Accounting', 'Business Economics', 'Business Law', 'Taxation', 'Cost Accounting']
    };

    const studentSubjects = subjects[student.course] || [];
    const studentMarks = marks[student.id] || {};

    return studentSubjects.some(
      (subject) =>
        studentMarks[subject] !== undefined &&
        studentMarks[subject] !== '' &&
        Number(studentMarks[subject]) < 35
    );
  }).length;

  const cards = [
    { title: 'Total Students', value: students.length, icon: '👨‍🎓', className: 'dashboard-blue' },
    { title: 'Active Students', value: activeStudents, icon: '✅', className: 'dashboard-green' },
    { title: 'Present Records', value: presentCount, icon: '📅', className: 'dashboard-purple' },
    { title: 'Total Fees', value: `₹${totalFees}`, icon: '💰', className: 'dashboard-blue' },
    { title: 'Fees Collected', value: `₹${paidFees}`, icon: '💵', className: 'dashboard-green' },
    { title: 'Pending Fees', value: `₹${pendingFees}`, icon: '⏳', className: 'dashboard-orange' },
    { title: 'Passed Students', value: passCount, icon: '🏆', className: 'dashboard-green' },
    { title: 'Failed Students', value: failCount, icon: '📊', className: 'dashboard-red' }
  ];

  return (
    <div className="student-dashboard">

      <h2>Student Dashboard</h2>
      <p className="dashboard-description">
        Overview of your institution's academic activities
      </p>

      <div className="dashboard-grid">

        {cards.map((card, index) => (
          <div className={`dashboard-card ${card.className}`} key={index}>
            <div className="dashboard-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.value}</p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default StudentDashboard;