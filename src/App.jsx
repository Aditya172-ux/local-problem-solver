import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [language, setLanguage] = useState('en');
  const [problems, setProblems] = useState([
    {
      id: 1,
      title: "Pothole on Main Street",
      description: "Large pothole causing traffic issues and vehicle damage",
      location: "Main Street & 5th Avenue",
      category: "infrastructure",
      status: "pending",
      reporter: "John D.",
      date: "2023-06-15",
      upvotes: 24,
      image: "/placeholder-image.jpg"
    },
    {
      id: 2,
      title: "Broken Streetlight",
      description: "Streetlight out for over a month, safety concern at night",
      location: "Park Road near School",
      category: "utilities",
      status: "in-progress",
      reporter: "Priya S.",
      date: "2023-06-10",
      upvotes: 18,
      image: "/placeholder-image.jpg"
    },
    {
      id: 3,
      title: "Overflowing Garbage Bins",
      description: "Public bins overflowing, attracting pests and bad smell",
      location: "Central Park Entrance",
      category: "sanitation",
      status: "resolved",
      reporter: "Raj K.",
      date: "2023-06-05",
      upvotes: 32,
      image: "/placeholder-image.jpg"
    }
  ]);
  
  const [user, setUser] = useState(null); // null = not logged in, {name, role} = logged in
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  const translations = {
    en: {
      title: "Local Problem Solver",
      tagline: "Report local issues and get them resolved by authorities and NGOs",
      reportProblem: "Report a Problem",
      viewProblems: "View Problems",
      dashboard: "Transparency Dashboard",
      login: "Login",
      signup: "Sign Up",
      logout: "Logout",
      loginAs: "Login as",
      authority: "Authority",
      ngo: "NGO",
      citizen: "Citizen",
      username: "Username",
      password: "Password",
      confirmPassword: "Confirm Password",
      loginBtn: "Login",
      signupBtn: "Sign Up",
      alreadyHaveAccount: "Already have an account?",
      dontHaveAccount: "Don't have an account?",
      loginAsAuthority: "Login as Authority",
      loginAsNGO: "Login as NGO",
      markAsSolving: "Mark as Solving",
      markAsSolved: "Mark as Solved"
    },
    hi: {
      title: "स्थानीय समस्या हल करनेवाला",
      tagline: "स्थानीय मुद्दों की रिपोर्ट करें और प्राधिकरण और एनजीओ द्वारा उन्हें हल करें",
      reportProblem: "एक समस्या की रिपोर्ट करें",
      viewProblems: "समस्याओं को देखें",
      dashboard: "पारदर्शिता डैशबोर्ड",
      login: "लॉग इन करें",
      signup: "साइन अप करें",
      logout: "लॉग आउट",
      loginAs: "के रूप में लॉगिन करें",
      authority: "प्राधिकरण",
      ngo: "एनजीओ",
      citizen: "नागरिक",
      username: "उपयोगकर्ता नाम",
      password: "पासवर्ड",
      confirmPassword: "पासवर्ड की पुष्टि करें",
      loginBtn: "लॉग इन करें",
      signupBtn: "साइन अप करें",
      alreadyHaveAccount: "क्या आपके पास पहले से एक खाता मौजूद है?",
      dontHaveAccount: "क्या आपके पास खाता नहीं है?",
      loginAsAuthority: "प्राधिकरण के रूप में लॉगिन करें",
      loginAsNGO: "एनजीओ के रूप में लॉगिन करें",
      markAsSolving: "हल कर रहे हैं के रूप में चिह्नित करें",
      markAsSolved: "हल कर दिया गया के रूप में चिह्नित करें"
    },
    mr: {
      title: "स्थानिक समस्या सोडवणारा",
      tagline: "स्थानिक समस्यांचा अहवाल द्या आणि अधिकाऱ्यां आणि NGO द्वारे त्यांचे निराकरण करा",
      reportProblem: "एक समस्येचा अहवाल द्या",
      viewProblems: "समस्या पहा",
      dashboard: "पारदर्शकता डॅशबोर्ड",
      login: "लॉग इन करा",
      signup: "साइन अप करा",
      logout: "लॉग आउट",
      loginAs: "म्हणून लॉग इन करा",
      authority: "अधिकारी",
      ngo: "एनजीओ",
      citizen: "नागरिक",
      username: "वापरकर्तानाव",
      password: "संकेतशब्द",
      confirmPassword: "संकेतशब्दची पुष्टी करा",
      loginBtn: "लॉग इन करा",
      signupBtn: "साइन अप करा",
      alreadyHaveAccount: "आधीपासूनच खाते आहे का?",
      dontHaveAccount: "खाते नाही का?",
      loginAsAuthority: "अधिकारी म्हणून लॉग इन करा",
      loginAsNGO: "एनजीओ म्हणून लॉग इन करा",
      markAsSolving: "सोडवत आहे म्हणून चिन्हांकित करा",
      markAsSolved: "सोडवलेले म्हणून चिन्हांकित करा"
    }
  };

  const t = translations[language];

  const handleProblemReported = (newProblem) => {
    setProblems(prevProblems => [newProblem, ...prevProblems]);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const updateProblemStatus = (problemId, newStatus) => {
    setProblems(prevProblems => 
      prevProblems.map(problem => 
        problem.id === problemId 
          ? { ...problem, status: newStatus } 
          : problem
      )
    );
  };

  const renderCurrentView = () => {
    switch(currentView) {
      case 'report':
        return <ReportProblemView onProblemReported={handleProblemReported} user={user} />;
      case 'view':
        return <ViewProblemsView 
          problems={problems} 
          user={user} 
          onUpdateStatus={updateProblemStatus}
          t={t}
        />;
      case 'dashboard':
        return <DashboardView />;
      default:
        return <HomeView setCurrentView={setCurrentView} t={t} />;
    }
  };

  return (
    <div className="app">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        setCurrentView={setCurrentView} 
        t={t} 
        user={user}
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />
      
      <main>
        {renderCurrentView()}
      </main>
      
      <Footer />
      
      {showAuthModal && (
        <AuthModal 
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          t={t}
        />
      )}
    </div>
  );
}

const Header = ({ language, setLanguage, setCurrentView, t, user, onLoginClick, onLogout }) => {
  return (
    <header className="header">
      <div className="container">
        <h1>{t.title}</h1>
        <nav>
          <button onClick={() => setCurrentView('home')}>{t.title}</button>
          <button onClick={() => setCurrentView('report')}>{t.reportProblem}</button>
          <button onClick={() => setCurrentView('view')}>{t.viewProblems}</button>
          <button onClick={() => setCurrentView('dashboard')}>{t.dashboard}</button>
          
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
            <option value="ta">தமிழ்</option>
            <option value="te">తెలుగు</option>
            <option value="bn">বাংলা</option>
          </select>
          
          {user ? (
            <div className="user-info">
              <span>Welcome, {user.name} ({user.role})</span>
              <button className="auth-btn" onClick={onLogout}>{t.logout}</button>
            </div>
          ) : (
            <>
              <button className="auth-btn" onClick={onLoginClick}>{t.login}</button>
              <button className="auth-btn" onClick={onLoginClick}>{t.signup}</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

const HomeView = ({ setCurrentView, t }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="home-view">
      <section className={`hero ${isVisible ? 'hero-visible' : ''}`}>
        <div className="hero-content">
          <h2>{t.tagline}</h2>
          <p>
            Our platform connects citizens with government authorities and NGOs to solve local problems faster.
            Earn rewards, track progress, and contribute to your community.
          </p>
          <div className="cta-buttons">
            <button className="primary-btn" onClick={() => setCurrentView('report')}>
              Report a Problem
            </button>
            <button className="secondary-btn" onClick={() => setCurrentView('view')}>
              View Problems
            </button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>All Local Problems Covered</h3>
          <p>From potholes to sanitation, we cover all types of local issues.</p>
        </div>
        
        <div className="feature-card">
          <h3>Faster Solutions</h3>
          <p>Multiple stakeholders work together for quicker resolution.</p>
        </div>
        
        <div className="feature-card">
          <h3>Rewards & Gamification</h3>
          <p>Earn points, badges, and coupons for reporting and resolving issues.</p>
        </div>
        
        <div className="feature-card">
          <h3>Multi-Language Support</h3>
          <p>Available in Hindi, Marathi, Tamil, Telugu, Bengali and more.</p>
        </div>
        
        <div className="feature-card">
          <h3>Public Transparency</h3>
          <p>Track progress and see how your city ranks in problem resolution.</p>
        </div>
        
        <div className="feature-card">
          <h3>Fake Complaint Control</h3>
          <p>AI verification and community flagging prevent misuse.</p>
        </div>
      </section>
    </div>
  );
};

const ReportProblemView = ({ onProblemReported, user }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: 'infrastructure'
  });
  
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Create a problem object with all the form data
      const newProblem = {
        id: Date.now(), // Simple ID generation
        title: formData.title,
        description: formData.description,
        location: formData.location,
        category: formData.category,
        status: 'pending',
        reporter: user ? user.name : 'Anonymous',
        date: new Date().toISOString().split('T')[0],
        upvotes: 0,
        image: imagePreview || '/placeholder-image.jpg'
      };
      
      // Pass the new problem to the parent component
      onProblemReported(newProblem);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        location: '',
        category: 'infrastructure'
      });
      setImagePreview(null);
      setIsSubmitting(false);
      
      alert('Problem reported successfully!');
    }, 1000);
  };
  
  return (
    <div className="report-view">
      <h2>Report a Local Problem</h2>
      <form onSubmit={handleSubmit} className="report-form">
        <div className="form-group">
          <label htmlFor="title">Problem Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="e.g., Pothole on Main Street"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows="4"
            required
            placeholder="Describe the problem in detail..."
          ></textarea>
        </div>
        
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            required
            placeholder="e.g., Main Street & 5th Avenue"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          >
            <option value="infrastructure">Infrastructure</option>
            <option value="sanitation">Sanitation</option>
            <option value="utilities">Utilities</option>
            <option value="environment">Environment</option>
            <option value="publicSafety">Public Safety</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="image">Photo of the Problem</label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
          {imagePreview && (
            <div className="image-preview">
              <img src={imagePreview} alt="Preview" />
            </div>
          )}
        </div>
        
        <button 
          type="submit" 
          className="primary-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Problem'}
        </button>
      </form>
    </div>
  );
};

const ViewProblemsView = ({ problems, user, onUpdateStatus, t }) => {
  const getStatusClass = (status) => {
    switch(status) {
      case 'resolved': return 'status-resolved';
      case 'in-progress': return 'status-in-progress';
      case 'pending': return 'status-pending';
      default: return '';
    }
  };
  
  const getStatusText = (status) => {
    switch(status) {
      case 'resolved': return 'Resolved';
      case 'in-progress': return 'In Progress';
      case 'pending': return 'Pending';
      default: return status;
    }
  };
  
  const handleUpdateStatus = (problemId, newStatus) => {
    if (user && (user.role === 'authority' || user.role === 'ngo')) {
      onUpdateStatus(problemId, newStatus);
    } else {
      alert('You must be logged in as an authority or NGO to update problem status.');
    }
  };
  
  return (
    <div className="view-problems">
      <h2>Local Problems</h2>
      {problems.length === 0 ? (
        <div className="no-problems">
          <p>No problems reported yet. Be the first to report a local issue!</p>
        </div>
      ) : (
        <div className="problems-list">
          {problems.map(problem => (
            <div key={problem.id} className="problem-card">
              <div className="problem-image">
                <img src={problem.image} alt={problem.title} />
              </div>
              <div className="problem-details">
                <h3>{problem.title}</h3>
                <p className="problem-description">{problem.description}</p>
                <div className="problem-meta">
                  <span className="location">{problem.location}</span>
                  <span className={`status ${getStatusClass(problem.status)}`}>
                    {getStatusText(problem.status)}
                  </span>
                </div>
                
                {(user && (user.role === 'authority' || user.role === 'ngo')) && (
                  <div className="status-actions">
                    {problem.status !== 'in-progress' && (
                      <button 
                        className="secondary-btn small"
                        onClick={() => handleUpdateStatus(problem.id, 'in-progress')}
                      >
                        {t.markAsSolving}
                      </button>
                    )}
                    {problem.status !== 'resolved' && (
                      <button 
                        className="primary-btn small"
                        onClick={() => handleUpdateStatus(problem.id, 'resolved')}
                      >
                        {t.markAsSolved}
                      </button>
                    )}
                  </div>
                )}
                
                <div className="problem-footer">
                  <span className="reporter">Reported by: {problem.reporter}</span>
                  <span className="date">{problem.date}</span>
                  <span className="upvotes">👍 {problem.upvotes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DashboardView = () => {
  // Sample data - in a real app this would come from an API
  const stats = {
    totalProblems: 1247,
    resolved: 832,
    pending: 215,
    inProgress: 200
  };
  
  const cityRankings = [
    { city: "Mumbai", resolved: 320, rank: 1 },
    { city: "Delhi", resolved: 280, rank: 2 },
    { city: "Bangalore", resolved: 240, rank: 3 },
    { city: "Chennai", resolved: 190, rank: 4 },
    { city: "Kolkata", resolved: 160, rank: 5 }
  ];
  
  return (
    <div className="dashboard-view">
      <h2>Transparency Dashboard</h2>
      
      <div className="stats-overview">
        <div className="stat-card">
          <h3>Total Problems</h3>
          <p className="stat-number">{stats.totalProblems}</p>
        </div>
        
        <div className="stat-card">
          <h3>Resolved</h3>
          <p className="stat-number resolved">{stats.resolved}</p>
        </div>
        
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number in-progress">{stats.inProgress}</p>
        </div>
        
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-number pending">{stats.pending}</p>
        </div>
      </div>
      
      <div className="charts-section">
        <div className="chart-container">
          <h3>City Rankings by Resolved Issues</h3>
          <table className="rankings-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>City</th>
                <th>Issues Resolved</th>
              </tr>
            </thead>
            <tbody>
              {cityRankings.map(city => (
                <tr key={city.city}>
                  <td>{city.rank}</td>
                  <td>{city.city}</td>
                  <td>{city.resolved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AuthModal = ({ mode, setMode, onClose, onLogin, t }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('citizen');
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (mode === 'signup') {
        if (password !== confirmPassword) {
          alert('Passwords do not match!');
          setIsLoading(false);
          return;
        }
      }
      
      // Simulate successful login/signup
      onLogin({ name: username, role });
      setIsLoading(false);
    }, 1000);
  };
  
  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="auth-modal-header">
          <h2>{mode === 'login' ? t.login : t.signup}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username">{t.username}</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">{t.password}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {mode === 'signup' && (
            <div className="form-group">
              <label htmlFor="confirmPassword">{t.confirmPassword}</label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}
          
          <div className="form-group">
            <label>{t.loginAs}</label>
            <div className="role-selection">
              <label>
                <input
                  type="radio"
                  name="role"
                  value="citizen"
                  checked={role === 'citizen'}
                  onChange={(e) => setRole(e.target.value)}
                />
                {t.citizen}
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="authority"
                  checked={role === 'authority'}
                  onChange={(e) => setRole(e.target.value)}
                />
                {t.authority}
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="ngo"
                  checked={role === 'ngo'}
                  onChange={(e) => setRole(e.target.value)}
                />
                {t.ngo}
              </label>
            </div>
          </div>
          
          <button 
            type="submit" 
            className="primary-btn"
            disabled={isLoading}
          >
            {isLoading 
              ? 'Processing...' 
              : (mode === 'login' ? t.loginBtn : t.signupBtn)
            }
          </button>
        </form>
        
        <div className="auth-toggle">
          {mode === 'login' ? (
            <p>
              {t.dontHaveAccount}{' '}
              <button onClick={() => setMode('signup')}>
                {t.signup}
              </button>
            </p>
          ) : (
            <p>
              {t.alreadyHaveAccount}{' '}
              <button onClick={() => setMode('login')}>
                {t.login}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; 2025 Local Problem Solver. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">About Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default App;