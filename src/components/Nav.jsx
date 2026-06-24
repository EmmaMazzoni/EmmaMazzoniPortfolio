import { Link } from 'react-router-dom';
import '../styles/Nav.css';

export default function Nav() {
  return (
    <nav>
      <ul>
        <li>
          <a href="#">Resume</a>
          <ul className="dropdown-content">
            <li><a href="/2025_Resume.pdf" target="_blank" rel="noreferrer">Standard Resume</a></li>
            <li><a href="/Design_Resume.png" target="_blank" rel="noreferrer">Design Resume</a></li>
          </ul>
        </li>
        <li>
          <a href="https://github.com/EmmaMazzoni" target="_blank" rel="noreferrer">Coding Work</a>
        </li>
        <li className="logo-link">
          <Link to="/"><img src="/Mazzoni_Logo.png" alt="Mazzoni" width="500" /></Link>
        </li>
        <li>
          <Link to="/design-work">Design Work</Link>
        </li>
        <li>
          <a href="#">Contact</a>
          <ul className="dropdown-content">
            <li><a href="http://www.linkedin.com/in/emma-m-5387941b2" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="mailto:emazzonix7@gmail.com">Email</a></li>
          </ul>
        </li>
      </ul>
    </nav>
  );
}
