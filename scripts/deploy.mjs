/* Checks and builds the site, then publishes dist/ to the gh-pages branch of the origin remote.
   Stop `npm run dev` first: its watcher rebuilds dist/ and can race this build. */
import { execSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const read = (cmd) => execSync(cmd, { stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();
const run = (cmd, cwd = '.') => execSync(cmd, { cwd, stdio: 'inherit' });

const remote = read('git remote get-url origin');
const name = read('git config user.name');
const email = read('git config user.email');
const rev = read('git rev-parse --short HEAD');
if (read('git status --porcelain')) console.warn('warning: uncommitted changes will be published too.');

run('node build.mjs --check');
run('node build.mjs');

const id = `-c user.name="${name}" -c user.email="${email}"`;
// Push with the GitHub CLI's login, so no credential window opens.
const auth = '-c credential.helper= -c "credential.helper=!gh auth git-credential"';
run('git init -q -b gh-pages', 'dist');
run('git config core.longpaths true', 'dist');
run('git config core.autocrlf false', 'dist');
run('git add -A', 'dist');
run(`git ${id} commit -q -m "Deploy from ${rev}"`, 'dist');
run(`git ${auth} push -q -f "${remote}" gh-pages`, 'dist');
rmSync('dist/.git', { recursive: true, force: true });
console.log('Deployed. GitHub Pages updates within a minute or two.');
