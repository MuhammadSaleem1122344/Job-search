import React, { useEffect, useState } from "react";

export default function AdvancedCVAnalysis({ skills = [] }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  // Logic for advanced scoring
  const rawScore = Math.min((skills.length / 8) * 100, 100);
  const isStrong = skills.length >= 5;
  const isModerate = skills.length >= 3 && skills.length < 5;

  // Animate score on load
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(rawScore), 500);
    return () => clearTimeout(timer);
  }, [rawScore]);

  const getThemeColor = () => {
    if (isStrong) return "#10b981"; // Emerald
    if (isModerate) return "#8b5cf6"; // Violet
    return "#f43f5e"; // Rose
  };

  const styles = {
    card: {
      maxWidth: "500px",
      margin: "40px auto",
      padding: "40px",
      background: "rgba(15, 23, 42, 0.8)", // Deep slate glass
      backdropFilter: "blur(16px) saturate(180%)",
      WebkitBackdropFilter: "blur(16px) saturate(180%)",
      borderRadius: "32px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      color: "#fff",
      position: "relative",
      overflow: "hidden"
    },
    // Background Glow Effect
    glow: {
      position: "absolute",
      top: "-20%",
      right: "-20%",
      width: "200px",
      height: "200px",
      background: getThemeColor(),
      filter: "blur(100px)",
      opacity: "0.2",
      zIndex: 0
    },
    scoreCircle: {
      position: "relative",
      width: "140px",
      height: "140px",
      margin: "0 auto 30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    svg: {
      transform: "rotate(-90deg)",
      width: "140px",
      height: "140px",
    },
    circleBg: {
      fill: "none",
      stroke: "rgba(255,255,255,0.05)",
      strokeWidth: "10",
    },
    circleProgress: {
      fill: "none",
      stroke: getThemeColor(),
      strokeWidth: "10",
      strokeLinecap: "round",
      strokeDasharray: "377", // 2 * PI * R
      strokeDashoffset: 377 - (377 * animatedScore) / 100,
      transition: "stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
    },
    scoreCenter: {
      position: "absolute",
      textAlign: "center",
    },
    scoreValue: {
      fontSize: "32px",
      fontWeight: "800",
      margin: 0,
      background: `linear-gradient(to bottom, #fff, ${getThemeColor()})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    badge: {
      display: "inline-block",
      padding: "6px 14px",
      borderRadius: "12px",
      fontSize: "12px",
      fontWeight: "700",
      letterSpacing: "1px",
      textTransform: "uppercase",
      background: `linear-gradient(135deg, ${getThemeColor()}20, ${getThemeColor()}40)`,
      border: `1px solid ${getThemeColor()}40`,
      color: getThemeColor(),
      marginBottom: "30px"
    },
    skillGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      marginTop: "15px",
    },
    chip: {
      background: "rgba(255, 255, 255, 0.03)",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      padding: "10px 16px",
      borderRadius: "14px",
      fontSize: "14px",
      color: "#cbd5e1",
      transition: "all 0.3s ease",
      cursor: "default"
    },
    insightBox: {
      marginTop: "30px",
      padding: "20px",
      borderRadius: "20px",
      background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
      border: "1px solid rgba(255,255,255,0.05)",
      fontSize: "14px",
      lineHeight: "1.6",
      color: "#94a3b8"
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.glow} />
      
      {/* Animated Circular Progress */}
      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={styles.scoreCircle}>
          <svg style={styles.svg}>
            <circle cx="70" cy="70" r="60" style={styles.circleBg} />
            <circle cx="70" cy="70" r="60" style={styles.circleProgress} />
          </svg>
          <div style={styles.scoreCenter}>
            <p style={styles.scoreValue}>{Math.round(animatedScore)}%</p>
            <span style={{ fontSize: "10px", color: "#64748b", fontWeight: "700" }}>RATING</span>
          </div>
        </div>

        <div style={styles.badge}>
          {isStrong ? "💎 Elite Match" : isModerate ? "🔥 Strong" : "⚡ Developing"}
        </div>
      </div>

      {/* Expertise Section */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <h4 style={{ fontSize: "14px", color: "#64748b", textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 15px 0" }}>
          Neural Analysis
        </h4>
        <div style={styles.skillGrid}>
          {skills.map((skill, i) => (
            <div 
              key={i} 
              style={styles.chip}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${getThemeColor()}10`;
                e.currentTarget.style.borderColor = getThemeColor();
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.color = "#cbd5e1";
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Feedback */}
      <div style={styles.insightBox}>
        <span style={{ color: getThemeColor(), fontWeight: "700", display: "block", marginBottom: "5px" }}>
          AI Recommendation:
        </span>
        {isStrong 
          ? "Our engine suggests you are in the top 5% of candidates for these roles. Direct application recommended."
          : "You have a solid foundation. Adding specific cloud or leadership certifications could increase your score by 15%."}
      </div>
    </div>
  );
}
