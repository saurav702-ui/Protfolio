import { Link } from 'react-router-dom'

const skillGroups = [
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { title: 'Programming & Data', items: ['Python', 'C++', 'SQL', 'MongoDB'] },
  { title: 'Tools & Workflow', items: ['Git', 'GitHub', 'VS Code', 'MongoDB Compass'] }
]

export default function About() {
  return <section className="content-page about-page">
    <div className="page-intro"><span className="section-kicker">A LITTLE CONTEXT</span><h1>About <em>me.</em></h1><p className="page-lead">A student, a curious mind, and a work in progress.</p></div>
    <div className="about-layout"><div className="about-main"><h2>Hey, I’m Saurav.</h2><p>I’m studying Computer Engineering at Gachon University in South Korea. I enjoy understanding how software is put together — from the structure of a web page to the logic behind a program and the data that supports it.</p><p>Most of my experience so far comes from coursework, personal experiments, and building small projects. I like learning by making something, running into problems, and figuring out how to solve them.</p><p>I’m still exploring which areas of software engineering interest me most. For now, I’m focused on strengthening my fundamentals and becoming more confident building complete applications.</p><div className="about-quote">“The best way to understand something is to try building it.”</div></div><aside className="about-aside"><div className="info-card"><span className="section-kicker">CURRENTLY</span><h3>Learning & building.</h3><p>Computer Engineering<br/>Gachon University<br/>South Korea</p><div className="info-divider"></div><span className="mono">STUDENT ID</span><strong>202537255</strong></div><div className="info-card info-card-muted"><span className="section-kicker">INTERESTS</span><div className="interest-list"><span>Web development</span><span>Software fundamentals</span><span>Data & databases</span><span>Problem solving</span></div></div></aside></div>
    <div className="skills-section"><div className="section-heading"><div><span className="section-kicker">TOOLS IN MY TOOLBOX</span><h2>Skills I’m <em>growing.</em></h2></div><p>These are technologies and tools I’ve studied or used in coursework and projects. I’m continuing to deepen my understanding.</p></div><div className="skill-groups">{skillGroups.map(group=><div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div>
    <div className="page-end-link"><span>Want to see what I’ve made?</span><Link to="/projects" className="text-link">Browse projects ↗</Link></div>
  </section>
}
