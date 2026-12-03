import { Blocks, Crown, GitBranch, MessagesSquare, PersonStanding, Server, Swords, Timer } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Project } from '../data/projects'
import { accentStyle } from '../utils/accent'
import { asset } from '../utils/media'

const icons: Record<string, LucideIcon> = {
  eldaria: Swords,
  'chess-arena': Crown,
  'flip-focus': Timer,
  'team-hub': MessagesSquare,
  'body-mocap': PersonStanding,
  eyrena: Blocks,
  'platform-server': Server,
  'project-evolution-tree': GitBranch,
}

function projectIcon(project: Project): LucideIcon {
  return icons[project.slug] ?? GitBranch
}

type ProjectCoverProps = {
  project: Project
  className?: string
  /** Eager-load covers that are visible on first paint. */
  eager?: boolean
}

/** The project's cover image, or a generated cover in its accent color when it has none. */
export function ProjectCover({ project, className = '', eager = false }: ProjectCoverProps) {
  const Icon = projectIcon(project)

  return (
    <div className={`project-cover ${project.cover ? '' : 'generated'} ${className}`} style={accentStyle(project)}>
      {project.cover ? (
        <img src={asset(project.cover)} alt={`${project.name} preview`} loading={eager ? 'eager' : 'lazy'} />
      ) : (
        <div className="generated-cover" aria-hidden="true">
          <span className="generated-grid" />
          <Icon className="generated-icon" strokeWidth={1.4} />
          <span className="generated-label">{project.category}</span>
        </div>
      )}
    </div>
  )
}
