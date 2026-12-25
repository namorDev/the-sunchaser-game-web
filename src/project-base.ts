export function projectBase(repository?: string, override?: string): string {
  if (override !== undefined) {
    const path = override.replace(/^\/+|\/+$/g, '');
    return path ? `/${path}/` : '/';
  }

  const [owner, name] = repository?.split('/') ?? [];
  if (owner && name?.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
    return '/';
  }

  return `/${name || 'the-sunchaser-game-web'}/`;
}
