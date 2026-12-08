import { useState, useEffect } from 'react';

function StudentAttendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [historyDates, setHistoryDates] = useState([]);
  const [selectedHistoryDate, setSelectedHistoryDate] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(
  new Date().toISOString().slice(0, 7)
);
  const [historyRecords, setHistoryRecords] = useState({});

  const today = new Date().toISOString().split('T')[0];

  const totalStudents = students.length;

  const presentCount = students.filter(
    (student) => attendance[student.id] === 'Present'
  ).length;

  const absentCount = students.filter(
    (student) => attendance[student.id] === 'Absent'
  ).length;

  const notMarkedCount = totalStudents - presentCount - absentCount;
  const monthlyDates = historyDates.filter((date) =>
  date.startsWith(selectedMonth)
);

const monthlyRecords = monthlyDates.map((date) =>
  JSON.parse(localStorage.getItem(`attendance-${date}`) || '{}')
);

const monthlyPresent = monthlyRecords.reduce(
  (total, record) =>
    total + Object.values(record).filter((status) => status === 'Present').length,
  0
);

const monthlyAbsent = monthlyRecords.reduce(
  (total, record) =>
    total + Object.values(record).filter((status) => status === 'Absent').length,
  0
);

const monthlyTotal = monthlyPresent + monthlyAbsent;

const attendancePercentage = monthlyTotal > 0
  ? ((monthlyPresent / monthlyTotal) * 100).toFixed(1)
  : 0;

  useEffect(() => {
    const loadStudents = () => {
      const savedStudents = JSON.parse(
        localStorage.getItem('students') || '[]'
      );
      setStudents(savedStudents);
    };

    loadStudents();

    window.addEventListener('studentsUpdated', loadStudents);

    const savedAttendance = JSON.parse(
      localStorage.getItem(`attendance-${today}`) || '{}'
    );

    setAttendance(savedAttendance);

    return () => {
      window.removeEventListener('studentsUpdated', loadStudents);
    };
  }, [today]);

  useEffect(() => {
    loadHistoryDates();
  }, []);

  const loadHistoryDates = () => {
    const dates = Object.keys(localStorage)
      .filter((key) => key.startsWith('attendance-'))
      .map((key) => key.replace('attendance-', ''))
      .sort()
      .reverse();

    setHistoryDates(dates);
  };

  const markAttendance = (id, status) => {
    setAttendance((previous) => ({
      ...previous,
      [id]: status
    }));
  };

  const saveAttendance = () => {
    localStorage.setItem(
      `attendance-${today}`,
      JSON.stringify(attendance)
    );

    loadHistoryDates();

    alert('Attendance saved successfully!');
  };

  const handleHistoryChange = (e) => {
    const date = e.target.value;

    setSelectedHistoryDate(date);

    const records = JSON.parse(
      localStorage.getItem(`attendance-${date}`) || '{}'
    );

    setHistoryRecords(records);
  };

  return (
    <div className="registration-page attendance-page">

      <h2>Student Attendance Management</h2>

      <p className="attendance-date">Date: {today}</p>

      {/* Attendance Summary */}

      <div className="attendance-summary">

        <div className="summary-card total-card">
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>

        <div className="summary-card present-card">
          <h3>Present</h3>
          <p>{presentCount}</p>
        </div>

        <div className="summary-card absent-card">
          <h3>Absent</h3>
          <p>{absentCount}</p>
        </div>

        <div className="summary-card pending-card">
          <h3>Not Marked</h3>
          <p>{notMarkedCount}</p>
        </div>

      </div>
      {/* Monthly Attendance Report */}

<div className="monthly-report">
  <h3>Monthly Attendance Report</h3>

  <label>Select Month: </label>

  <input
    type="month"
    value={selectedMonth}
    onChange={(e) => setSelectedMonth(e.target.value)}
  />

  <div className="monthly-summary">
    <div>
      <h4>Total Attendance</h4>
      <p>{monthlyTotal}</p>
    </div>

    <div>
      <h4>Present</h4>
      <p>{monthlyPresent}</p>
    </div>

    <div>
      <h4>Absent</h4>
      <p>{monthlyAbsent}</p>
    </div>

    <div>
      <h4>Attendance Percentage</h4>
      <p>{attendancePercentage}%</p>
    </div>
  </div>
</div>

      {/* Attendance History */}

      <div className="attendance-history">
        <h3>Attendance History</h3>

        <select
          value={selectedHistoryDate}
          onChange={handleHistoryChange}
        >
          <option value="">Select Previous Date</option>

          {historyDates.map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>
      </div>

      {/* Previous Attendance Records */}

      {selectedHistoryDate && (
        <div className="attendance-history-results">

          <h3>
            Attendance Records – {selectedHistoryDate}
          </h3>

          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>
                    {historyRecords[student.id] || 'Not Marked'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

      {/* Today's Attendance */}

      {students.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (
        <>
          <div className="attendance-table">

            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Course</th>
                  <th>Attendance Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.course}</td>

                    <td>
                      <div className="attendance-actions">

                        <button
                          type="button"
                          className="attendance-present"
                          onClick={() =>
                            markAttendance(student.id, 'Present')
                          }
                        >
                          Present
                        </button>

                        <button
                          type="button"
                          className="attendance-absent"
                          onClick={() =>
                            markAttendance(student.id, 'Absent')
                          }
                        >
                          Absent
                        </button>

                        <span
                          className={`attendance-status ${
                            attendance[student.id] === 'Present'
                              ? 'status-present'
                              : attendance[student.id] === 'Absent'
                              ? 'status-absent'
                              : 'status-pending'
                          }`}
                        >
                          {attendance[student.id] || 'Not Marked'}
                        </span>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>

          <button
            type="button"
            onClick={saveAttendance}
            className="register-submit-btn"
          >
            Save Attendance
          </button>
        </>
      )}

    </div>
  );
}

export default StudentAttendance;