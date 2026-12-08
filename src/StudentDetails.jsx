
import { useState, useEffect } from 'react';

function StudentDetails({ language = 'English' }) {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    course: '',
    address: ''
  });

  // Load Students
  useEffect(() => {
    const loadStudents = () => {
      const savedStudents = JSON.parse(
        localStorage.getItem('students') || '[]'
      );
      setStudents(savedStudents);
    };

    loadStudents();

    window.addEventListener('studentsUpdated', loadStudents);

    return () => {
      window.removeEventListener('studentsUpdated', loadStudents);
    };
  }, []);

  // Edit Student
  const handleEdit = (student) => {
    setEditingStudent(student.id);

    setEditForm({
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      dob: student.dob || '',
      gender: student.gender || '',
      course: student.course || '',
      address: student.address || ''
    });
  };

  // Handle Form Changes
  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  // Update Student
  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedStudents = students.map((student) =>
      student.id === editingStudent
        ? { ...student, ...editForm }
        : student
    );

    localStorage.setItem('students', JSON.stringify(updatedStudents));
    setStudents(updatedStudents);
    setEditingStudent(null);

    window.dispatchEvent(new Event('studentsUpdated'));

    alert('Student details updated successfully!');
  };

  // Delete Student
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {
      const updatedStudents = students.filter(
        (student) => student.id !== id
      );

      localStorage.setItem('students', JSON.stringify(updatedStudents));
      setStudents(updatedStudents);

      window.dispatchEvent(new Event('studentsUpdated'));

      alert('Student deleted successfully!');
    }
  };

  // Languages
  const translations = {
    English: {
      title: 'Student Details',
      desc: 'Registered student information',
      id: 'ID',
      name: 'Student Name',
      course: 'Course',
      email: 'Email',
      status: 'Status',
      empty: 'No students registered yet.'
    },
    Telugu: {
      title: 'విద్యార్థి వివరాలు',
      desc: 'నమోదు చేసుకున్న విద్యార్థుల సమాచారం',
      id: 'ఐడి',
      name: 'విద్యార్థి పేరు',
      course: 'కోర్సు',
      email: 'ఇమెయిల్',
      status: 'స్థితి',
      empty: 'ఇంకా విద్యార్థులు నమోదు కాలేదు.'
    },
    Tamil: {
      title: 'மாணவர் விவரங்கள்',
      desc: 'பதிவு செய்யப்பட்ட மாணவர் தகவல்கள்',
      id: 'ஐடி',
      name: 'மாணவர் பெயர்',
      course: 'பாடநெறி',
      email: 'மின்னஞ்சல்',
      status: 'நிலை',
      empty: 'இதுவரை மாணவர்கள் பதிவு செய்யப்படவில்லை.'
    },
    Hindi: {
      title: 'छात्र विवरण',
      desc: 'पंजीकृत छात्र की जानकारी',
      id: 'आईडी',
      name: 'छात्र का नाम',
      course: 'पाठ्यक्रम',
      email: 'ईमेल',
      status: 'स्थिति',
      empty: 'अभी तक कोई छात्र पंजीकृत नहीं है।'
    },
    Kannada: {
      title: 'ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳು',
      desc: 'ನೋಂದಾಯಿತ ವಿದ್ಯಾರ್ಥಿಗಳ ಮಾಹಿತಿ',
      id: 'ಐಡಿ',
      name: 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು',
      course: 'ಕೋರ್ಸ್',
      email: 'ಇಮೇಲ್',
      status: 'ಸ್ಥಿತಿ',
      empty: 'ಇನ್ನೂ ಯಾವುದೇ ವಿದ್ಯಾರ್ಥಿಗಳು ನೋಂದಾಯಿಸಿಲ್ಲ.'
    },
    Malayalam: {
      title: 'വിദ്യാർത്ഥി വിവരങ്ങൾ',
      desc: 'രജിസ്റ്റർ ചെയ്ത വിദ്യാർത്ഥികളുടെ വിവരങ്ങൾ',
      id: 'ഐഡി',
      name: 'വിദ്യാർത്ഥിയുടെ പേര്',
      course: 'കോഴ്സ്',
      email: 'ഇമെയിൽ',
      status: 'നില',
      empty: 'ഇതുവരെ വിദ്യാർത്ഥികൾ രജിസ്റ്റർ ചെയ്തിട്ടില്ല.'
    }
  };

  const t = translations[language] || translations.English;

  // Search Students
  const filteredStudents = students.filter((student) =>
    (student.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (student.course || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (student.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="student-details">
      <h1>{t.title}</h1>
      <p>{t.desc}</p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name, course or email..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="student-search"
      />

      {/* Edit Form */}
      {editingStudent !== null && (
        <form onSubmit={handleUpdate} className="registration-form">
          <h2>Edit Student Details</h2>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                name="name"
                value={editForm.name}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={editForm.email}
                onChange={handleEditChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone Number</label>
              <input
                name="phone"
                value={editForm.phone}
                onChange={handleEditChange}
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <select
                name="course"
                value={editForm.course}
                onChange={handleEditChange}
                required
              >
                <option value="">Select Course</option>
                <option>B.Tech</option>
                <option>MBA</option>
                <option>MCA</option>
                <option>B.Sc</option>
                <option>B.Com</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={editForm.dob}
                onChange={handleEditChange}
              />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={editForm.gender}
                onChange={handleEditChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={editForm.address}
              onChange={handleEditChange}
            />
          </div>

          <button type="submit" className="register-submit-btn">
            Update Student
          </button>

          <button
            type="button"
            onClick={() => setEditingStudent(null)}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Student Table */}
      <table>
        <thead>
          <tr>
            <th>{t.id}</th>
            <th>{t.name}</th>
            <th>{t.course}</th>
            <th>{t.email}</th>
            <th>{t.status}</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>{student.email}</td>
                <td>{student.status}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(student)}
                  >
                    Edit ✏️
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete 🗑️
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">
                {students.length === 0
                  ? t.empty
                  : 'No matching students found.'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentDetails;
