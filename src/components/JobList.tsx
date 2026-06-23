import React, { useState, useEffect, useMemo } from 'react';

// Sample Job Data (CV se liye gaye realistic jobs)
const sampleJobs = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "Careem",
    location: "Karachi, Pakistan",
    salary: "PKR 250K - 400K",
    type: "Full Time",
    description: "Build scalable React applications with Next.js, TypeScript"
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "Systems Limited",
    location: "Lahore, Pakistan",
    salary: "PKR 200K - 350K",
    type: "Remote",
    description: "Node.js, React, AWS, Microservices architecture"
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Afiniti",
    location: "Islamabad, Pakistan",
    salary: "PKR 180K - 300K",
    type: "Hybrid",
    description: "Figma, Adobe XD, User Research, Design Systems"
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "Telenor",
    location: "Karachi, Pakistan",
    salary: "PKR 220K - 380K",
    type: "Full Time",
    description: "Docker, Kubernetes, CI/CD, Cloud Infrastructure"
  },
  {
    id: 5,
    title: "Data Scientist",
    company: "Jazz",
    location: "Remote, Pakistan",
    salary: "PKR 280K - 450K",
    type: "Remote",
    description: "Python, ML, TensorFlow, Big Data Analytics"
  },
  {
    id: 6,
    title: "Product Manager",
    company: "Daraz",
    location: "Karachi, Pakistan",
    salary: "PKR 300K - 500K",
    type: "Full Time",
    description: "Agile, Product Roadmap, User Analytics"
  },
  {
    id: 7,
    title: "Backend Developer",
    company: "10Pearls",
    location: "Lahore, Pakistan",
    salary: "PKR 190K - 320K",
    type: "Hybrid",
    description: "Python, Django, PostgreSQL, APIs"
  },
  {
    id: 8,
    title: "Frontend Developer",
    company: "Arbisoft",
    location: "Remote, Pakistan",
    salary: "PKR 170K - 290K",
    type: "Remote",
    description: "React, TypeScript, Tailwind CSS"
  },
  {
    id: 9,
    title: "QA Engineer",
    company: "Contata",
    location: "Karachi, Pakistan",
    salary: "PKR 160K - 280K",
    type: "Full Time",
    description: "Selenium, Cypress, Manual Testing"
  },
  {
    id: 10,
    title: "Mobile App Developer",
    company: "Cubix",
    location: "Islamabad, Pakistan",
    salary: "PKR 200K - 350K",
    type: "Full Time",
    description: "React Native, Flutter, iOS/Android"
  },
  {
    id: 11,
    title: "Blockchain Developer",
    company: "Cheetay",
    location: "Remote, Pakistan",
    salary: "PKR 260K - 420K",
    type: "Remote",
    description: "Solidity, Web3, Smart Contracts"
  },
  {
    id: 12,
    title: "Cybersecurity Analyst",
    company: "PTCL",
    location: "Karachi, Pakistan",
    salary: "PKR 210K - 360K",
    type: "Full Time",
    description: "Network Security, Penetration Testing"
  }
];

export default function AdvancedJobPortal() {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const jobsPerPage = 8;

  // Sync with LocalStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('user_applications')) || [];
    setAppliedJobs(saved);
    setLoading(false);
  }, []);

  // Filter Jobs based on search
  const filteredJobs = useMemo(() => {
    return sampleJobs.filter(job => 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Pagination Logic
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const handleFinalApply = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const applicationData = {
      ...selectedJob,
      userName: formData.get('fullName'),
      userEmail: formData.get('email'),
      phone: formData.get('phone'),
      appliedAt: new Date().toLocaleString('en-PK'),
    };

    const updated = [...appliedJobs, applicationData];
    setAppliedJobs(updated);
    localStorage.setItem('user_applications', JSON.stringify(updated));
    setSelectedJob(null);
    alert(`✅ Application submitted to ${selectedJob.company} successfully!`);
  };

  // Responsive Styles
  const styles = {
    wrapper: {
      fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      padding: "20px 10px",
      position: "relative"
    },
    container: {
      maxWidth: "1400px",
      margin: "0 auto"
    },
    header: {
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      justifyContent: "space-between",
      alignItems: { xs: "flex-start", md: "center" },
      marginBottom: "30px",
      gap: "20px"
    },
    title: {
      fontSize: { xs: "28px", md: "36px" },
      fontWeight: "800",
      background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      margin: 0
    },
    searchBar: {
      width: "100%",
      maxWidth: "600px",
      padding: "16px 24px",
      borderRadius: "16px",
      border: "2px solid #e2e8f0",
      fontSize: "16px",
      background: "#fff",
      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
      transition: "all 0.3s ease",
      outline: "none"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)", xl: "repeat(4, 1fr)" },
      gap: "24px",
      marginBottom: "40px"
    },
    card: {
      background: "#fff",
      padding: "28px 24px",
      borderRadius: "24px",
      border: "1px solid #f1f5f9",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      position: "relative",
      overflow: "hidden",
      height: "100%"
    },
    overlay: {
      position: "fixed",
      top: 0, 
      left: 0, 
      right: 0, 
      bottom: 0,
      background: "rgba(15, 23, 42, 0.8)",
      backdropFilter: "blur(12px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
      animation: "fadeIn 0.3s ease"
    },
    modal: {
      background: "#fff",
      padding: "40px",
      borderRadius: "28px",
      width: "90%",
      maxWidth: "500px",
      maxHeight: "90vh",
      overflowY: "auto",
      boxShadow: "0 35px 80px -20px rgba(0,0,0,0.4)",
      transform: "scale(0.9)",
      animation: "modalSlideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards"
    },
    input: {
      width: "100%",
      padding: "16px 20px",
      marginBottom: "20px",
      borderRadius: "12px",
      border: "2px solid #e2e8f0",
      fontSize: "16px",
      transition: "border-color 0.3s ease",
      background: "#fafbfc"
    },
    badge: {
      padding: "6px 16px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "700",
      marginBottom: "12px"
    },
    pagination: {
      display: "flex",
      justifyContent: "center",
      gap: "12px",
      flexWrap: "wrap",
      marginTop: "40px"
    },
    drawer: {
      position: "fixed",
      right: 0,
      top: 0,
      height: "100vh",
      width: { xs: "100%", md: "450px" },
      background: "#fff",
      boxShadow: "-10px 0 40px rgba(0,0,0,0.1)",
      transform: "translateX(100%)",
      transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
      zIndex: 1000
    }
  };

  // Responsive breakpoints
  const bp = window.innerWidth;
  const isMobile = bp < 768;
  const isTablet = bp < 1024;

  return (
    <div style={styles.wrapper}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalSlideIn { to { transform: scale(1); } }
        @media (max-width: 768px) {
          .job-card:hover { transform: none !important; }
        }
        .job-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(37, 99, 235, 0.15);
          border-color: #2563eb;
        }
        input:focus {
          border-color: #2563eb !important;
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
        }
      `}</style>

      <div style={styles.container}>
        {/* Header */}
        <div style={{...styles.header, flexDirection: isMobile ? "column" : "row"}}>
          <h1 style={styles.title}>
            Job Opportunities <span style={{color: "#2563eb", fontSize: "0.8em"}}>({filteredJobs.length})</span>
          </h1>
          <button 
            onClick={() => setShowDrawer(true)}
            style={{ 
              background: `linear-gradient(135deg, #2563eb 0%, #1e40af 100%)`,
              color: "#fff", 
              padding: "16px 28px", 
              borderRadius: "16px", 
              cursor: "pointer", 
              border: "none",
              fontWeight: "600",
              fontSize: "16px",
              boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.3)",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            📋 My Applications ({appliedJobs.length})
          </button>
        </div>

        {/* Search Bar */}
        <input 
          type="text" 
          placeholder="🔍 Search by role, company or location..." 
          style={styles.searchBar} 
          value={searchQuery}
          onChange={(e) => {setSearchQuery(e.target.value); setCurrentPage(1);}}
        />

        {/* Loading */}
        {loading && (
          <div style={{textAlign: "center", padding: "60px 20px", color: "#64748b"}}>
            Loading jobs...
          </div>
        )}

        {/* Jobs Grid */}
        {!loading && (
          <>
            <div style={styles.grid}>
              {currentJobs.map(job => {
                const isApplied = appliedJobs.some(j => j.id === job.id);
                return (
                  <div key={job.id} style={styles.card} className="job-card">
                    <div style={{
                      ...styles.badge,
                      background: job.type === "Remote" ? "#10b981" : 
                                 job.type === "Hybrid" ? "#f59e0b" : "#2563eb",
                      color: "#fff"
                    }}>
                      {job.type}
                    </div>
                    <h3 style={{ margin: "0 0 12px 0", fontSize: "22px", fontWeight: "700", color: "#0f172a" }}>
                      {job.title}
                    </h3>
                    <p style={{ color: "#475569", fontSize: "16px", marginBottom: "20px", fontWeight: "600" }}>
                      {job.company} • {job.location}
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                      <span style={{ fontWeight: "800", color: "#059669", fontSize: "20px" }}>
                        {job.salary}
                      </span>
                      <button 
                        disabled={isApplied}
                        onClick={() => setSelectedJob(job)}
                        style={{ 
                          padding: "14px 28px", 
                          borderRadius: "12px", 
                          border: "none", 
                          background: isApplied ? "#f1f5f9" : "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
                          color: isApplied ? "#94a3b8" : "#fff",
                          cursor: isApplied ? "not-allowed" : "pointer",
                          fontWeight: "700",
                          fontSize: "15px",
                          boxShadow: isApplied ? "none" : "0 10px 25px -5px rgba(37, 99, 235, 0.3)"
                        }}
                      >
                        {isApplied ? "✅ Applied" : "🚀 Apply Now"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={styles.pagination}>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentPage(i + 1)}
                    style={{
                      padding: "12px 20px",
                      borderRadius: "12px",
                      border: currentPage === i + 1 ? "none" : "2px solid #e2e8f0",
                      background: currentPage === i + 1 ? 
                        "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)" : "#fff",
                      color: currentPage === i + 1 ? "#fff" : "#0f172a",
                      cursor: "pointer",
                      fontWeight: "600",
                      transition: "all 0.3s ease"
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div style={styles.overlay} onClick={() => setSelectedJob(null)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "28px", fontWeight: "800", color: "#0f172a" }}>
              Apply for {selectedJob.title}
            </h2>
            <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "18px" }}>
              at <strong>{selectedJob.company}</strong>
            </p>
            <form onSubmit={handleFinalApply}>
              <label style={{ fontSize: "15px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>
                Full Name *
              </label>
              <input name="fullName" required style={styles.input} placeholder="Enter your full name" />
              
              <label style={{ fontSize: "15px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>
                Email Address *
              </label>
              <input name="email" type="email" required style={styles.input} placeholder="your.email@example.com" />
              
              <label style={{ fontSize: "15px", fontWeight: "600", color: "#374151", marginBottom: "8px", display: "block" }}>
                Phone Number
              </label>
              <input name="phone" style={styles.input} placeholder="+92 300 1234567" />
              
              <div style={{ display: "flex", gap: "16px", marginTop: "24px" }}>
                <button 
                  type="button" 
                  onClick={() => setSelectedJob(null)} 
                  style={{ 
                    flex: 1, 
                    padding: "16px", 
                    borderRadius: "12px", 
                    border: "2px solid #e2e8f0", 
                    background: "#fff", 
                    color: "#374151",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={{ 
                    flex: 1, 
                    padding: "16px", 
                    borderRadius: "12px", 
                    border: "none", 
                    background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)", 
                    color: "#fff", 
                    fontWeight: "700",
                    fontSize: "16px",
                    cursor: "pointer",
                    boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.3)"
                  }}
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Applications Drawer */}
      {showDrawer && (
        <div style={styles.overlay} onClick={() => setShowDrawer(false)}>
          <div style={{...styles.drawer, transform: "translateX(0)"}} onClick={e => e.stopPropagation()}>
            <div style={{ 
              padding: "32px 32px 24px", 
              borderBottom: "1px solid #f1f5f9",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <h3 style={{ margin: 0, fontSize: "24px", fontWeight: "800" }}>My Applications</h3>
              <button 
                onClick={() => setShowDrawer(false)} 
                style={{ 
                  border: "none", 
                  background: "none", 
                  fontSize: "28px", 
                  cursor: "pointer",
                  color: "#64748b"
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ padding: "24px 32px", maxHeight: "calc(100vh - 140px)", overflowY: "auto" }}>
              {appliedJobs.length === 0 ? (
                <div style={{ textAlign: "center", color: "#64748b", padding: "60px 20px" }}>
                  <p style={{ fontSize: "18px", marginBottom: "16px" }}>No applications yet</p>
                  <p>Start applying to jobs above!</p>
                </div>
              ) : (
                appliedJobs.map((app, idx) => (
                  <div key={idx} style={{ 
                    padding: "24px", 
                    border: "1px solid #f1f5f9", 
                    borderRadius: "16px", 
                    marginBottom: "16px",
                    background: "#fafbfc"
                  }}>
                    <div style={{ fontWeight: "800", fontSize: "18px", marginBottom: "8px" }}>
                      {app.title}
                    </div>
                    <div style={{ color: "#64748b", fontSize: "14px", marginBottom: "12px" }}>
                      {app.company} • {app.location}
                    </div>
                    <div style={{ fontSize: "14px", color: "#374151" }}>
                      <strong>{app.userName}</strong> • {app.userEmail}
                      {app.phone && ` • ${app.phone}`}
                    </div>
                    <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "8px" }}>
                      Applied: {app.appliedAt}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}