import { useState } from 'react';

function StudentRegistration({ language = 'English' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    course: '',
    address: ''
  });

  const translations = {
    English: {
      tag: 'JOIN OUR INSTITUTION',
      title: 'Student Registration',
      desc: 'Register your details to begin your academic journey.',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      dob: 'Date of Birth',
      gender: 'Gender',
      course: 'Course',
      address: 'Address',
      enterName: 'Enter your full name',
      enterEmail: 'Enter your email',
      enterPhone: 'Enter phone number',
      selectGender: 'Select Gender',
      selectCourse: 'Select Course',
      enterAddress: 'Enter your complete address',
      male: 'Male',
      female: 'Female',
      other: 'Other',
      button: 'Register Student →',
      success: 'Student Registration Successful!'
    },
    Telugu: {
      tag: 'మా సంస్థలో చేరండి',
      title: 'విద్యార్థి నమోదు',
      desc: 'మీ విద్యా ప్రయాణాన్ని ప్రారంభించడానికి వివరాలను నమోదు చేయండి.',
      name: 'పూర్తి పేరు',
      email: 'ఇమెయిల్ చిరునామా',
      phone: 'ఫోన్ నంబర్',
      dob: 'పుట్టిన తేదీ',
      gender: 'లింగం',
      course: 'కోర్సు',
      address: 'చిరునామా',
      enterName: 'మీ పూర్తి పేరు నమోదు చేయండి',
      enterEmail: 'మీ ఇమెయిల్ నమోదు చేయండి',
      enterPhone: 'ఫోన్ నంబర్ నమోదు చేయండి',
      selectGender: 'లింగాన్ని ఎంచుకోండి',
      selectCourse: 'కోర్సును ఎంచుకోండి',
      enterAddress: 'మీ పూర్తి చిరునామా నమోదు చేయండి',
      male: 'పురుషుడు',
      female: 'స్త్రీ',
      other: 'ఇతర',
      button: 'విద్యార్థిని నమోదు చేయండి →',
      success: 'విద్యార్థి నమోదు విజయవంతమైంది!'
    },
    Tamil: {
      tag: 'எங்கள் நிறுவனத்தில் சேருங்கள்',
      title: 'மாணவர் பதிவு',
      desc: 'உங்கள் கல்விப் பயணத்தைத் தொடங்க விவரங்களைப் பதிவு செய்யுங்கள்.',
      name: 'முழு பெயர்',
      email: 'மின்னஞ்சல் முகவரி',
      phone: 'தொலைபேசி எண்',
      dob: 'பிறந்த தேதி',
      gender: 'பாலினம்',
      course: 'பாடநெறி',
      address: 'முகவரி',
      enterName: 'முழு பெயரை உள்ளிடவும்',
      enterEmail: 'மின்னஞ்சலை உள்ளிடவும்',
      enterPhone: 'தொலைபேசி எண்ணை உள்ளிடவும்',
      selectGender: 'பாலினத்தைத் தேர்ந்தெடுக்கவும்',
      selectCourse: 'பாடநெறியைத் தேர்ந்தெடுக்கவும்',
      enterAddress: 'முழு முகவரியை உள்ளிடவும்',
      male: 'ஆண்',
      female: 'பெண்',
      other: 'மற்றவை',
      button: 'மாணவரைப் பதிவு செய்யவும் →',
      success: 'மாணவர் பதிவு வெற்றிகரமாக முடிந்தது!'
    },
    Hindi: {
      tag: 'हमारे संस्थान से जुड़ें',
      title: 'छात्र पंजीकरण',
      desc: 'अपनी शैक्षणिक यात्रा शुरू करने के लिए विवरण दर्ज करें।',
      name: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फोन नंबर',
      dob: 'जन्म तिथि',
      gender: 'लिंग',
      course: 'पाठ्यक्रम',
      address: 'पता',
      enterName: 'अपना पूरा नाम दर्ज करें',
      enterEmail: 'अपना ईमेल दर्ज करें',
      enterPhone: 'फोन नंबर दर्ज करें',
      selectGender: 'लिंग चुनें',
      selectCourse: 'पाठ्यक्रम चुनें',
      enterAddress: 'अपना पूरा पता दर्ज करें',
      male: 'पुरुष',
      female: 'महिला',
      other: 'अन्य',
      button: 'छात्र पंजीकृत करें →',
      success: 'छात्र पंजीकरण सफल!'
    },
    Kannada: {
      tag: 'ನಮ್ಮ ಸಂಸ್ಥೆಗೆ ಸೇರಿ',
      title: 'ವಿದ್ಯಾರ್ಥಿ ನೋಂದಣಿ',
      desc: 'ನಿಮ್ಮ ಶೈಕ್ಷಣಿಕ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಲು ವಿವರಗಳನ್ನು ನೋಂದಾಯಿಸಿ.',
      name: 'ಪೂರ್ಣ ಹೆಸರು',
      email: 'ಇಮೇಲ್ ವಿಳಾಸ',
      phone: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ',
      dob: 'ಜನ್ಮ ದಿನಾಂಕ',
      gender: 'ಲಿಂಗ',
      course: 'ಕೋರ್ಸ್',
      address: 'ವಿಳಾಸ',
      enterName: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      enterEmail: 'ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ',
      enterPhone: 'ದೂರವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
      selectGender: 'ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      selectCourse: 'ಕೋರ್ಸ್ ಆಯ್ಕೆಮಾಡಿ',
      enterAddress: 'ನಿಮ್ಮ ಪೂರ್ಣ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ',
      male: 'ಪುರುಷ',
      female: 'ಮಹಿಳೆ',
      other: 'ಇತರೆ',
      button: 'ವಿದ್ಯಾರ್ಥಿಯನ್ನು ನೋಂದಾಯಿಸಿ →',
      success: 'ವಿದ್ಯಾರ್ಥಿ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!'
    },
    Malayalam: {
      tag: 'ഞങ്ങളുടെ സ്ഥാപനത്തിൽ ചേരുക',
      title: 'വിദ്യാർത്ഥി രജിസ്ട്രേഷൻ',
      desc: 'നിങ്ങളുടെ വിദ്യാഭ്യാസ യാത്ര ആരംഭിക്കാൻ വിവരങ്ങൾ രജിസ്റ്റർ ചെയ്യുക.',
      name: 'പൂർണ്ണ പേര്',
      email: 'ഇമെയിൽ വിലാസം',
      phone: 'ഫോൺ നമ്പർ',
      dob: 'ജനന തീയതി',
      gender: 'ലിംഗം',
      course: 'കോഴ്സ്',
      address: 'വിലാസം',
      enterName: 'പൂർണ്ണ പേര് നൽകുക',
      enterEmail: 'ഇമെയിൽ നൽകുക',
      enterPhone: 'ഫോൺ നമ്പർ നൽകുക',
      selectGender: 'ലിംഗം തിരഞ്ഞെടുക്കുക',
      selectCourse: 'കോഴ്സ് തിരഞ്ഞെടുക്കുക',
      enterAddress: 'പൂർണ്ണ വിലാസം നൽകുക',
      male: 'പുരുഷൻ',
      female: 'സ്ത്രീ',
      other: 'മറ്റുള്ളവ',
      button: 'വിദ്യാർത്ഥിയെ രജിസ്റ്റർ ചെയ്യുക →',
      success: 'വിദ്യാർത്ഥി രജിസ്ട്രേഷൻ വിജയകരമായി!'
    }
  };

  const t = translations[language] || translations.English;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const students = JSON.parse(localStorage.getItem('students') || '[]');

    const newStudent = {
      ...form,
      id: Date.now(),
      status: 'Pending'
    };

    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    window.dispatchEvent(new Event('studentsUpdated'));
    

    alert(t.success);

    setForm({
      name: '',
      email: '',
      phone: '',
      dob: '',
      gender: '',
      course: '',
      address: ''
    });
  };

  return (
    <div className="registration-page">
      <div className="registration-header">
        <span className="tag">{t.tag}</span>
        <h1>{t.title}</h1>
        <p>{t.desc}</p>
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-row">
          <div className="form-group">
            <label>{t.name}</label>
            <input name="name" value={form.name} onChange={handleChange}
              placeholder={t.enterName} required />
          </div>

          <div className="form-group">
            <label>{t.email}</label>
            <input type="email" name="email" value={form.email}
              onChange={handleChange} placeholder={t.enterEmail} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>{t.phone}</label>
            <input type="tel" name="phone" value={form.phone}
              onChange={handleChange} placeholder={t.enterPhone} required />
          </div>

          <div className="form-group">
            <label>{t.dob}</label>
            <input type="date" name="dob" value={form.dob}
              onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>{t.gender}</label>
            <select name="gender" value={form.gender}
              onChange={handleChange} required>
              <option value="">{t.selectGender}</option>
              <option value="Male">{t.male}</option>
              <option value="Female">{t.female}</option>
              <option value="Other">{t.other}</option>
            </select>
          </div>

          <div className="form-group">
            <label>{t.course}</label>
            <select name="course" value={form.course}
              onChange={handleChange} required>
              <option value="">{t.selectCourse}</option>
              <option>B.Tech</option>
              <option>MBA</option>
              <option>MCA</option>
              <option>B.Sc</option>
              <option>B.Com</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>{t.address}</label>
          <textarea name="address" value={form.address}
            onChange={handleChange} placeholder={t.enterAddress} required />
        </div>

        <button type="submit" className="register-submit-btn">
          {t.button}
        </button>
      </form>
    </div>
  );
}

export default StudentRegistration;