import profilePic from "../images/profile-pic.jpg";

export default function Header() {
  return (
    <div className="image-wrapper">
      <div className="image-container">
        <img src={profilePic} alt="Profile" className="profile-pic" />
        <div className="gradient-overlay"></div>
      </div>
      <div className="header">
        <h2>Manolo Smith</h2>
        <h4>Frontend Developer</h4>
        <p>manolo.website</p>
        <button>Email</button>
      </div>
    </div>
  );
}
