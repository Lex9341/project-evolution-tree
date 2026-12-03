import type { CSSProperties } from 'react'
import type { Project } from '../data/projects'

/** Exposes the project's accent color to CSS as --accent. */
export function accentStyle(project: Project): CSSProperties {
  return { '--accent': project.accent } as CSSProperties
}
