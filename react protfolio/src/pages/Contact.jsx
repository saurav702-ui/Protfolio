import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  function handleSubmit(event) {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }
  return <section className="content-page contact-page"><div className="page-intro"><span className="section-kicker">HAVE A QUESTION?</span><h1>Let’s talk <em>ideas.</em></h1><p className="page-lead">Whether it’s a project, an opportunity, or just a conversation about technology — feel free to reach out.</p></div><div className="contact-layout"><div className="contact-aside"><span className="section-kicker">ELSEWHERE</span><a href="https://github.com/saurav702-ui" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href="https://saurav702-ui.github.io/Protfolio/" target="_blank" rel="noreferrer">Portfolio <span>↗</span></a><div className="contact-note"><span className="status-dot"></span> Usually happy to connect and learn from others.</div></div><form className="contact-form" onSubmit={handleSubmit}><label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" required /></label><label>Your email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required /></label><label>Your message<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell me what’s on your mind…" rows="5" required /></label><button className="button button-dark" type="submit">Prepare email <span>↗</span></button><p className="form-hint">This opens your default email app with your message ready to send.</p></form></div></section>
}
