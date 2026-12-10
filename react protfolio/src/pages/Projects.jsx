import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import projects from '../data.js'
import useFetch from '../hooks/useFetch.js'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const { data: repos, loading, error } = useFetch('https://api.github.com/users/saurav702-ui/repos?sort=updated&per_page=100')
  const categories = ['All', ...new Set(projects.map(p => p.category))]
  const visibleProjects = useMemo(() => filter === 'All' ? projects : projects.filter(p => p.category === filter), [filter])
  return <section className="content-page projects-page"><div className="page-intro"><span className="section-kicker">SELECTED WORK & EXPERIMENTS</span><h1>Projects & <em>practice.</em></h1><p className="page-lead">A few things I’ve built, contributed to, or used to learn something new.</p></div>
    <div className="filter-row" aria-label="Filter projects">{categories.map(category=><button key={category} onClick={()=>setFilter(category)} className={filter===category?'filter-active':''}>{category}</button>)}</div>
    <div className="project-grid">{visibleProjects.map(project=><article className="project-card" key={project.id}><div className="project-card-head"><span className="mono">PROJECT / {project.number}</span><span className="project-card-icon">↗</span></div><div className={`project-card-art art-${project.number}`}>{project.number === '01' ? '♡' : project.number === '02' ? '{ }' : '✳'}</div><div className="project-card-body"><span className="project-category">{project.category}</span><h2>{project.title}</h2><p>{project.description}</p><div className="tag-row">{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="project-card-actions"><Link to={`/projects/${project.id}`} className="text-link">View details ↗</Link><a href={project.github} target="_blank" rel="noreferrer" className="text-link">GitHub ↗</a></div></div></article>)}</div>
    <div className="repo-section"><div className="section-heading"><div><span className="section-kicker">FROM THE SOURCE</span><h2>Recent GitHub <em>repositories.</em></h2></div><a className="text-link" href="https://github.com/saurav702-ui" target="_blank" rel="noreferrer">Visit GitHub ↗</a></div>
      {loading && <p className="state-message">Loading public repositories…</p>}
      {error && <p className="state-message">GitHub repositories could not be loaded right now. You can still explore the featured projects above or visit my GitHub profile.</p>}
      {repos && <div className="repo-grid">{repos.slice(0,6).map(repo=><article className="repo-card" key={repo.id}><div><span className="repo-language-dot"></span><span className="mono">{repo.language || 'PROJECT'}</span></div><h3>{repo.name}</h3><p>{repo.description || 'A public repository from my GitHub profile.'}</p><div className="repo-meta"><span>☆ {repo.stargazers_count}</span><span>⑂ {repo.forks_count}</span><a href={repo.html_url} target="_blank" rel="noreferrer">Open ↗</a></div></article>)}</div>}
    </div>
  </section>
}
