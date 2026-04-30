import { useState } from "react";
import "./Team.css";

const Leaders = [
  {
    img: "src/pictur/Iyed Dyaf.png",
    name: "Iyed Diaf",
    position: "Full Stack Developer",
    category: "Development",
    description: "Passionate about building scalable web applications",
    skills: ["React", "Node.js", "TypeScript"],
  },
  {
    img: "src/pictur/Abdelmadjid Ibadiane.png",
    name: "Abdelmadjid Ibadaine",
    position: "UI/UX Designer",
    category: "Design",
    description: "Creating beautiful and intuitive user experiences",
    skills: ["Figma", "Adobe XD", "Design Systems"],
  },
  {
    img: "src/pictur/Mehdi Afanah.png",
    name: "Mehdi Afanah",
    position: "AI/ML Engineer",
    category: "AI/ML",
    description: "Building intelligent systems and machine learning models",
    skills: ["Python", "TensorFlow", "PyTorch"],
  },
  {
    img: "src/pictur/Asma Kara.png",
    name: "Asma Kara",
    position: "DevOps Engineer",
    category: "DevOps",
    description: "Ensuring smooth deployments and infrastructure",
    skills: ["Docker", "Kubernetes", "AWS"],
  },
  {
    img: "src/pictur/Selme Djiab.png",
    name: "Selme Djiab",
    position: "Mobile Developer",
    category: "Mobile",
    description: "Creating seamless mobile experiences",
    skills: ["React Native", "Flutter", "Swift"],
  },
  {
    img: "src/pictur/Okba Boukerma.png",
    name: "Okba Boukerma",
    position: "Data Scientist",
    category: "Data",
    description: "Extracting insights from complex data",
    skills: ["Python", "R", "SQL"],
  },
];


function Leader({ img, name, position, description, skills }) {
  return (
    <div className="leader-card">
     
      <div className="leader-img-wrapper">
        <img src={img} className="leader-img"/>
        <div className="leader-overlay" />
      </div>

      <div className="leader-info">
        <h3 className="leader-name">{name}</h3>
        <h4 className="leader-position">{position}</h4>
        <p className="leader-desc">{description}</p>
        <div className="leader-skills">
          {skills.map((skill) => (
            <span key={skill} className="skill-badge">{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}


function Team() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Development", "Design", "AI/ML", "DevOps", "Mobile", "Data"];

 
  const filtered = activeFilter === "All"
    ? Leaders
    : Leaders.filter((l) => l.category === activeFilter);

  return (
    <div className="team">
     
      <div className="team-header">
        <h1>Our Team</h1>
        <div className="title-line" />
      </div>

      
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

     
      <div className="leaders-grid">
        {filtered.map((leader) => (
          <Leader
            key={leader.name}
            img={leader.img}
            name={leader.name}
            position={leader.position}
            description={leader.description}
            skills={leader.skills}
          />
        ))}
      </div>
    </div>
  );
}

export default Team;