import { Link } from 'react-router-dom'
import projects from '../data.js'

function CodePanel() {
  return <div className="hero-visual" aria-label="Abstract developer dashboard illustration">
    <div className="visual-top"><span className="window-dots"><i></i><i></i><i></i></span><span className="mono">saurav.dev / overview</span><span className="live-pill"><b></b> BUILDING</span></div>
    <div className="visual-body">
      <div className="code-label mono">// A little about me</div>
      <div className="code-line"><span className="code-purple">const</span> <span className="code-green">developer</span> = {'{'}</div>
      <div className="code-line indent"><span className="code-blue">name</span>: <span className="code-yellow">"Saurav Luitel"</span>,</div>
      <div className="code-line indent"><span className="code-blue">field</span>: <span className="code-yellow">"Computer Engineering"</span>,</div>
      <div className="code-line indent"><span className="code-blue">basedIn</span>: <span className="code-yellow">"South Korea"</span>,</div>
      <div className="code-line indent"><span className="code-blue">curiosity</span>: <span className="code-yellow">"∞"</span></div>
      <div className="code-line">{'}'}</div>
      <div className="terminal-divider"></div>
      <div className="terminal-status"><span className="terminal-check">✓</span><span>Ready to learn something new</span><span className="cursor-block"></span></div>
    </div>
    <div className="visual-bottom"><span className="mono">GACHON UNIVERSITY</span><span className="visual-bottom-right">SEOUL METRO AREA · KR</span></div>
    <div className="floating-chip chip-one"><span>✳</span> Curious by default</div>
    <div className="floating-chip chip-two"><span>⌘</span> Code · Learn · Repeat</div>
  </div>
}

export default function Home() {
  return <>
    <section className="hero-section">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"></span> COMPUTER ENGINEERING STUDENT</div>
        <p className="hero-greeting">Hello, I'm</p>
        <h1>Saurav<br/><span>Luitel.</span></h1>
        <p className="hero-description">I’m a Computer Engineering student at Gachon University, interested in building useful things with code and learning how technology works under the hood.</p>
        <div className="hero-actions"><Link className="button button-dark" to="/projects">Explore my work <span>↗</span></Link><Link className="button button-light" to="/contact">Get in touch</Link></div>
        <div className="hero-meta"><span><i className="status-dot"></i> Open to learning & collaboration</span><span className="mono">37°27' N · SOUTH KOREA</span></div>
      </div>
      <CodePanel />
      <div className="hero-index mono">PORTFOLIO / 2026 <span>—</span> 01</div>
    </section>
    <section className="intro-strip"><span className="section-kicker">A QUICK INTRO</span><p>Curiosity first. <em>Build, break, understand, improve.</em></p><Link to="/about" className="text-link">More about me <span>↗</span></Link></section>
    <section className="featured-section">
      <div className="section-heading"><div><span className="section-kicker">SELECTED WORK</span><h2>Things I’ve been<br/><em>working on.</em></h2></div><Link className="text-link" to="/projects">View all projects <span>↗</span></Link></div>
      <div className="featured-grid">{projects.map((project, i) => <article className="featured-card" key={project.id}><div className="featured-card-top"><span className="mono">{project.number}</span><span className="card-arrow">↗</span></div><div className={`project-art art-${i+1}`}><span className="art-symbol">{i === 0 ? '♡' : i === 1 ? '</>' : '✳'}</span><span className="art-caption mono">{project.category.toUpperCase()}</span></div><div className="featured-card-content"><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.technologies.slice(0,3).map(t=><span key={t}>{t}</span>)}</div><Link to={`/projects/${project.id}`} className="card-link">Project details <span>→</span></Link></div></article>)}</div>
    </section>
    <section className="home-bottom"><div><span className="section-kicker">HAVE SOMETHING IN MIND?</span><h2>Let’s make<br/><em>something useful.</em></h2></div><Link to="/contact" className="button button-dark">Start a conversation <span>↗</span></Link></section>
  </>
}
