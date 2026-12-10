import { Link } from 'react-router-dom'
export default function NotFound() { return <section className="content-page not-found"><span className="section-kicker">ERROR / 404</span><h1>Page not <em>found.</em></h1><p className="page-lead">Looks like this page wandered off. Let's get you back on track.</p><Link to="/" className="button button-dark">Back home ↗</Link></section> }
