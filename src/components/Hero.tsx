import { motion } from 'framer-motion'
import { ArrowDown, GitBranch, Network, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section className="hero-section">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="hero-kicker">
          <Network size={16} />
          akiro · full-stack developer
        </p>
        <h1>Project Evolution Tree</h1>
        <p className="hero-subtitle">
          I build Flutter apps, backends, web apps and games — end to end. This is the living map of
          everything I'm working on: every project, release, branch and next milestone.
        </p>
        <div className="hero-actions">
          <motion.a
            href="#featured"
            className="hero-cta"
            whileHover={{ y: -2, boxShadow: '0 0 42px rgba(42, 240, 160, 0.36)' }}
            whileTap={{ scale: 0.98 }}
          >
            See projects
            <ArrowDown size={18} />
          </motion.a>
          <motion.a
            href="#/roadmap"
            className="hero-cta secondary"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Roadmap
            <GitBranch size={18} />
          </motion.a>
        </div>
        <div className="hero-proof-grid" aria-label="System principles">
          <span><Sparkles size={15} /> Mobile · Flutter</span>
          <span><Sparkles size={15} /> Backend · Node</span>
          <span><Sparkles size={15} /> Web · React</span>
          <span><Sparkles size={15} /> Games · Godot, Canvas</span>
        </div>
      </motion.div>
    </section>
  )
}
