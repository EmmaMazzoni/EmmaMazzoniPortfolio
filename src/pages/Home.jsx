import '../styles/Home.css';

const techStack = [
  { src: '/images/HTML.png', alt: 'HTML' },
  { src: '/images/CSS.png', alt: 'CSS' },
  { src: '/images/Java-Script.png', alt: 'JavaScript' },
  { src: '/images/Figma.png', alt: 'Figma' },
  { src: '/images/React.png', alt: 'React' },
  { src: '/images/Python.png', alt: 'Python' },
  { src: '/images/Java.png', alt: 'Java' },
  { src: '/images/C++.png', alt: 'C/C++' },
  { src: '/images/My-SQL.png', alt: 'MySQL' },
  { src: '/images/Illustrator.png', alt: 'Illustrator' },
];

export default function Home() {
  return (
    <div className="main-body">
      <div className="about-me">
        <h1>About Me</h1>
        <p>
          Hello! I'm Emma Mazzoni, a senior majoring in Computer Science at Penn State University,
          with a minor in Graphic Design.
          <br /><br />
          I am looking to secure a full time position in front-end software engineering or related
          fields. Feel free to explore my portfolio and connect with me.
        </p>
        <div id="tech-stack">
          <h2>Tech Stack</h2>
          <div id="folders">
            {techStack.map((item) => (
              <img key={item.alt} src={item.src} alt={item.alt} className="folder" />
            ))}
          </div>
        </div>
      </div>

      <div className="windows">
        <div className="window">
          <div className="window-title-bar">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <div className="window-content">
            <img src="/images/profile-photo.png" alt="Emma Mazzoni" />
          </div>
        </div>

        <div className="window-terminal">
          <div className="terminal-title-bar">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <div className="terminal-content">
            <p id="terminal-title">Terminal</p>
            <p className="terminal-text">&gt; npm start</p>
            <p className="terminal-text">&gt; Booting up Mazzoni.dev ...</p>
            <p className="terminal-text">&gt; Connecting creativity with code</p>
            <p className="terminal-text">&gt; Front-End Engineer | Designer</p>
            <p className="terminal-text">
              &gt; Portfolio ready!{' '}
              <span className="terminal-command">Let's build something awesome!</span>
            </p>
            <p className="terminal-text">&gt; |</p>
          </div>
        </div>
      </div>
    </div>
  );
}
