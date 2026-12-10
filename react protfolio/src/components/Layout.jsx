import { NavLink, Outlet, Link } from 'react-router-dom'
import { useState } from 'react'

const navItems = [
  ['Home', '/'], ['About', '/about'], ['Journey', '/journey'],
  ['GitHub', '/github'], ['Projects', '/projects'], ['Contact', '/contact']
]

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <div className="app-shell">
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">S</span><span>saurav<span className="brand-dot">.</span></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {navItems.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
        </nav>
        <a className="nav-cta" href="mailto:">Let's talk <span>↗</span></a>
      </div>
    </header>
    <main className="page-frame"><Outlet /></main>
    <footer className="site-footer">
      <div><span className="footer-mark">S.</span><span>Designed & built by Saurav Luitel</span></div>
      <span>© {new Date().getFullYear()} · Gachon University</span>
      <a href="https://github.com/saurav702-ui" target="_blank" rel="noreferrer">GitHub ↗</a>
    </footer>
  </div>
}
