import React, { useState, useEffect } from "react";
import CVUpload from "../components/CvUpload";
import CVAnalysis from "../components/CvAnalysis";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    about: "",
    location: "Karachi, Pakistan",
    linkedin: "",
    github: ""
  });
  
  const [cvData, setCvData] = useState({
    text: "",
    skills: [],
    jobs: [],
    fileName: ""
  });
  
  const [extractedSkills, setExtractedSkills] = useState([]);
  const [matchedSkills, setMatchedSkills] = useState([]);
  const [step, setStep] = useState(1); // 1: Basic Info, 2: CV Upload, 3: Review

  // Job Market Skills (Pakistan focused)
  const marketSkills = [
    "React", "Node.js", "Python", "JavaScript", "TypeScript", "Next.js",
    "Docker", "AWS", "MongoDB", "PostgreSQL", "Git", "Tailwind CSS",
    "Figma", "Flutter", "Kubernetes", "Microservices", "Agile"
  ];

  // Handle Profile Changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle CV Data
  const handleCVData = (data) => {
    setCvData(data);
    setExtractedSkills(data.skills || []);
    
    // Match skills with market demand
    const matched = data.skills.filter(skill => 
      marketSkills.some(ms => ms.toLowerCase().includes(skill.toLowerCase()))
    );
    setMatchedSkills(matched);
    setStep(3);
  };

  const saveProfile = () => {
    const fullProfile = { ...profile, ...cvData };
    localStorage.setItem('userProfile', JSON.stringify(fullProfile));
    alert("✅ Profile saved successfully!");
  };

  // Premium Glassmorphism Styles
  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "20px",
      fontFamily: "'Plus Jakarta Sans', sans-serif"
    },
    card: {
      background: "rgba(255, 255, 255, 0.95)",
      backdropFilter: "blur(20px)",
      borderRadius: "32px",
      padding: "40px",
      boxShadow: "0 35px 80px -20px rgba(0,0,0,0.2)",
      marginBottom: "32px",
      border: "1px solid rgba(255,255,255,0.2)"
    },
    header: {
      textAlign: "center",
      marginBottom: "40px"
    },
    title: {
      fontSize: "36px",
      fontWeight: "800",
      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      margin: "0 0 12px 0"
    },
    subtitle: {
      fontSize: "18px",
      color: "#64748b",
      margin: 0
    },
    formGroup: {
      marginBottom: "24px"
    },
    label: {
      display: "block",
      fontSize: "15px",
      fontWeight: "600",
      color: "#374151",
      marginBottom: "8px"
    },
    input: {
      width: "100%",
      padding: "18px 24px",
      borderRadius: "16px",
      border: "2px solid #e2e8f0",
      fontSize: "16px",
      background: "#fafbfc",
      transition: "all 0.3s ease",
      outline: "none",
      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)"
    },
    textarea: {
      resize: "vertical",
      minHeight: "120px"
    },
    stepIndicator: {
      display: "flex",
      justifyContent: "center",
      gap: "16px",
      marginBottom: "40px",
      flexWrap: "wrap"
    },
    step: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      fontSize: "15px",
      fontWeight: "600",
      color: "#64748b",
      padding: "12px 24px",
      borderRadius: "50px",
      background: "rgba(255,255,255,0.5)",
      transition: "all 0.3s ease"
    },
    stepActive: {
      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
      color: "white",
      boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.4)"
    },
    buttons: {
      display: "flex",
      gap: "16px",
      justifyContent: { xs: "center", md: "flex-end" },
      marginTop: "40px",
      flexWrap: "wrap"
    },
    btn: {
      padding: "16px 32px",
      borderRadius: "16px",
      border: "none",
      fontSize: "16px",
      fontWeight: "700",
      cursor: "pointer",
      transition: "all 0.3s ease",
      minWidth: "140px"
    },
    btnPrimary: {
      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
      color: "white",
      boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.4)"
    },
    btnSecondary: {
      background: "white",
      color: "#374151",
      border: "2px solid #e2e8f0",
      boxShadow: "0 5px 15px -3px rgba(0,0,0,0.1)"
    },
    profilePreview: {
      background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.8) 100%)",
      borderRadius: "24px",
      padding: "32px",
      marginTop: "32px",
      border: "1px solid rgba(255,255,255,0.5)"
    },
    avatar: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
      margin: "0 auto 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "32px",
      color: "white",
      fontWeight: "bold"
    },
    stats: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginTop: "24px"
    },
    stat: {
      textAlign: "center",
      padding: "20px",
      background: "rgba(255,255,255,0.7)",
      borderRadius: "16px"
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        input:focus, textarea:focus {
          border-color: #2563eb !important;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1) !important;
          transform: translateY(-2px);
        }
        
        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 45px 100px -25px rgba(0,0,0,0.25);
        }
      `}</style>

      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Complete Your Profile</h1>
          <p style={styles.subtitle}>Build a standout profile to get matched with perfect jobs</p>
        </div>

        {/* Step Indicator */}
        <div style={styles.stepIndicator}>
          <div style={{...styles.step, ...(step >= 1 && styles.stepActive)}}>
            <span style={{ 
              width: "24px", height: "24px", 
              borderRadius: "50%", 
              background: step >= 1 ? "#2563eb" : "#e2e8f0",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: "bold", color: "white", fontSize: "14px"
            }}>
              {step >= 3 ? "✓" : step === 1 ? "1" : "1"}
            </span>
            Basic Info
          </div>
          <div style={{...styles.step, ...(step >= 2 && styles.stepActive)}}>
            <span style={{ 
              width: "24px", height: "24px", 
              borderRadius: "50%", 
              background: step >= 2 ? "#2563eb" : "#e2e8f0",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: "bold", color: "white", fontSize: "14px"
            }}>
              {step >= 3 ? "✓" : step === 2 ? "2" : "2"}
            </span>
            Upload CV
          </div>
          <div style={{...styles.step, ...(step >= 3 && styles.stepActive)}}>
            <span style={{ 
              width: "24px", height: "24px", 
              borderRadius: "50%", 
              background: step >= 3 ? "#2563eb" : "#e2e8f0",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: "bold", color: "white", fontSize: "14px"
            }}>
              {step === 3 ? "3" : "3"}
            </span>
            Review
          </div>
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div style={{...styles.card, className: "card-hover"}}>
            <div style={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: "24px" }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name *</label>
                <input 
                  name="name" 
                  value={profile.name}
                  onChange={handleProfileChange}
                  placeholder="Enter your full name"
                  style={styles.input}
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address *</label>
                <input 
                  name="email" 
                  type="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="your.email@example.com"
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Phone Number</label>
                <input 
                  name="phone" 
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="+92 300 1234567"
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Location</label>
                <input 
                  name="location" 
                  value={profile.location}
                  onChange={handleProfileChange}
                  placeholder="City, Country"
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>About Me</label>
              <textarea 
                name="about"
                value={profile.about}
                onChange={handleProfileChange}
                placeholder="Tell us about your experience, skills, and career goals..."
                style={{...styles.input, ...styles.textarea}}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "32px" }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>LinkedIn (Optional)</label>
                <input 
                  name="linkedin" 
                  value={profile.linkedin}
                  onChange={handleProfileChange}
                  placeholder="linkedin.com/in/yourprofile"
                  style={styles.input}
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>GitHub (Optional)</label>
                <input 
                  name="github" 
                  value={profile.github}
                  onChange={handleProfileChange}
                  placeholder="github.com/yourusername"
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.buttons}>
              <button 
                style={{...styles.btn, ...styles.btnPrimary}}
                onClick={() => setStep(2)}
              >
                Next: Upload CV →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: CV Upload */}
        {step === 2 && (
          <div style={{...styles.card, className: "card-hover"}}>
            <CVUpload 
              setCVText={(text) => handleCVData({ text, skills: extractedSkills, jobs: cvData.jobs, fileName: cvData.fileName })}
              setCVJobs={handleCVData}
            />
            <div style={styles.buttons}>
              <button 
                style={{...styles.btn, ...styles.btnSecondary}}
                onClick={() => setStep(1)}
              >
                ← Back
              </button>
              <button 
                style={{...styles.btn, ...styles.btnPrimary}}
                onClick={() => {
                  if (cvData.fileName) setStep(3);
                  else alert("Please upload your CV first!");
                }}
              >
                Continue to Review
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Analysis */}
        {step === 3 && (
          <div style={{...styles.card, className: "card-hover"}}>
            <h2 style={{ fontSize: "28px", fontWeight: "800", textAlign: "center", marginBottom: "32px" }}>
              👨‍💼 Profile Review
            </h2>
            
            {/* Profile Preview */}
            <div style={styles.profilePreview}>
              <div style={styles.avatar}>👤</div>
              <h3 style={{ textAlign: "center", fontSize: "28px", marginBottom: "16px" }}>
                {profile.name || "Your Name"}
              </h3>
              <p style={{ textAlign: "center", color: "#64748b", fontSize: "16px", marginBottom: "24px" }}>
                {profile.about.slice(0, 100)}...
              </p>
              
              <div style={styles.stats}>
                <div style={styles.stat}>
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#10b981" }}>
                    {extractedSkills.length}
                  </div>
                  <div style={{ fontSize: "14px", color: "#64748b" }}>Skills</div>
                </div>
                <div style={styles.stat}>
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#2563eb" }}>
                    {cvData.jobs.length}
                  </div>
                  <div style={{ fontSize: "14px", color: "#64748b" }}>Jobs</div>
                </div>
                <div style={styles.stat}>
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#f59e0b" }}>
                    {matchedSkills.length}/{marketSkills.length}
                  </div>
                  <div style={{ fontSize: "14px", color: "#64748b" }}>Market Match</div>
                </div>
              </div>
            </div>

            {/* Skills Analysis */}
            <CVAnalysis skills={matchedSkills} marketSkills={marketSkills} />

            <div style={styles.buttons}>
              <button 
                style={{...styles.btn, ...styles.btnSecondary}}
                onClick={() => setStep(2)}
              >
                ← Edit CV
              </button>
              <button 
                style={{...styles.btn, ...styles.btnPrimary}}
                onClick={saveProfile}
              >
                ✅ Save Profile & Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;