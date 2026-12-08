import "../../styles/About.css";

const profilePhotos = [
  "/images/angad-yadav.jpg",
  "/images/angad-yadav-01.jpg",
  "/images/angad-yadav-02.jpg",
  "/images/angad-yadav-03.jpg",
];

const About = () => (
  <div className="about-section" id="about">
    <div className="about-me">
      <h3 className="title">About Me</h3>
      <div className="profile-photos">
        {profilePhotos.map((src, index) => (
          <img key={src} className="profile-photo" src={src} alt={`Angad Yadav, photo ${index + 1}`} width="100" height="100" loading="lazy" />
        ))}
      </div>
      <p className="para">I am Angad, a software developer from Deoria Pandit. I build full-stack applications and explore email automation with n8n. I’m planning Taarloom OS, an AI operating system. One problem I want to explore is how an assistant can resume a task across apps after an interruption and tell which actions have already succeeded.</p>
      <p className="para">Live websites I’ve worked on include{" "}
        <a href="https://shikshase.com">ShikshaSe.com</a>,{" "}
        <a href="https://wedecor4u.com">wedecor4u.com</a>, and{" "}
        <a href="https://luxtronics.com">luxtronics.com</a>.
      </p>
      <ul className="about-facts" aria-label="Quick facts">
        <li><strong>BCA</strong> Cyber Security &amp; Forensics</li>
        <li><strong>MERN</strong> development</li>
        <li><strong>SHYRA</strong> modular AI experiment</li>
        <li><strong>Open</strong> to AI and automation internships</li>
      </ul>
    </div>
  </div>
);
export default About;
