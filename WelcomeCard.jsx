import React from "react";
import "../styles/Welcomecard.css";
import { User } from "lucide-react";

const WelcomeCard = () => {
  return (
    <div className="welcome-card">

      {/* Avatar (same as profile) */}
      <div className="profile-avatar">
        <User size={60} />
      </div>

      {/* Text Section */}
      <div className="text-section">
        <h3>Welcome back</h3>
        <h2>Syed Ahmed Khan</h2>

        <span className="badge">Computer Science</span>
      </div>

    </div>
  );
};

export default WelcomeCard;