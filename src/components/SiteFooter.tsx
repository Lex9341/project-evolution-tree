import { ArrowUpRight, Code, Send } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>akiro</strong>
        <span>Full-stack developer · mobile · backend · web · games</span>
      </div>
      <nav aria-label="Contacts">
        <a href="https://github.com/Lex9341" target="_blank" rel="noreferrer">
          <Code size={16} />
          GitHub
        </a>
        <a href="https://t.me/AKIRO_COM" target="_blank" rel="noreferrer">
          <Send size={16} />
          Telegram
        </a>
        <a href="https://www.linkedin.com/in/merdan-давронбеков-531ba7356/" target="_blank" rel="noreferrer">
          <ArrowUpRight size={16} />
          LinkedIn
        </a>
      </nav>
    </footer>
  )
}
