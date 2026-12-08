import { useState, useEffect } from 'react';

function StudentMarks() {
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});

  const courseSubjects = {
    'B.Tech': [
      'Mathematics',
      'Programming',
      'DBMS',
      'Computer Networks',
      'Operating Systems'
    ],
    MBA: [
      'Management Principles',
      'Marketing',
      'Finance',
      'HR',
      'Business Analytics'
    ],
    MCA: [
      'C Programming',
      'Java',
      'Data Structures',
      'DBMS',
      'Computer Networks'
    ],
    'B.Sc': [
      'Mathematics',
      'Physics',
      'Chemistry',
      'Computer Science',
      'English'
    ],
    'B.Com': [
      'Financial Accounting',
      'Business Economics',
      'Business Law',
      'Taxation',
      'Cost Accounting'
    ]
  };

  useEffect(() => {
    setStudents(
      JSON.parse(localStorage.getItem('students') || '[]')
    );

    setMarks(
      JSON.parse(localStorage.getItem('studentMarks') || '{}')
    );
  }, []);

  const handleMarkChange = (studentId, subject, value) => {
    setMarks((previous) => ({
      ...previous,
      [studentId]: {
        ...previous[studentId],
        [subject]: value
      }
    }));
  };

  const getResult = (student) => {
    const subjects = courseSubjects[student.course];

    if (!subjects) return null;

    const studentMarks = marks[student.id];

    if (!studentMarks) return null;

    const values = subjects.map(
      (subject) => studentMarks[subject]
    );

    if (values.some((value) => value === undefined || value === '')) {
      return null;
    }

    const total = values.reduce(
      (sum, value) => sum + Number(value),
      0
    );

    const percentage = total / subjects.length;

    const result = values.every(
      (value) => Number(value) >= 35
    ) ? 'Pass' : 'Fail';

    const grade =
      percentage >= 90 ? 'A+' :
      percentage >= 80 ? 'A' :
      percentage >= 70 ? 'B' :
      percentage >= 60 ? 'C' :
      percentage >= 50 ? 'D' :
      percentage >= 35 ? 'E' : 'F';

    return { total, percentage, grade, result };
  };

  const saveMarks = () => {
    for (const student of students) {
      const subjects = courseSubjects[student.course] || [];

      for (const subject of subjects) {
        const value = marks[student.id]?.[subject];

        if (
          value !== undefined &&
          value !== '' &&
          (Number(value) < 0 || Number(value) > 100)
        ) {
          alert(`Please enter valid marks for ${student.name}.`);
          return;
        }
      }
    }

    localStorage.setItem('studentMarks', JSON.stringify(marks));

    alert('Student marks saved successfully!');
  };

  const completedResults = students
    .map((student) => getResult(student))
    .filter(Boolean);

  const passCount = completedResults.filter(
    (item) => item.result === 'Pass'
  ).length;

  const failCount = completedResults.filter(
    (item) => item.result === 'Fail'
  ).length;

  return (
    <div className="registration-page marks-page">

      <h2>Student Marks Management</h2>

      <div className="marks-summary">

        <div className="marks-card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>

        <div className="marks-card pass-card">
          <h3>Passed</h3>
          <p>{passCount}</p>
        </div>

        <div className="marks-card fail-card">
          <h3>Failed</h3>
          <p>{failCount}</p>
        </div>

      </div>

      {students.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (

        <>
          <div className="marks-table">

            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Course</th>
                  <th>Subjects & Marks</th>
                  <th>Total</th>
                  <th>Percentage</th>
                  <th>Grade</th>
                  <th>Result</th>
                </tr>
              </thead>

              <tbody>

                {students.map((student) => {
                  const subjects =
                    courseSubjects[student.course] || [];

                  const result = getResult(student);

                  return (
                    <tr key={student.id}>

                      <td>{student.name}</td>

                      <td>{student.course}</td>

                      <td>
                        <div className="course-subjects">

                          {subjects.map((subject) => (
                            <div
                              className="subject-input"
                              key={subject}
                            >
                              <label>{subject}</label>

                              <input
                                type="number"
                                min="0"
                                max="100"
                                placeholder="0-100"
                                value={
                                  marks[student.id]?.[subject] ?? ''
                                }
                                onChange={(e) =>
                                  handleMarkChange(
                                    student.id,
                                    subject,
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          ))}

                          {subjects.length === 0 && (
                            <span>Course subjects not available</span>
                          )}

                        </div>
                      </td>

                      <td>{result ? result.total : '-'}</td>

                      <td>
                        {result
                          ? `${result.percentage.toFixed(1)}%`
                          : '-'}
                      </td>

                      <td>{result ? result.grade : '-'}</td>

                      <td>{result ? result.result : 'Pending'}</td>

                    </tr>
                  );
                })}

              </tbody>
            </table>

          </div>

          <button
            type="button"
            className="register-submit-btn"
            onClick={saveMarks}
          >
            Save Student Marks
          </button>

        </>

      )}

    </div>
  );
}

export default StudentMarks;