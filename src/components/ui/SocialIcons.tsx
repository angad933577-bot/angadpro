import { FaGithub } from "react-icons/fa6";
import "../../styles/SocialIcons.css";

const SocialIcons = () => {

  return (
    <div className="icons-section">
      <nav className="social-icons" data-cursor="icons" id="social" aria-label="Social links">
        <span>
          <a
            href="https://github.com/angad933577-bot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub aria-hidden="true" />
          </a>
        </span>
      </nav>
    </div>
  );
};

export default SocialIcons;
