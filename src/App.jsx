import React, { useState, useEffect } from 'react';
import './App.css';

// Professional Icons (SVG)
const Icons = {
  Home: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
  ),
  Report: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
  ),
  ListView: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
  ),
  Dashboard: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
  ),
  Location: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
  ),
  User: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
  ),
  Check: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
  ),
  Send: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
  ),
  Smartphone: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
  ),
  Activity: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
  ),
  Award: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
  )
};

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [language, setLanguage] = useState('en');
  const [problems, setProblems] = useState([
    {
      id: 1,
      title: "Pothole on Main Street",
      description: "Large pothole causing traffic issues and vehicle damage. Multiple residents have reported flat tires in the last week.",
      location: "Main Street & 5th Avenue",
      category: "infrastructure",
      priority: "high",
      status: "pending",
      reporter: "John D.",
      date: "2024-03-01",
      upvotes: 24,
      upvotedBy: [],
      image: "https://images.squarespace-cdn.com/content/v1/573365789f726693272dc91a/1704992146415-CI272VYXPALWT52IGLUB/AdobeStock_201419293.jpeg?format=1500w",
      comments: [
        { id: 1, user: "City Council", text: "We have noted this and added it to the week's maintenance schedule.", role: "authority" }
      ]
    },
    {
      id: 2,
      title: "Broken Streetlight",
      description: "Streetlight has been out for over a month. This is a significant safety concern for pedestrians at night.",
      location: "Park Road near High School",
      category: "utilities",
      priority: "medium",
      status: "in-progress",
      reporter: "Priya S.",
      date: "2024-02-28",
      upvotes: 18,
      upvotedBy: [],
      image: "https://assets.telegraphindia.com/telegraph/23RanRMCLight3_192419.jpg",
      comments: []
    },
    {
      id: 3,
      title: "Overflowing Garbage Bins",
      description: "Public bins are overflowing every weekend, attracting pests and creating an unpleasant smell at the park entrance.",
      location: "Central Park Entrance",
      category: "sanitation",
      priority: "low",
      status: "resolved",
      reporter: "Raj K.",
      date: "2024-02-25",
      upvotes: 32,
      upvotedBy: [],
      image: "https://media.istockphoto.com/id/1674278993/photo/street-bins-overflowing-with-garbage.jpg?s=612x612&w=0&k=20&c=MePDP1IVX1c9fv35Q7Y9pLv42RPy27k_70cdCXm0yX4=",
      comments: [
        { id: 1, user: "CleanCity NGO", text: "Regular cleaning resumed on Feb 26.", role: "ngo" }
      ]
    }
  ]);

  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');

  const translations = {
    en: {
      title: "Solver.",
      tagline: "Empowering communities to solve local issues through collective action and transparency.",
      reportProblem: "Report Issue",
      viewProblems: "Explore Map",
      dashboard: "Insights",
      login: "Login",
      signup: "Join Us",
      logout: "Log out",
      loginAs: "Account Type",
      authority: "Government",
      ngo: "NGO",
      citizen: "Citizen",
      username: "User ID",
      password: "Security Key",
      confirmPassword: "Verify Key",
      loginBtn: "Access Portal",
      signupBtn: "Create Account",
      alreadyHaveAccount: "Member already?",
      dontHaveAccount: "First time here?",
      markAsSolving: "Initialize Fix",
      markAsSolved: "Confirm Resolution",
      underReview: "Under Review"
    }
  };

  const t = translations[language];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const handleProblemReported = (newProblem) => {
    setProblems(prev => [{ ...newProblem, comments: [] }, ...prev]);
    setCurrentView('view');
  };

  const updateProblemStatus = (problemId, newStatus) => {
    setProblems(prev => prev.map(p => p.id === problemId ? { ...p, status: newStatus } : p));
  };

  const handleAddComment = (problemId, commentText) => {
    if (!user) return;
    const newComment = {
      id: Date.now(),
      user: user.name,
      text: commentText,
      role: user.role
    };
    setProblems(prev => prev.map(p =>
      p.id === problemId ? { ...p, comments: [...p.comments, newComment] } : p
    ));
  };

  const handleUpvote = (problemId) => {
    if (!user) return;
    setProblems(prev => prev.map(p => {
      if (p.id === problemId) {
        if (p.upvotedBy && p.upvotedBy.includes(user.email)) return p;
        const newUpvotes = p.upvotes + 1;
        const newUpvotedBy = [...(p.upvotedBy || []), user.email];
        // Threshold Logic: 50+ upvotes = High Priority
        const newPriority = newUpvotes >= 50 ? 'high' : p.priority;
        return { ...p, upvotes: newUpvotes, upvotedBy: newUpvotedBy, priority: newPriority };
      }
      return p;
    }));
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentView('view');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
  };

  return (
    <div className="app">
      <Header
        t={t}
        user={user}
        language={language}
        setLanguage={setLanguage}
        setCurrentView={setCurrentView}
        currentView={currentView}
        onLogout={handleLogout}
        onLoginClick={() => setCurrentView('auth')}
      />

      <main className="container">
        {user && (user.role === 'authority' || user.role === 'ngo') && (
          <NotificationBar problems={problems} />
        )}
        {currentView === 'landing' && <LandingView setCurrentView={setCurrentView} t={t} />}
        {currentView === 'auth' && (
          <div className="auth-page">
            <AuthModal
              mode={authMode}
              setMode={setAuthMode}
              onClose={() => setCurrentView('landing')}
              onLogin={handleLoginSuccess}
              t={t}
              fullPage={true}
            />
          </div>
        )}
        {user && currentView === 'report' && <ReportProblemView onProblemReported={handleProblemReported} user={user} />}
        {user && currentView === 'view' && <ViewProblemsView problems={problems} user={user} onUpdateStatus={updateProblemStatus} onAddComment={handleAddComment} onUpvote={handleUpvote} t={t} />}
      </main>

      <Footer />
    </div>
  );
}

const Header = ({ t, user, language, setLanguage, setCurrentView, currentView, onLogout, onLoginClick }) => (
  <header className="header">
    <div className="container">
      <h1 style={{ cursor: 'pointer' }} onClick={() => setCurrentView('landing')}>{t.title}</h1>
      <nav>
        {user ? (
          <>
            <button onClick={() => setCurrentView('view')} className={currentView === 'view' ? 'active' : ''}><Icons.ListView /> {t.viewProblems}</button>
            <button onClick={() => setCurrentView('report')} className={currentView === 'report' ? 'active' : ''}><Icons.Report /> {t.reportProblem}</button>
            <div className="user-info">
              <Icons.User />
              <div className="user-details">
                <span className="name">{user.name}</span>
                <span className="role">{user.role}</span>
              </div>
              <button className="auth-btn" onClick={onLogout}>{t.logout}</button>
            </div>
          </>
        ) : (
          <>
            <button onClick={() => setCurrentView('landing')} className={currentView === 'landing' ? 'active' : ''}><Icons.Home /> Home</button>
            {currentView !== 'auth' && (
              <button className="primary-btn auth-btn" onClick={onLoginClick}>{t.login}</button>
            )}
          </>
        )}

        <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ marginLeft: '1rem' }}>
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
        </select>
      </nav>
    </div>
  </header>
);

const LandingView = ({ setCurrentView, t }) => (
  <div className="landing-container">
    <section className="hero">
      <div className="hero-content">
        <div className="badge">Community Driven</div>
        <h2>{t.tagline}</h2>
        <p>The smartest way to report, track, and resolve local community problems. Join the movement for a cleaner, safer city.</p>
        <div className="cta-buttons">
          <button className="primary-btn" onClick={() => setCurrentView('auth')}>Get Started Now</button>
          <button className="secondary-btn" onClick={() => setCurrentView('auth')}>Learn More</button>
        </div>
      </div>

      <div className="features">
        {[
          { title: "Smart Reporting", desc: "Instantly categorize issues with our AI-assisted platform.", icon: <Icons.Smartphone /> },
          { title: "Complete Transparency", desc: "Watch live as authorities and NGOs initialize fixes.", icon: <Icons.Activity /> },
          { title: "Earn Recognition", desc: "Build your reputation as a top community contributor.", icon: <Icons.Award /> }
        ].map((f, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Integrated Insights Section */}
    <section className="home-insights">
      <div className="section-header">
        <h2>Community Insights</h2>
        <p>Live transparency metrics for our city's resolution progress.</p>
      </div>
      <div className="stats-overview">
        {[
          { label: "Reports Filed", value: "1,247", trend: "+12%" },
          { label: "Resolved Rate", value: "84%", trend: "+5%" },
          { label: "Avg Fix Time", value: "3.2 Days", trend: "-1.5h" }
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <span className="stat-number">{s.value}</span>
            <span className="stat-label">{s.label}</span>
            <div className="stat-trend">{s.trend} vs last month</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const NotificationBar = ({ problems }) => {
  const urgentIssues = problems.filter(p => p.priority === 'high' && p.status !== 'resolved');
  if (urgentIssues.length === 0) return null;

  return (
    <div className="notification-bar">
      <div className="notification-label">URGENT CALL TO ACTION</div>
      <div className="notification-content">
        {urgentIssues.slice(0, 3).map(issue => (
          <div key={issue.id} className="notification-item">
            <strong>{issue.title}</strong> at <span>{issue.location}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ReportProblemView = ({ onProblemReported, user }) => {
  const [formData, setFormData] = useState({ title: '', description: '', location: '', category: 'infrastructure', priority: 'medium' });
  const [imagePreview, setImagePreview] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onProblemReported({
      ...formData,
      id: Date.now(),
      status: 'pending',
      reporter: user?.name || 'Guest User',
      date: new Date().toISOString().split('T')[0],
      upvotes: 0,
      image: imagePreview || 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&q=80&w=800'
    });
  };

  return (
    <div className="report-view">
      <div className="form-header">
        <h2>Report Community Issue</h2>
        <p>Your report helps authorities prioritize maintenance.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Issue Headline</label>
          <input type="text" required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="Describe the issue in a few words" />
        </div>
        <div className="form-group">
          <label>Context & Details</label>
          <textarea rows="4" required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="What's happening? How long has it been an issue?" />
        </div>
        <div className="form-group">
          <label>Exact Location</label>
          <input type="text" required value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="Address or landmark" />
        </div>
        <div className="form-group">
          <label>Priority Level</label>
          <div className="priority-selector">
            {['high', 'medium', 'low'].map(level => (
              <button
                key={level}
                type="button"
                className={`priority-btn ${level} ${formData.priority === level ? 'selected' : ''}`}
                onClick={() => setFormData({ ...formData, priority: level })}
              >
                {level.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label>Visual Evidence</label>
          <div className="file-input-wrapper">
            <input type="file" onChange={e => {
              const reader = new FileReader();
              reader.onload = () => setImagePreview(reader.result);
              reader.readAsDataURL(e.target.files[0]);
            }} />
          </div>
          {imagePreview && <img src={imagePreview} alt="Preview" style={{ width: '100%', marginTop: '1rem', borderRadius: '12px' }} />}
        </div>
        <button type="submit" className="primary-btn" style={{ width: '100%', padding: '1.25rem' }}>File Formal Report</button>
      </form>
    </div>
  );
};

const ViewProblemsView = ({ problems, user, onUpdateStatus, onAddComment, onUpvote, t }) => (
  <div className="view-problems">
    <div className="section-header">
      <h2>Recent Community Reports</h2>
      <p>Stay updated with resolved and pending issues in your area.</p>
    </div>
    <div className="problems-list">
      {problems.map(p => (
        <ProblemCard
          key={p.id}
          problem={p}
          user={user}
          onUpdateStatus={onUpdateStatus}
          onAddComment={onAddComment}
          onUpvote={onUpvote}
          t={t}
        />
      ))}
    </div>
  </div>
);

const ProblemCard = ({ problem, user, onUpdateStatus, onAddComment, onUpvote, t }) => {
  const [commentText, setCommentText] = useState('');

  const submitComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      onAddComment(problem.id, commentText);
      setCommentText('');
    }
  };

  return (
    <div className="problem-card">
      <div className="problem-image">
        <img src={problem.image} alt="" />
        <div className="badge-overlay">
          <span className={`status-badge status-${problem.status}`}>{problem.status}</span>
          <span className={`priority-badge priority-${problem.priority}`}>{problem.priority} Priority</span>
        </div>
      </div>
      <div className="problem-details">
        <div className="category-tag">{problem.category}</div>
        <h3>{problem.title}</h3>
        <div className="location-tag"><Icons.Location /> {problem.location}</div>
        <p className="problem-description">{problem.description}</p>

        {/* Authority-only Status Actions */}
        {user && (user.role === 'authority' || user.role === 'ngo') && (
          <div className="admin-actions">
            <button className="primary-btn small" onClick={() => onUpdateStatus(problem.id, 'resolved')}>{t.markAsSolved}</button>
            <button className="secondary-btn small" onClick={() => onUpdateStatus(problem.id, 'in-progress')}>{t.underReview}</button>
          </div>
        )}

        {/* Comment System - Available for both roles */}
        <div className="comments-section">
          <h4>Discussion</h4>
          <div className="comments-list">
            {problem.comments && problem.comments.map(c => (
              <div key={c.id} className={`comment ${c.role === 'authority' ? 'authority-comment' : ''}`}>
                <div className="comment-header">
                  <strong>{c.user}</strong>
                  <span className="role-chip">{c.role}</span>
                </div>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <form className="comment-form" onSubmit={submitComment}>
            <input
              type="text"
              placeholder="Add your perspective..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit"><Icons.Send /></button>
          </form>
        </div>

        <div className="problem-footer">
          <div className="reporter-info">
            <strong>{problem.reporter}</strong>
            <span>{problem.date}</span>
          </div>
          <div className="upvote-count" onClick={() => onUpvote(problem.id)} style={{ cursor: 'pointer' }}>
            <Icons.Award /> {problem.upvotes} Support
          </div>
        </div>
      </div>
    </div>
  );
};



const AuthModal = ({ mode, setMode, onClose, onLogin, t, fullPage }) => {
  const [role, setRole] = useState('citizen');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  return (
    <div className={fullPage ? "auth-card-full" : "auth-card"} onClick={e => e.stopPropagation()}>
      {!fullPage && <button className="close-btn" onClick={onClose}>&times;</button>}
      <div className="auth-header">
        <h2>{mode === 'login' ? 'Continue Solving' : 'Create Community Account'}</h2>
        <p>{mode === 'login' ? 'Access your reports and history.' : 'Start contributing to your neighborhood today.'}</p>
      </div>

      <form onSubmit={e => { e.preventDefault(); onLogin({ name: name || 'Alexander', role: role, email: email }); }}>
        <div className="role-selector">
          <label className={`role-option ${role === 'citizen' ? 'selected' : ''}`}>
            <input type="radio" name="role" value="citizen" checked={role === 'citizen'} onChange={e => setRole(e.target.value)} />
            <Icons.User />
            <span>{t.citizen}</span>
          </label>
          <label className={`role-option ${role === 'authority' ? 'selected' : ''}`}>
            <input type="radio" name="role" value="authority" checked={role === 'authority'} onChange={e => setRole(e.target.value)} />
            <Icons.Dashboard />
            <span>{t.authority}</span>
          </label>
        </div>

        <div className="form-group">
          <label>Full Name</label>
          <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Jane Doe" />
        </div>
        <div className="form-group">
          <label>Email ID</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.org" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" required placeholder="••••••••" />
        </div>
        <button type="submit" className="primary-btn" style={{ width: '100%', padding: '1rem' }}>
          {mode === 'login' ? 'Secure Login' : 'Register Account'}
        </button>
      </form>
      <div className="auth-footer">
        <p>
          {mode === 'login' ? "Don't have an account yet? " : "Already have an account? "}
          <span className="toggle-auth" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </span>
        </p>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>Solver.</h3>
          <p>The community resolution platform.</p>
        </div>
        <div className="footer-links">
          <a href="#">Security</a>
          <a href="#">Transparency</a>
          <a href="#">Contact Support</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Solver Community Org. Built with ❤️ for cities.</p>
      </div>
    </div>
  </footer>
);

export default App;