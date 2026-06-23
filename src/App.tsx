import React, { useEffect, useState } from "react";
import CVUpload from "./components/CvUpload";
import JobList from "./components/JobList";
import CVAnalysis from "./components/CvAnalysis";
import { getJobs } from "./services/api";
import { analyzeCV, matchJobs } from "./utils/aiMatcher";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, Brain, Filter, MapPin, DollarSign, Clock } from "lucide-react";


export default function App() {
  const [cvText, setCVText] = useState("");
  const [jobs, setJobs] = useState([]);
  const [skills, setSkills] = useState([]);
  const [matchedJobs, setMatchedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ location: "", type: "", salary: "" });

  useEffect(() => {
    getJobs().then(setJobs);
  }, []);

  useEffect(() => {
    if (cvText) {
      setLoading(true);
      setTimeout(() => {
        const detectedSkills = analyzeCV(cvText);
        setSkills(detectedSkills);
        const matched = matchJobs(jobs, detectedSkills);
        setMatchedJobs(matched);
        setLoading(false);
      }, 1800);
    }
  }, [cvText, jobs]);

  const filteredJobs = matchedJobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(filters.location.toLowerCase()) ||
    (!filters.type || job.type.toLowerCase().includes(filters.type.toLowerCase())) ||
    (!filters.salary || job.salary.toLowerCase().includes(filters.salary.toLowerCase()))
  );

  const AdvancedStyles = {
    mainWrapper: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 30%, #334155 70%, #475569 100%)",
      color: "#f8fafc",
      fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      position: "relative",
      overflowX: "hidden"
    },
    navbarSpacer: {
      height: "80px"
    },
    container: {
      maxWidth: "1400px",
      margin: "0 auto",
      padding: { xs: "80px 16px 60px", sm: "100px 24px 60px", lg: "100px 40px 60px" },
      width: "100%",
      position: "relative",
      zIndex: 2
    },
    hero: {
      textAlign: "center",
      marginBottom: { xs: "60px", lg: "80px" },
      position: "relative"
    },
    badge: {
      background: "linear-gradient(135deg, rgba(37, 99, 235, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)",
      backdropFilter: "blur(20px)",
      color: "#60a5fa",
      padding: "12px 28px",
      borderRadius: "50px",
      fontSize: "15px",
      fontWeight: "800",
      border: "1px solid rgba(96, 165, 250, 0.3)",
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      boxShadow: "0 20px 40px -10px rgba(37, 99, 235, 0.2)",
      marginBottom: "24px"
    },
    mainTitle: {
      fontSize: { xs: "32px", sm: "42px", lg: "64px" },
      fontWeight: "900",
      lineHeight: 1.1,
      margin: "0 0 24px 0",
      background: "linear-gradient(135deg, #ffffff 0%, #e2e8f0 50%, #cbd5e1 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      letterSpacing: "-0.03em"
    },
    subtitle: {
      fontSize: { xs: "16px", lg: "20px" },
      maxWidth: "700px",
      margin: "0 auto 48px",
      color: "#94a3b8",
      lineHeight: 1.7
    },
    searchContainer: {
      maxWidth: "600px",
      margin: "0 auto 40px",
      position: "relative"
    },
    searchBar: {
      width: "100%",
      padding: "20px 28px",
      borderRadius: "24px",
      border: "2px solid rgba(255,255,255,0.1)",
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(20px)",
      color: "#f8fafc",
      fontSize: "16px",
      outline: "none",
      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
    },
    controls: {
      display: "flex",
      gap: "16px",
      flexWrap: "wrap",
      alignItems: "center",
      marginBottom: "40px",
      padding: "20px",
      background: "rgba(255,255,255,0.05)",
      borderRadius: "24px",
      backdropFilter: "blur(20px)"
    },
    filterBtn: {
      padding: "12px 20px",
      borderRadius: "20px",
      border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(255,255,255,0.05)",
      color: "#f8fafc",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: "600",
      fontSize: "14px",
      whiteSpace: "nowrap"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: { xs: "1fr", lg: cvText ? "420px 1fr" : "1fr" },
      gap: { xs: "32px", lg: "60px" },
      alignItems: "start"
    },
    sidebar: {
      position: "sticky",
      top: "120px",
      zIndex: 10,
      height: "fit-content"
    },
    statsBar: {
      display: "flex",
      gap: "24px",
      justifyContent: { xs: "center", lg: cvText ? "flex-end" : "center" },
      marginBottom: "40px",
      flexWrap: "wrap"
    },
    stat: {
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(20px)",
      padding: "20px 24px",
      borderRadius: "20px",
      border: "1px solid rgba(255,255,255,0.1)",
      textAlign: "center",
      minWidth: "140px"
    },
    footer: {
      padding: "60px 20px 40px",
      borderTop: "1px solid rgba(255,255,255,0.08)",
      textAlign: "center",
      background: "rgba(15, 23, 42, 0.9)",
      backdropFilter: "blur(30px)",
      marginTop: "60px"
    }
  };

  return (
    <div style={AdvancedStyles.mainWrapper}>
      {/* Navbar Spacer */}
      <div style={AdvancedStyles.navbarSpacer} />
      
      {/* Animated Background */}
      <motion.div 
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1
        }}
        animate={{
          background: [
            "radial-gradient(circle at 20% 80%, rgba(120,119,198,0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, rgba(120,119,198,0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 40%, rgba(120,119,198,0.3) 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(37,99,235,0.3); }
          50% { box-shadow: 0 0 40px rgba(37,99,235,0.6); }
        }
        .spinner {
          width: 56px; height: 56px;
          border: 4px solid rgba(255,255,255,0.1);
          border-top: 4px solid #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 24px;
        }
        input:focus {
          border-color: #2563eb !important;
          box-shadow: 0 0 0 4px rgba(37,99,235,0.2) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns"] { 
            grid-template-columns: 1fr !important; 
          }
        }
        @media (max-width: 640px) {
          .controls { flex-direction: column; align-items: stretch; }
          .filter-btn { justify-content: center; }
        }
      `}</style>

      

      <div style={AdvancedStyles.container}>
        {/* Hero Section */}
        <motion.section style={AdvancedStyles.hero} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <motion.div style={AdvancedStyles.badge} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
            <Sparkles size={20} /> Next-Gen AI Recruitment
          </motion.div>
          
          <motion.h1 style={AdvancedStyles.mainTitle} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
            Find Your <span style={{ 
              background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>Dream Job</span>
          </motion.h1>
          
          <motion.p style={AdvancedStyles.subtitle} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            Upload CV → AI Analysis → Perfect Matches in seconds
          </motion.p>

          <motion.div style={AdvancedStyles.searchContainer} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Search size={22} style={{ position: "absolute", left: "24px", color: "#94a3b8", zIndex: 2 }} />
              <input
                style={AdvancedStyles.searchBar}
                placeholder="Search jobs, companies, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.div>
        </motion.section>

        {/* Controls & Filters */}
        <motion.div style={AdvancedStyles.controls} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <motion.button style={AdvancedStyles.filterBtn} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Filter size={18} /> Filters ({Object.values(filters).filter(Boolean).length})
          </motion.button>
          
          <motion.button style={AdvancedStyles.filterBtn} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <MapPin size={18} /> {filters.location || "All Pakistan"}
          </motion.button>
          
          <motion.button style={AdvancedStyles.filterBtn} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <DollarSign size={18} /> {filters.salary || "All Salaries"}
          </motion.button>
          
          <motion.button style={AdvancedStyles.filterBtn} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Clock size={18} /> {filters.type || "All Types"}
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div style={AdvancedStyles.statsBar} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <motion.div style={AdvancedStyles.stat} whileHover={{ scale: 1.05 }}>
            <div style={{ fontSize: "28px", fontWeight: "900", color: "#10b981" }}>{skills.length}</div>
            <div style={{ fontSize: "14px", color: "#94a3b8" }}>Skills Found</div>
          </motion.div>
          
          <motion.div style={AdvancedStyles.stat} whileHover={{ scale: 1.05 }}>
            <div style={{ fontSize: "28px", fontWeight: "900", color: "#2563eb" }}>{filteredJobs.length}</div>
            <div style={{ fontSize: "14px", color: "#94a3b8" }}>Perfect Matches</div>
          </motion.div>
          
          <motion.div style={AdvancedStyles.stat} whileHover={{ scale: 1.05 }}>
            <div style={{ fontSize: "28px", fontWeight: "900", color: "#f59e0b" }}>{jobs.length}+</div>
            <div style={{ fontSize: "14px", color: "#94a3b8" }}>Total Jobs</div>
          </motion.div>
        </motion.div>

        {/* Main Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cvText ? "with-cv" : "without-cv"}
            style={AdvancedStyles.grid}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
          >
            <motion.section style={AdvancedStyles.sidebar} initial={{ x: -40 }} animate={{ x: 0 }} transition={{ duration: 0.6 }}>
              <CVUpload setCVText={setCVText} />
              {cvText && <CVAnalysis skills={skills} />}
            </motion.section>

            <motion.section initial={{ x: 40 }} animate={{ x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              {loading ? (
                <motion.div style={{ 
                  textAlign: "center", 
                  padding: "120px 40px", 
                  minHeight: "500px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }} initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                  <div className="spinner" />
                  <motion.div style={{ fontSize: "22px", fontWeight: "800", color: "#60a5fa", marginTop: "24px" }}
                    animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Brain size={28} style={{ display: "inline", marginRight: "8px" }} />
                    AI Analyzing Your Profile...
                  </motion.div>
                </motion.div>
              ) : (
                <JobList jobs={filteredJobs} />
              )}
            </motion.section>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <motion.footer style={AdvancedStyles.footer} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
        <motion.div style={{ 
          fontSize: "28px", 
          fontWeight: "900", 
          marginBottom: "24px",
          background: "linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }} whileHover={{ scale: 1.02 }}>
          Job<span style={{ color: "#2563eb" }}>Match</span>
        </motion.div>
        
        <div style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap", marginBottom: "20px" }}>
          {["Privacy", "Terms", "Support", "API"].map((link) => (
            <motion.a key={link} href="#" style={{ color: "#64748b", textDecoration: "none", fontWeight: "600" }}
              whileHover={{ color: "#2563eb", scale: 1.1 }}
            >
              {link}
            </motion.a>
          ))}
        </div>
        
        <p style={{ color: "#475569", fontSize: "14px", opacity: 0.8 }}>
          © {new Date().getFullYear()} JobMatch AI - Pakistan's #1 Job Platform
        </p>
      </motion.footer>
    </div>
  );
}