import { useState, useEffect } from 'react';

function StudentFees() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState({});

  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem('students') || '[]'
    );

    setStudents(savedStudents);

    const savedFees = JSON.parse(
      localStorage.getItem('studentFees') || '{}'
    );

    setFees(savedFees);
  }, []);

  const totalFees = students.reduce(
    (total, student) =>
      total + Number(fees[student.id]?.total || 0),
    0
  );

  const paidFees = students.reduce(
    (total, student) =>
      total + Number(fees[student.id]?.paid || 0),
    0
  );

  const pendingFees = totalFees - paidFees;

  const handleFeeChange = (id, field, value) => {
    setFees((previous) => ({
      ...previous,
      [id]: {
        ...previous[id],
        [field]: value
      }
    }));
  };

  const saveFees = () => {
    for (const student of students) {
      const total = Number(fees[student.id]?.total || 0);
      const paid = Number(fees[student.id]?.paid || 0);

      if (total < 0 || paid < 0 || paid > total) {
        alert(`Please check fee details for ${student.name}.`);
        return;
      }
    }

    localStorage.setItem('studentFees', JSON.stringify(fees));

    alert('Fee details saved successfully!');
  };

  return (
    <div className="registration-page fees-page">

      <h2>Student Fees Management</h2>

      <div className="fees-summary">

        <div className="fee-card total-fees">
          <h3>Total Fees</h3>
          <p>₹{totalFees}</p>
        </div>

        <div className="fee-card paid-fees">
          <h3>Paid Fees</h3>
          <p>₹{paidFees}</p>
        </div>

        <div className="fee-card pending-fees">
          <h3>Pending Fees</h3>
          <p>₹{pendingFees}</p>
        </div>

      </div>

      {students.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (
        <>
          <div className="fees-table">

            <table>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Course</th>
                  <th>Total Fees (₹)</th>
                  <th>Paid Fees (₹)</th>
                  <th>Pending Fees (₹)</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => {
                  const total = Number(
                    fees[student.id]?.total || 0
                  );

                  const paid = Number(
                    fees[student.id]?.paid || 0
                  );

                  const pending = total - paid;

                  const status =
                    total === 0
                      ? 'Not Set'
                      : pending === 0
                      ? 'Paid'
                      : paid > 0
                      ? 'Partial'
                      : 'Pending';

                  return (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.course}</td>

                      <td>
                        <input
                          type="number"
                          min="0"
                          value={fees[student.id]?.total ?? ''}
                          onChange={(e) =>
                            handleFeeChange(
                              student.id,
                              'total',
                              e.target.value
                            )
                          }
                          placeholder="Total"
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          min="0"
                          value={fees[student.id]?.paid ?? ''}
                          onChange={(e) =>
                            handleFeeChange(
                              student.id,
                              'paid',
                              e.target.value
                            )
                          }
                          placeholder="Paid"
                        />
                      </td>

                      <td>₹{pending}</td>

                      <td>
                        <strong>{status}</strong>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

          </div>

          <button
            type="button"
            className="register-submit-btn"
            onClick={saveFees}
          >
            Save Fee Details
          </button>
        </>
      )}

    </div>
  );
}

export default StudentFees;