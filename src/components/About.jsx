import "./About.css";

function Rectangle({ icon, title, description }) {
  return (
    <div>
      <img src={icon} alt="" />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function About() {
  return (
    <div className="About">
    <div className="about-header">
      <div><h1>About</h1><h1>ITC</h1></div>
      <p>The Innovation Technology Club is a dynamic community of passionate students dedicated to exploring the intersection of technology, creativity, and innovation.</p>
    </div>
    <Rectangle icon="" title="Our Story" description="ITC was started by a group of tech enthusiasts who wanted to bring together students of different backgrounds and provide them with an opportunity to learn, create, and innovate together. We hold workshops, hackathons, and projects that push our members to think outside the box and come up with real-world solutions to problems. We are not just a tech club; we are a club that values friendships, leadership, and making an impact in society."/>
      <div className="features">
        <Rectangle icon="src/pictur/Overlay (1).png" title="Our Mission" description="To encourage innovation and creativity through technology, by empowering students to build, learn, and grow together."/>
        <Rectangle icon="src/pictur/Overlay (2).png" title="Our Vision" description="Creating a vibrant community where technology and creativity meet, inspiring the next generation of innovators."/>
        <Rectangle icon="src/pictur/Overlay (3).png" title="Innovation First" description="We are a team that believes in breaking boundaries, exploring new technologies, and making ideas a reality."/>
        <Rectangle icon="src/pictur/Overlay.png" title="Community Driven" description="Building relationships through collaboration, knowledge sharing, and supporting one another."/>
      </div>
      
    </div>
  );
}

export default About;