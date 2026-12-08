import Login from './Login';
import StudentAttendance from './StudentAttendance';
import StudentDashboard from './StudentDashboard';
import StudentMarks from './StudentMarks';
import StudentFees from './StudentFees';
import { useState, useEffect } from 'react';
import './App.css';
import StudentRegistration from './StudentRegistration';
import StudentDetails from './StudentDetails';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

 
  
  const [showLanguages, setShowLanguages] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = [
    'Telugu', 'English', 'Tamil', 'Hindi', 'Kannada', 'Malayalam'
  ];

  const translations = {
    English: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      contact: 'Contact',
      registration: 'Student Registration',
      details: 'Student Details',
      heroTag: 'SMART EDUCATION MANAGEMENT',
      heroTitle: 'Manage Your Institution',
      heroSubtitle: 'Smarter & Better',
      heroDesc: 'A complete student management platform for admissions, attendance, fees, examinations and academic reports.',
      explore: 'Explore Services →',
      learn: 'Learn More',
      stats: ['Student Registration', 'Attendance Tracking', 'Fee Management', 'Academic Reports'],
      aboutTag: 'ABOUT OUR PLATFORM',
      aboutTitle: 'Everything Your Institution Needs',
      aboutDesc: 'Smart Admission simplifies educational administration through one centralized platform. Manage student information, admissions, attendance, fees and academic performance.',
      serviceTag: 'OUR SERVICES',
      serviceTitle: 'Explore Our Management Modules',
      serviceDesc: 'Powerful tools to manage your institution efficiently.',
      featureTitles: ['Student Management', 'Attendance Management', 'Fee Management', 'Marks Management', 'Admission Management', 'Reports & Analytics'],
      featureDescs: [
        'Register students and manage their academic information.',
        'Track daily attendance and monitor student presence.',
        'Manage student fees, payments and pending balances.',
        'Record examination marks and track performance.',
        'Manage applications and admission status.',
        'View reports and understand academic performance.'
      ],
      more: 'Explore More →',
      ctaTitle: 'Ready to Manage Your Institution?',
      ctaDesc: 'Get started with Smart Admission today.',
      login: 'Admin Login →',
      footerDesc: 'Smart Student & Institution Management System',
      email: 'Email:'
    },

    Telugu: {
      home: 'హోమ్',
      about: 'మా గురించి',
      services: 'సేవలు',
      contact: 'సంప్రదించండి',
      registration: 'విద్యార్థి నమోదు',
      details: 'విద్యార్థి వివరాలు',
      heroTag: 'స్మార్ట్ ఎడ్యుకేషన్ మేనేజ్‌మెంట్',
      heroTitle: 'మీ విద్యాసంస్థను నిర్వహించండి',
      heroSubtitle: 'మరింత సులభంగా & మెరుగ్గా',
      heroDesc: 'అడ్మిషన్లు, హాజరు, ఫీజులు, పరీక్షలు మరియు విద్యా నివేదికల కోసం పూర్తి విద్యార్థి నిర్వహణ వేదిక.',
      explore: 'సేవలను చూడండి →',
      learn: 'మరింత తెలుసుకోండి',
      stats: ['విద్యార్థి నమోదు', 'హాజరు ట్రాకింగ్', 'ఫీజుల నిర్వహణ', 'విద్యా నివేదికలు'],
      aboutTag: 'మా ప్లాట్‌ఫారమ్ గురించి',
      aboutTitle: 'మీ విద్యాసంస్థకు కావలసిన అన్ని సదుపాయాలు',
      aboutDesc: 'స్మార్ట్ అడ్మిషన్ ద్వారా విద్యార్థుల వివరాలు, అడ్మిషన్లు, హాజరు, ఫీజులు మరియు విద్యా ప్రతిభను ఒకే వేదికపై నిర్వహించవచ్చు.',
      serviceTag: 'మా సేవలు',
      serviceTitle: 'మా నిర్వహణ విభాగాలను చూడండి',
      serviceDesc: 'మీ విద్యాసంస్థను సమర్థవంతంగా నిర్వహించడానికి ఉపయోగకరమైన సాధనాలు.',
      featureTitles: ['విద్యార్థుల నిర్వహణ', 'హాజరు నిర్వహణ', 'ఫీజుల నిర్వహణ', 'మార్కుల నిర్వహణ', 'అడ్మిషన్ల నిర్వహణ', 'నివేదికలు & విశ్లేషణ'],
      featureDescs: ['విద్యార్థులను నమోదు చేసి వారి వివరాలను నిర్వహించండి.', 'రోజువారీ హాజరును నమోదు చేయండి.', 'ఫీజులు మరియు చెల్లింపులను నిర్వహించండి.', 'పరీక్షల మార్కులను నమోదు చేయండి.', 'అడ్మిషన్ దరఖాస్తులను నిర్వహించండి.', 'విద్యా నివేదికలను చూడండి.'],
      more: 'మరింత చూడండి →',
      ctaTitle: 'మీ విద్యాసంస్థను నిర్వహించడానికి సిద్ధంగా ఉన్నారా?',
      ctaDesc: 'ఈరోజే స్మార్ట్ అడ్మిషన్ ప్రారంభించండి.',
      login: 'అడ్మిన్ లాగిన్ →',
      footerDesc: 'స్మార్ట్ విద్యార్థి మరియు విద్యాసంస్థ నిర్వహణ వ్యవస్థ',
      email: 'ఈమెయిల్:'
    },

    Tamil: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      contact: 'தொடர்பு',
      registration: 'மாணவர் பதிவு',
      details: 'மாணவர் விவரங்கள்',
      heroTag: 'ஸ்மார்ட் கல்வி மேலாண்மை',
      heroTitle: 'உங்கள் கல்வி நிறுவனத்தை நிர்வகிக்கவும்',
      heroSubtitle: 'சிறப்பாகவும் எளிதாகவும்',
      heroDesc: 'சேர்க்கை, வருகைப்பதிவு, கட்டணம், தேர்வுகள் மற்றும் கல்வி அறிக்கைகளுக்கான முழுமையான தளம்.',
      explore: 'சேவைகளைப் பார்க்கவும் →',
      learn: 'மேலும் அறிக',
      stats: ['மாணவர் பதிவு', 'வருகைப்பதிவு', 'கட்டண மேலாண்மை', 'கல்வி அறிக்கைகள்'],
      aboutTag: 'எங்கள் தளத்தைப் பற்றி',
      aboutTitle: 'உங்கள் நிறுவனத்திற்குத் தேவையான அனைத்தும்',
      aboutDesc: 'மாணவர் விவரங்கள், சேர்க்கை, வருகைப்பதிவு, கட்டணம் மற்றும் கல்வி செயல்திறனை ஒரே இடத்தில் நிர்வகிக்கலாம்.',
      serviceTag: 'எங்கள் சேவைகள்',
      serviceTitle: 'எங்கள் மேலாண்மை தொகுதிகளைப் பாருங்கள்',
      serviceDesc: 'உங்கள் நிறுவனத்தை திறமையாக நிர்வகிக்க உதவும் கருவிகள்.',
      featureTitles: ['மாணவர் மேலாண்மை', 'வருகைப்பதிவு மேலாண்மை', 'கட்டண மேலாண்மை', 'மதிப்பெண் மேலாண்மை', 'சேர்க்கை மேலாண்மை', 'அறிக்கைகள் மற்றும் பகுப்பாய்வு'],
      featureDescs: ['மாணவர்களைப் பதிவு செய்து விவரங்களை நிர்வகிக்கவும்.', 'தினசரி வருகையை கண்காணிக்கவும்.', 'கட்டணம் மற்றும் செலுத்துதல்களை நிர்வகிக்கவும்.', 'தேர்வு மதிப்பெண்களைப் பதிவு செய்யவும்.', 'சேர்க்கை விண்ணப்பங்களை நிர்வகிக்கவும்.', 'கல்வி அறிக்கைகளைப் பார்க்கவும்.'],
      more: 'மேலும் பார்க்கவும் →',
      ctaTitle: 'உங்கள் நிறுவனத்தை நிர்வகிக்கத் தயாரா?',
      ctaDesc: 'இன்றே ஸ்மார்ட் அட்மிஷனைத் தொடங்குங்கள்.',
      login: 'நிர்வாகி உள்நுழைவு →',
      footerDesc: 'ஸ்மார்ட் மாணவர் மற்றும் கல்வி நிறுவனம் மேலாண்மை அமைப்பு',
      email: 'மின்னஞ்சல்:'
    },

    Hindi: {
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएँ',
      contact: 'संपर्क करें',
      registration: 'छात्र पंजीकरण',
      details: 'छात्र विवरण',
      heroTag: 'स्मार्ट शिक्षा प्रबंधन',
      heroTitle: 'अपने संस्थान का प्रबंधन करें',
      heroSubtitle: 'बेहतर और आसान तरीके से',
      heroDesc: 'प्रवेश, उपस्थिति, फीस, परीक्षाओं और शैक्षणिक रिपोर्ट के लिए एक संपूर्ण छात्र प्रबंधन प्लेटफॉर्म।',
      explore: 'सेवाएँ देखें →',
      learn: 'और जानें',
      stats: ['छात्र पंजीकरण', 'उपस्थिति ट्रैकिंग', 'फीस प्रबंधन', 'शैक्षणिक रिपोर्ट'],
      aboutTag: 'हमारे प्लेटफॉर्म के बारे में',
      aboutTitle: 'आपके संस्थान की हर ज़रूरत',
      aboutDesc: 'छात्रों की जानकारी, प्रवेश, उपस्थिति, फीस और शैक्षणिक प्रदर्शन को एक ही प्लेटफॉर्म पर प्रबंधित करें।',
      serviceTag: 'हमारी सेवाएँ',
      serviceTitle: 'हमारे प्रबंधन मॉड्यूल देखें',
      serviceDesc: 'आपके संस्थान को कुशलतापूर्वक प्रबंधित करने के लिए उपयोगी उपकरण।',
      featureTitles: ['छात्र प्रबंधन', 'उपस्थिति प्रबंधन', 'फीस प्रबंधन', 'अंक प्रबंधन', 'प्रवेश प्रबंधन', 'रिपोर्ट और विश्लेषण'],
      featureDescs: ['छात्रों का पंजीकरण और जानकारी प्रबंधित करें।', 'दैनिक उपस्थिति दर्ज करें।', 'फीस और भुगतान प्रबंधित करें।', 'परीक्षा के अंक दर्ज करें।', 'प्रवेश आवेदनों का प्रबंधन करें।', 'शैक्षणिक रिपोर्ट देखें।'],
      more: 'और देखें →',
      ctaTitle: 'क्या आप अपने संस्थान का प्रबंधन करने के लिए तैयार हैं?',
      ctaDesc: 'आज ही स्मार्ट एडमिशन शुरू करें।',
      login: 'एडमिन लॉगिन →',
      footerDesc: 'स्मार्ट छात्र और संस्थान प्रबंधन प्रणाली',
      email: 'ईमेल:'
    },

    Kannada: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      services: 'ಸೇವೆಗಳು',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      registration: 'ವಿದ್ಯಾರ್ಥಿ ನೋಂದಣಿ',
      details: 'ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳು',
      heroTag: 'ಸ್ಮಾರ್ಟ್ ಶಿಕ್ಷಣ ನಿರ್ವಹಣೆ',
      heroTitle: 'ನಿಮ್ಮ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಯನ್ನು ನಿರ್ವಹಿಸಿ',
      heroSubtitle: 'ಉತ್ತಮವಾಗಿ ಮತ್ತು ಸುಲಭವಾಗಿ',
      heroDesc: 'ಪ್ರವೇಶ, ಹಾಜರಾತಿ, ಶುಲ್ಕ, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ವರದಿಗಳಿಗಾಗಿ ಸಂಪೂರ್ಣ ವೇದಿಕೆ.',
      explore: 'ಸೇವೆಗಳನ್ನು ನೋಡಿ →',
      learn: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
      stats: ['ವಿದ್ಯಾರ್ಥಿ ನೋಂದಣಿ', 'ಹಾಜರಾತಿ', 'ಶುಲ್ಕ ನಿರ್ವಹಣೆ', 'ಶೈಕ್ಷಣಿಕ ವರದಿಗಳು'],
      aboutTag: 'ನಮ್ಮ ವೇದಿಕೆಯ ಬಗ್ಗೆ',
      aboutTitle: 'ನಿಮ್ಮ ಸಂಸ್ಥೆಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ',
      aboutDesc: 'ವಿದ್ಯಾರ್ಥಿಗಳ ಮಾಹಿತಿ, ಪ್ರವೇಶ, ಹಾಜರಾತಿ, ಶುಲ್ಕ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಾಧನೆಯನ್ನು ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ನಿರ್ವಹಿಸಿ.',
      serviceTag: 'ನಮ್ಮ ಸೇವೆಗಳು',
      serviceTitle: 'ನಮ್ಮ ನಿರ್ವಹಣಾ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ',
      serviceDesc: 'ನಿಮ್ಮ ಸಂಸ್ಥೆಯನ್ನು ಪರಿಣಾಮಕಾರಿಯಾಗಿ ನಿರ್ವಹಿಸಲು ಉಪಯುಕ್ತ ಸಾಧನಗಳು.',
      featureTitles: ['ವಿದ್ಯಾರ್ಥಿ ನಿರ್ವಹಣೆ', 'ಹಾಜರಾತಿ ನಿರ್ವಹಣೆ', 'ಶುಲ್ಕ ನಿರ್ವಹಣೆ', 'ಅಂಕಗಳ ನಿರ್ವಹಣೆ', 'ಪ್ರವೇಶ ನಿರ್ವಹಣೆ', 'ವರದಿಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ'],
      featureDescs: ['ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ನೋಂದಾಯಿಸಿ ಮತ್ತು ವಿವರಗಳನ್ನು ನಿರ್ವಹಿಸಿ.', 'ದೈನಂದಿನ ಹಾಜರಾತಿ ದಾಖಲಿಸಿ.', 'ಶುಲ್ಕ ಮತ್ತು ಪಾವತಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ.', 'ಪರೀಕ್ಷೆಯ ಅಂಕಗಳನ್ನು ದಾಖಲಿಸಿ.', 'ಪ್ರವೇಶ ಅರ್ಜಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ.', 'ಶೈಕ್ಷಣಿಕ ವರದಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ.'],
      more: 'ಇನ್ನಷ್ಟು ನೋಡಿ →',
      ctaTitle: 'ನಿಮ್ಮ ಸಂಸ್ಥೆಯನ್ನು ನಿರ್ವಹಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      ctaDesc: 'ಇಂದೇ ಸ್ಮಾರ್ಟ್ ಅಡ್ಮಿಷನ್ ಪ್ರಾರಂಭಿಸಿ.',
      login: 'ನಿರ್ವಾಹಕ ಲಾಗಿನ್ →',
      footerDesc: 'ಸ್ಮಾರ್ಟ್ ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಸಂಸ್ಥೆ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆ',
      email: 'ಇಮೇಲ್:'
    },

    Malayalam: {
      home: 'ഹോം',
      about: 'ഞങ്ങളെക്കുറിച്ച്',
      services: 'സേവനങ്ങൾ',
      contact: 'ബന്ധപ്പെടുക',
      registration: 'വിദ്യാർത്ഥി രജിസ്ട്രേഷൻ',
      details: 'വിദ്യാർത്ഥി വിവരങ്ങൾ',
      heroTag: 'സ്മാർട്ട് വിദ്യാഭ്യാസ മാനേജ്മെന്റ്',
      heroTitle: 'നിങ്ങളുടെ വിദ്യാഭ്യാസ സ്ഥാപനം നിയന്ത്രിക്കുക',
      heroSubtitle: 'കൂടുതൽ മികച്ചതും എളുപ്പത്തിലും',
      heroDesc: 'അഡ്മിഷൻ, ഹാജർ, ഫീസ്, പരീക്ഷകൾ, അക്കാദമിക് റിപ്പോർട്ടുകൾ എന്നിവയ്ക്കുള്ള സമ്പൂർണ്ണ പ്ലാറ്റ്ഫോം.',
      explore: 'സേവനങ്ങൾ കാണുക →',
      learn: 'കൂടുതൽ അറിയുക',
      stats: ['വിദ്യാർത്ഥി രജിസ്ട്രേഷൻ', 'ഹാജർ നിരീക്ഷണം', 'ഫീസ് മാനേജ്മെന്റ്', 'അക്കാദമിക് റിപ്പോർട്ടുകൾ'],
      aboutTag: 'ഞങ്ങളുടെ പ്ലാറ്റ്ഫോമിനെക്കുറിച്ച്',
      aboutTitle: 'നിങ്ങളുടെ സ്ഥാപനത്തിന് ആവശ്യമായ എല്ലാം',
      aboutDesc: 'വിദ്യാർത്ഥികളുടെ വിവരങ്ങൾ, അഡ്മിഷൻ, ഹാജർ, ഫീസ്, അക്കാദമിക് പ്രകടനം എന്നിവ ഒരിടത്ത് നിയന്ത്രിക്കുക.',
      serviceTag: 'ഞങ്ങളുടെ സേവനങ്ങൾ',
      serviceTitle: 'ഞങ്ങളുടെ മാനേജ്മെന്റ് വിഭാഗങ്ങൾ കാണുക',
      serviceDesc: 'നിങ്ങളുടെ സ്ഥാപനം കാര്യക്ഷമമായി നിയന്ത്രിക്കാനുള്ള ഉപകരണങ്ങൾ.',
      featureTitles: ['വിദ്യാർത്ഥി മാനേജ്മെന്റ്', 'ഹാജർ മാനേജ്മെന്റ്', 'ഫീസ് മാനേജ്മെന്റ്', 'മാർക്ക് മാനേജ്മെന്റ്', 'അഡ്മിഷൻ മാനേജ്മെന്റ്', 'റിപ്പോർട്ടുകളും വിശകലനവും'],
      featureDescs: ['വിദ്യാർത്ഥികളെ രജിസ്റ്റർ ചെയ്ത് വിവരങ്ങൾ നിയന്ത്രിക്കുക.', 'ദൈനംദിന ഹാജർ രേഖപ്പെടുത്തുക.', 'ഫീസും പേയ്‌മെന്റുകളും നിയന്ത്രിക്കുക.', 'പരീക്ഷാ മാർക്കുകൾ രേഖപ്പെടുത്തുക.', 'അഡ്മിഷൻ അപേക്ഷകൾ നിയന്ത്രിക്കുക.', 'അക്കാദമിക് റിപ്പോർട്ടുകൾ കാണുക.'],
      more: 'കൂടുതൽ കാണുക →',
      ctaTitle: 'നിങ്ങളുടെ സ്ഥാപനം നിയന്ത്രിക്കാൻ തയ്യാറാണോ?',
      ctaDesc: 'ഇന്ന് തന്നെ സ്മാർട്ട് അഡ്മിഷൻ ആരംഭിക്കുക.',
      login: 'അഡ്മിൻ ലോഗിൻ →',
      footerDesc: 'സ്മാർട്ട് വിദ്യാർത്ഥി, സ്ഥാപന മാനേജ്മെന്റ് സംവിധാനം',
      email: 'ഇമെയിൽ:'
    }
  };
  const t = translations[selectedLanguage];
  const features = [
  '🎓', '📅', '💳', '📊', '📝', '📈'
];

if (loading) {
  return (
    <div className="loading-screen">
      <div className="loader"></div>
      <h2>🎓 Smart Admission</h2>
      <p>Loading...</p>
    </div>
  );
}

return (
    <div>
      <header className="navbar">
  <a href="#home" className="logo">
    🎓 Smart Admission
  </a>

  <nav>
    <a href="#home">{t.home}</a>
    <a href="#dashboard">Dashboard</a>
    <a href="#about">{t.about}</a>
    <a href="#features">{t.services}</a>
    <a href="#contact">{t.contact}</a>
    <a href="#register">{t.registration}</a>
    <a href="#students">{t.details}</a>
    <a href="#attendance">Attendance</a>
    <a href="#fees">Fees</a>
    <a href="#marks">Marks</a>
  </nav>

  <div className="language-dropdown">
    <button
      className="language-btn"
      onClick={() => setShowLanguages(!showLanguages)}
    >
      Language ▼
    </button>

    {showLanguages && (
      <div className="language-options">
        {languages.map((language) => (
          <button
            key={language}
            onClick={() => {
              setSelectedLanguage(language);
              setShowLanguages(false);
            }}
          >
            {language}
          </button>
        ))}
      </div>
    )}
  </div>

  <a href="#login-page" className="login-btn">Login</a>
</header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">{t.heroTag}</span>
          <h1>{t.heroTitle}<br /><span>{t.heroSubtitle}</span></h1>
          <p>{t.heroDesc}</p>

          <div className="hero-buttons">
            <a href="#features" className="primary-btn">{t.explore}</a>
            <a href="#about" className="secondary-btn">{t.learn}</a>
          </div>
        </div>

        <div className="hero-image">🎓</div>
      </section>
            

      <section className="stats">
              </section>  {/* Hero section ends here */}

      <section id="dashboard">
        <StudentDashboard />
      </section>

      <section className="stats">
        {t.stats.map((stat, index) => (
          <div key={index}>
            <h2>0{index + 1}</h2>
            <p>{stat}</p>
          </div>
        ))}
      </section>

      <section className="about" id="about">
        <span className="tag">{t.aboutTag}</span>
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutDesc}</p>
      </section>

      <section className="features" id="features">
        <span className="tag">{t.serviceTag}</span>
        <h2>{t.serviceTitle}</h2>
        <p className="section-desc">{t.serviceDesc}</p>

        <div className="feature-grid">
          {features.map((icon, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{icon}</div>
              <h3>{t.featureTitles[index]}</h3>
              <p>{t.featureDescs[index]}</p>
              <a href="#login">{t.more}</a>
            </div>
          ))}
        </div>
      </section>

      <section id="register">
        
      </section>

      <section id="registration">
      <StudentRegistration language={selectedLanguage} />
      </section>

      <section id="students">
  <StudentDetails language={selectedLanguage} />
</section>

<section id="attendance">
  <StudentAttendance />
</section> 
<section id="fees">
  <StudentFees />
</section>
<section id="marks">
  <StudentMarks />
</section>


        <section className="cta" id="login">
  <h2>{t.ctaTitle}</h2>
  <p>{t.ctaDesc}</p>

  <a href="#login-page" className="primary-btn">
    {t.login}
  </a>
</section>

<section id="login-page">
  <Login />
</section>

<footer id="contact">
  <button
    className="back-to-top"
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  >
    ↑
  </button>

  <h2>🎓 Smart Admission</h2>
  <p>{t.footerDesc}</p>
  <p>📍 Address: Smart Admission, Chennai, Tamil Nadu, India</p>
  <p>📧 Email: support@smartadmission.com</p>
  <p>🌐 Website: Smart Admission</p>
  <p>© 2026 Smart Admission. All Rights Reserved.</p>
</footer>

    </div>
  );
}

export default App;
