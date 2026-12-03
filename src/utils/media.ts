/** Resolves a path under public/ against the site's base URL (GitHub Pages serves it from a sub-path). */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
