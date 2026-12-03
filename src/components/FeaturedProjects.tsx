import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import { ProjectCover } from './ProjectCover'
import { accentStyle } from '../utils/accent'
import { StatusBadge } from './StatusBadge'

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => project.featured)

  return (
    <section className="featured-section" aria-labelledby="featured-title">
      <header className="section-heading">
        <p className="panel-kicker">Featured work</p>
        <h2 id="featured-title">What I'm building</h2>
      </header>
      <div className="featured-grid">
        {featured.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
          >
            <Link
              className={`featured-card ${index === 0 ? 'hero-card' : ''}`}
              to={`/projects/${project.slug}`}
              style={accentStyle(project)}
            >
              <ProjectCover project={project} eager={index === 0} />
              <div className="featured-body">
                <div className="featured-meta">
                  <span>{project.category}</span>
                  <StatusBadge status={project.status} />
                </div>
                <h3>
                  {project.name}
                  <ArrowUpRight size={20} />
                </h3>
                <p>{project.tagline}</p>
                <div className="tag-cloud compact-tags">
                  {project.stack.slice(0, 4).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
