import "./Projects.css";

function Projects() {
  const projects = [
    {
      name: "Real-time Network Intrusion Detection System (NIDS)",
      desc: "Designed an end-to-end anomaly-based intrusion detection system using Scapy for real-time packet capture. Engineered network traffic features and applied Isolation Forest for unsupervised anomaly detection. Simulated multiple cyber-attack scenarios and built a Streamlit dashboard for live monitoring and alert visualization.",
      link: "https://github.com/AKSHITHA9406/NIDS"
    },
    {
      name: "Hybrid Predictive Maintenance (NASA CMAPSS)",
      desc: "Developed a predictive maintenance system to estimate Remaining Useful Life (RUL) using multivariate time-series data. Applied feature engineering, degradation modeling, and regression-based machine learning techniques to improve prediction accuracy.",
      link: "https://github.com/AKSHITHA9406/Hybrid-Predictive-Maintainance-"
    },
    {
      name: "Job Profile Matcher (Transformer-based NLP)",
      desc: "Built a semantic similarity engine using Sentence-Transformer embeddings to match resumes with job descriptions. Implemented cosine similarity ranking for automated candidate-role matching and intelligent recommendations.",
      link: "https://github.com/AKSHITHA9406/job-profile-matcher-kaggle"
    },
    {
      name: "Smart Resume Builder with JD Compatibility",
      desc: "Developed a Java-based GUI application using AWT/Swing for structured resume creation. Integrated rule-based job description compatibility scoring and dynamic layout rendering.",
      link: "https://github.com/AKSHITHA9406/SMART-RESUME-BUILDER"
    }
  ];

  return (
    <div className="projects">
      <h1>My Projects</h1>

      <div className="grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.desc}</p>

            <a 
              href={project.link} 
              target="_blank" 
              rel="noreferrer"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;