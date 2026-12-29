import { ArrowUpRight } from "lucide-react"

function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#" aria-label="Flashit home">
        flashit<span>.</span>
      </a>
      <span>Good finds. Good feels. © 2026 Flashit.</span>
      <a href="#categories">
        Back to the good stuff <ArrowUpRight size={14} />
      </a>
    </footer>
  )
}

export default Footer
