import "./Home.css";
import profile from "../assets/profile.jpeg";

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">
        <img src={profile} alt="Akshitha" className="profile" />
        <h1>Akshitha Kothapally</h1>
        <p className="tagline">
          B.Tech AI Student | ML & NLP Enthusiast 🚀
        </p>
      </div>

      {/* ABOUT ME */}
      <div className="card">
        <h2>About Me</h2>
        <p>
          I am a highly motivated Artificial Intelligence undergraduate at Mahindra University with a strong foundation in Machine Learning, Deep Learning, and Data Structures. I am passionate about building intelligent and scalable systems, and I enjoy tackling complex real-world problems through analytical thinking and innovative approaches. I continuously strive to strengthen my technical skills and stay updated with emerging advancements in AI and software engineering.
        </p>
      </div>

      {/* INTERESTS */}
      <div className="card">
        <h2>Research Interests</h2>
        <ul>
          <li>Machine Learning Systems</li>
          <li>Natural Language Processing</li>
          <li>Transformer Architectures</li>
          <li>Scalable Software Engineering</li>
        </ul>
      </div>

      {/* EDUCATION */}
      <div className="card">
        <h2>Education</h2>
        <p><b>Mahindra University</b> (2023–Present)</p>
        <p>B.Tech in Artificial Intelligence | CGPA: 7.92</p>
        <p>Class XII: 97.7% | Class X: 100%</p>
      </div>

      {/* SKILLS */}
      <div className="card">
        <h2>Skills</h2>
        <p><b>Languages:</b> Python, C, C++, Java, SQL</p>
        <p><b>Core CS:</b> Data Structures & Algorithms, OOP, Problem Solving</p>
        <p><b>AI/ML:</b> Machine Learning, Deep Learning, Transformers, Embeddings</p>
        <p><b>Tools:</b> Git, VS Code, Jupyter Notebook</p>
      </div>

      {/* ACHIEVEMENTS */}
      <div className="card">
        <h2>Achievements</h2>
        <ul>
          <li>Merit Scholarship – Top 10% (INR 1,00,000)</li>
          <li>Honourable Mention – NASA Space Settlement Contest</li>
        </ul>
      </div>

      {/* LEADERSHIP */}
      <div className="card">
        <h2>Leadership</h2>
        <p>Social Media Head – Women’s Football Club</p>
        <p>Team Member – Women’s Football Club</p>
      </div>

      {/* CONTACT */}
      <div className="card">
        <h2>Contact</h2>
        <p><b>Phone:</b> +91-8919847069</p>
        <p><b>Personal Email:</b> kothapallyakshitha09@gmail.com</p>
        <p><b>College Email:</b> se23uari057@mahindrauniversity.edu.in</p>

        <p>
          <b>GitHub:</b>{" "}
          <a href="https://github.com/AKSHITHA9406" target="_blank" rel="noreferrer">
            github.com/AKSHITHA9406
          </a>
        </p>

        <p>
          <b>LinkedIn:</b>{" "}
          <a href="https://linkedin.com/in/akshitha-kothapally" target="_blank" rel="noreferrer">
            linkedin.com/in/akshitha-kothapally
          </a>
        </p>
      </div>

    </div>
  );
}

export default Home;