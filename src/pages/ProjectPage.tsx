import { useState } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Boxes, CheckCircle2, Code, FileText, ShieldAlert, Target } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectVersionTreeCanvas } from '../components/ProjectVersionTreeCanvas'
import { ProjectCover } from '../components/ProjectCover'
import { accentStyle } from '../utils/accent'
import { ProjectGallery } from '../components/ProjectGallery'
import { StatusBadge } from '../components/StatusBadge'
import { VersionDetailsDrawer } from '../components/VersionDetailsDrawer'
import { projects } from '../data/projects'
import type { Project, VersionNode } from '../data/projects'
import { getProjectStats } from '../utils/projectStats'
import { NotFoundPage } from './NotFoundPage'

export function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const [selectedVersion, setSelectedVersion] = useState<VersionNode | undefined>(undefined)

  if (!project) {
    return <NotFoundPage />
  }

  return (
    <motion.div
      className="project-tree-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <header className="tree-page-header project-hero" style={accentStyle(project)}>
        <Link className="back-link" to="/projects">
          <ArrowLeft size={18} />
          All projects
        </Link>
        <div className="project-hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="panel-kicker">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="project-hero-tagline">{project.tagline}</p>
            {project.links && project.links.length > 0 && (
              <div className="project-links">
                {project.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className={`project-link ${link.kind}`}>
                    {link.kind === 'github' ? <Code size={17} /> : link.kind === 'docs' ? <FileText size={17} /> : <ArrowUpRight size={17} />}
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ProjectCover project={project} className="hero-cover" eager />
          </motion.div>
        </div>
      </header>

      <ProjectCommandDock project={project} />

      <ProjectGallery project={project} />

      <ProjectVersionTreeCanvas
        drawerOpen={Boolean(selectedVersion)}
        versions={project.versions}
        selectedId={selectedVersion?.id}
        onSelect={setSelectedVersion}
      />

      <ProjectIntelligencePanel project={project} />

      <VersionDetailsDrawer
        project={project}
        version={selectedVersion}
        onClose={() => setSelectedVersion(undefined)}
      />
    </motion.div>
  )
}

function ProjectCommandDock({ project }: { project: Project }) {
  const stats = getProjectStats(project)

  return (
    <section className="glass-panel project-command-dock">
      <div>
        <p className="panel-kicker">Mission</p>
        <h2>{project.description}</h2>
        <p>{project.solution}</p>
      </div>
      <div className="project-dock-stats">
        <MiniStat label="Current" value={project.currentVersion} />
        <MiniStat label="Versions" value={String(stats.totalVersions)} />
        <MiniStat label="Branches" value={String(stats.branches)} />
        <MiniStat label="Target" value={project.launchTarget} />
      </div>
      <StatusBadge status={project.status} />
    </section>
  )
}

function ProjectIntelligencePanel({ project }: { project: Project }) {
  return (
    <section className="project-intelligence-grid">
      <InfoPanel title="Core features" icon={<CheckCircle2 size={18} />} items={project.features} />
      <InfoPanel title="Roadmap" icon={<Target size={18} />} items={project.roadmap} />
      <InfoPanel title="Risks" icon={<ShieldAlert size={18} />} items={project.risks} />
      <InfoPanel title="Design rules" icon={<Boxes size={18} />} items={project.designPrinciples} />
    </section>
  )
}

function InfoPanel({ title, icon, items }: { title: string; icon: ReactNode; items: string[] }) {
  return (
    <article className="glass-panel info-panel">
      <h2>{icon}{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
