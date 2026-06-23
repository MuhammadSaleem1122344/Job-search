import React, { useState, useRef, useCallback, useEffect } from "react";
import { pdfjs } from "react-pdf";
import { Upload, Zap, CheckCircle } from "lucide-react";

// PDF Worker Fix
pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

export default function CVUpload({ setCVText, setCVJobs }) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [parsing, setParsing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const extractSkills = (text) => {
    const skills = [
      "react",
      "javascript",
      "nodejs",
      "python",
      "java",
      "php",
      "html",
      "css",
      "sql",
      "mongodb",
      "mysql",
      "docker",
      "kubernetes",
      "aws",
      "azure",
      "angular",
      "vue",
      "typescript",
      "nextjs",
      "tailwind",
      "bootstrap",
      "git",
      "jenkins",
      "firebase",
    ];

    return [
      ...new Set(
        skills
          .filter((skill) =>
            text.toLowerCase().includes(skill.toLowerCase())
          )
          .map((skill) => skill.toUpperCase())
      ),
    ];
  };

  const extractJobHistory = (text) => {
    const patterns = [
      /(\w+\s+(?:Software|Senior|Lead|Fullstack|Frontend|Backend|DevOps|Designer)\s+(?:Engineer|Developer|Architect|Manager))(?:\s+at\s+(\w+(?:\s+\w+)?))?/gi,
      /(?:Experience|worked)\s+at\s+(\w+(?:\s+\w+)?)/gi,
    ];

    let matches = [];

    patterns.forEach((pattern) => {
      const found = text.match(pattern) || [];
      matches = [...matches, ...found];
    });

    return matches.slice(0, 5);
  };

  const handleFile = useCallback(
    async (file) => {
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        setError("File too large. Maximum 5MB allowed.");
        return;
      }

      setFileName(file.name);
      setParsing(true);
      setError("");
      setUploadProgress(20);

      try {
        const preview = URL.createObjectURL(file);
        setPreviewUrl(preview);

        setUploadProgress(50);

        let extractedText = "";

        // PDF
        if (
          file.type === "application/pdf" ||
          file.name.toLowerCase().endsWith(".pdf")
        ) {
          const arrayBuffer = await file.arrayBuffer();

          const pdf = await pdfjs.getDocument({
            data: arrayBuffer,
          }).promise;

          setUploadProgress(70);

          for (let i = 1; i <= Math.min(pdf.numPages, 3); i++) {
            const page = await pdf.getPage(i);

            const textContent = await page.getTextContent();

            const pageText = textContent.items
              .map((item) => item.str || "")
              .join(" ");

            extractedText += pageText + "\n";
          }
        }

        // TXT / MD
        else if (
          file.type === "text/plain" ||
          file.name.toLowerCase().endsWith(".txt") ||
          file.name.toLowerCase().endsWith(".md")
        ) {
          extractedText = await file.text();
        }

        // DOCX placeholder
        else if (file.name.toLowerCase().endsWith(".docx")) {
          extractedText =
            "DOCX detected. Install mammoth package for full text extraction.";
        }

        else {
          extractedText = await file.text();
        }

        setUploadProgress(100);

        const skills = extractSkills(extractedText);
        const jobs = extractJobHistory(extractedText);

        setCVText(extractedText);

        setCVJobs({
          skills,
          jobs,
          fileName: file.name,
          fileType: file.type,
        });

        setTimeout(() => {
          setParsing(false);
          setUploadProgress(0);
        }, 1500);
      } catch (err) {
        console.error("File parsing error:", err);

        setError(
          "Failed to parse file. Please upload a valid PDF, TXT or DOCX file."
        );

        setParsing(false);
        setUploadProgress(0);
      }
    },
    [setCVText, setCVJobs]
  );

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
  };

  const dragHandlers = {
    onDragOver: (e) => {
      e.preventDefault();
      setIsDragging(true);
    },

    onDragLeave: (e) => {
      e.preventDefault();
      setIsDragging(false);
    },

    onDrop: (e) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];

      if (file) {
        handleFile(file);
      }
    },
  };

  return (
    <div style={{ width: "100%" }}>
      <div
        {...dragHandlers}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: isDragging
            ? "3px dashed #2563eb"
            : "3px dashed rgba(59,130,246,.4)",
          borderRadius: "24px",
          padding: "40px",
          textAlign: "center",
          cursor: "pointer",
          background: "#fff",
          transition: "0.3s",
        }}
      >
        <div style={{ marginBottom: "20px" }}>
          {parsing ? (
            <Zap size={50} />
          ) : fileName ? (
            <CheckCircle size={50} />
          ) : (
            <Upload size={50} />
          )}
        </div>

        <h2>
          {parsing
            ? "Analyzing CV..."
            : fileName
            ? `✅ ${fileName}`
            : "Drop Your CV Here"}
        </h2>

        <p>
          {parsing
            ? "Extracting skills and experience..."
            : "PDF, TXT, DOCX • Drag & Drop or Click"}
        </p>

        {uploadProgress > 0 && (
          <div
            style={{
              width: "100%",
              height: "8px",
              background: "#e5e7eb",
              borderRadius: "10px",
              overflow: "hidden",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                width: `${uploadProgress}%`,
                height: "100%",
                background: "#10b981",
                transition: "0.4s",
              }}
            />
          </div>
        )}

        {error && (
          <div
            style={{
              marginTop: "15px",
              color: "red",
            }}
          >
            {error}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.docx,.md"
          style={{ display: "none" }}
          onChange={handleUpload}
        />
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "15px",
          color: "#64748b",
        }}
      >
        🔒 Secure • AI Powered • Instant Analysis
      </div>
    </div>
  );
}