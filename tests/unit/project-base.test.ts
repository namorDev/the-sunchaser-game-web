import { expect, test } from 'vitest';
import { projectBase } from '../../src/project-base';

test.each([
  [undefined, undefined, '/the-sunchaser-game-web/'],
  ['owner/renamed', undefined, '/renamed/'],
  ['Owner/owner.github.io', undefined, '/'],
  ['owner/game', '/', '/'],
  ['owner/game', '/custom', '/custom/'],
])('resolves the deployment path for %s with override %s', (repo, override, expected) => {
  expect(projectBase(repo, override)).toBe(expected);
});
