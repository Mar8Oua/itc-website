import "./Board.css";
import { useState } from "react";


const members2025 = [
  { id: 1, name: "Abderrahmane Yazi", position: "President", field: "Data Science", level: "M1" , img: "src/pictur/Overlay+Shadow.png"},
  { id: 2, name: "Ayoub Miliani", position: "Vice President & Sponsoring Manager", field: "UI/UX Designer", level: "", img: "src/pictur/Overlay+Shadow (1).png" },
  { id: 3, name: "Adam Timtaoucine", position: "Tech Lead", field: "Data Science & NLP", level: "M1", img: "src/pictur/Overlay+Shadow (2).png" },
  { id: 4, name: "Nour El Houda Cherrati", position: "Tech Lead", field: "Cyber Security", level: "4th ING", img: "src/pictur/Overlay+Shadow (3).png" },
  { id: 5, name: "Saber Menia", position: "Marketing Manager", field: "Front-End Developer & UI/UX Designer", level: "", img: "src/pictur/Overlay+Shadow (4).png" },
  { id: 6, name: "Okba Boukerma", position: "External Relations Manager", field: "Data Science", level: "3rd ING", img: "src/pictur/Overlay+Shadow (5).png" },
];

const members2024 = [
  { id: 1, name: "Member One", position: "President", field: "Computer Science", level: "M2" },
  { id: 2, name: "Member Two", position: "Vice President", field: "Information Technology", level: "M1" },
  { id: 3, name: "Member Three", position: "Tech Lead", field: "Cybersecurity", level: "3rd ING" },
  { id: 4, name: "Member Four", position: "Marketing Manager", field: "UI/UX Design", level: "4th ING" },
];


function Profile({ name, position, field, level, img }) {
  return (
    <div className="profile-card">
      
      <div className="profile-img-wrapper">
        <img
          src={img}
          className="profile-img"
        />
      </div>

      
      <h3 className="profile-name">{name}</h3>
      <p className="profile-position">{position}</p>
      <p className="profile-field">{field}</p>
      {level && <p className="profile-level">{level}</p>}

      
      <div className="profile-icons">
        <a href="#" className="icon-btn" title="Email">✉</a>
        <a href="#" className="icon-btn" title="LinkedIn">in</a>
      </div>
    </div>
  );
}


function Table({ year, members }) {
  const [isOpen, setIsOpen] = useState(true); 

  return (
    <div className="table-section">
    
      <div className="table-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="table-header-left">
          <span className="year-badge">{year}</span>
          <span className="members-count">{members.length} Members</span>
        </div>
        <span className="toggle-icon">{isOpen ? "∧" : "∨"}</span>
      </div>

     
      {isOpen && (
        <div className="profiles-grid">
          {members.map((member) => (
            <Profile
              key={member.id}
              name={member.name}
              position={member.position}
              field={member.field}
              level={member.level}
              img={member.img}
            />
          ))}
        </div>
      )}
    </div>
  );
}


function Board() {
  return (
    <div className="board">
   
      <div className="board-header">
        <h1>Executive <span className="red-text">Board</span></h1>
        <p>Meet the dedicated leaders driving ITC's vision and mission forward</p>
      </div>

     
      <div className="board-content">
        <Table year="2025-2026" members={members2025} />
        <Table year="2024-2025" members={members2024} />
      </div>
    </div>
  );
}

export default Board;