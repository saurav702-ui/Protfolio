const milestones = [
  { year: '2025', label: 'THE BEGINNING', title: 'Started Computer Engineering', description: 'Began my university journey at Gachon University and started building a foundation in computing, programming, and problem solving.', mark: '01' },
  { year: '2025', label: 'WEB FOUNDATIONS', title: 'Built my first web projects', description: 'Started working with HTML, CSS, and JavaScript, learning how to turn ideas and layouts into interactive web pages.', mark: '02' },
  { year: '2025–26', label: 'CORE CONCEPTS', title: 'Explored programming & databases', description: 'Studied C++, Python, data structures, SQL, database design, normalization, and MongoDB through classes and practice.', mark: '03' },
  { year: '2026', label: 'BUILDING WITH REACT', title: 'Worked with modern web tools', description: 'Practiced React, routing, component-based interfaces, and GitHub Pages while developing coursework projects.', mark: '04' },
  { year: 'NEXT', label: 'WHAT’S AHEAD', title: 'Keep learning. Keep shipping.', description: 'Continue improving my programming fundamentals, build more complete applications, and explore the areas of software engineering that excite me.', mark: '05' }
]
export default function Journey() {
  return <section className="content-page journey-page"><div className="page-intro"><span className="section-kicker">NOT A STRAIGHT LINE</span><h1>My learning <em>journey.</em></h1><p className="page-lead">A timeline of what I’ve explored so far — and what I’m looking forward to.</p></div><div className="timeline">{milestones.map(item=><article className="timeline-item" key={item.mark}><div className="timeline-marker mono">{item.mark}</div><div className="timeline-content"><div className="timeline-meta"><span className="mono">{item.year}</span><span>{item.label}</span></div><h2>{item.title}</h2><p>{item.description}</p></div></article>)}</div></section>
}
