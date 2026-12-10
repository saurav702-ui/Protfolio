import { Link, useParams } from 'react-router-dom'
import projects from '../data.js'
import useFetch from '../hooks/useFetch.js'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(item => item.id === id)
  const repoName = id === 'developer-portfolio' ? 'Protfolio' : id === 'web-programming' ? 'Web-programming' : null
  const { data: repo, loading } = useFetch(repoName ? `https://api.github.com/repos/saurav702-ui/${repoName}` : null)
  if (!project) return <section className="content-page"><div className="page-intro"><span className="section-kicker">PROJECT NOT FOUND</span><h1>Nothing <em>here.</em></h1><p className="page-lead">That project may have moved or the link may be incorrect.</p><Link to="/projects" className="button button-dark">Back to projects</Link></div></section>
  return <section className="content-page detail-page"><Link to="/projects" className="back-link">← All projects</Link><div className="detail-hero"><span className="section-kicker">PROJECT / {project.number}</span><h1>{project.title}</h1><p className="page-lead">{project.description}</p><div className="tag-row">{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="detail-actions"><a href={project.github} target="_blank" rel="noreferrer" className="button button-dark">View source on GitHub ↗</a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="button button-light">Live preview ↗</a>}</div></div><div className="detail-info-grid"><div className="detail-info-card"><span className="section-kicker">OVERVIEW</span><h2>What it is</h2><p>{project.description}</p></div><div className="detail-info-card"><span className="section-kicker">TECH STACK</span><h2>Built with</h2><div className="skill-pills">{project.technologies.map(t=><span key={t}>{t}</span>)}</div></div></div>{repoName && <div className="detail-info-card repo-detail"><span className="section-kicker">GITHUB DATA</span><h2>Repository snapshot</h2>{loading ? <p>Loading repository details…</p> : repo ? <div className="repo-meta"><span>Language: {repo.language || 'Not specified'}</span><span>Stars: {repo.stargazers_count}</span><span>Forks: {repo.forks_count}</span></div> : <p>Repository information is unavailable at the moment.</p>}</div>}</section>
}
