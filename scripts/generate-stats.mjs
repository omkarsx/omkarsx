import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const owner = 'omkarsx';
const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function get(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`GitHub API returned ${response.status} for ${url}`);
  return response.json();
}

const repos = [];
for (let page = 1; ; page++) {
  const batch = await get(`https://api.github.com/users/${owner}/repos?type=owner&per_page=100&page=${page}`);
  repos.push(...batch.filter(repo => !repo.fork && !repo.private));
  if (batch.length < 100) break;
}

const languages = new Map();
for (const repo of repos) {
  const bytes = await get(repo.languages_url);
  for (const [language, count] of Object.entries(bytes)) {
    languages.set(language, (languages.get(language) ?? 0) + count);
  }
}

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const card = (title, content) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240" role="img" aria-label="${escape(title)}">
<rect x="1" y="1" width="418" height="238" rx="14" fill="#0A0D14" stroke="#263449"/>
<g font-family="Segoe UI,Arial,sans-serif" fill="#E6EDF3">
<text x="20" y="34" font-size="22" font-weight="700" fill="#22D3EE">${escape(title)}</text>
${content}
</g></svg>\n`;
const row = (y, label, value) => `<text x="20" y="${y}" font-size="18" fill="#9AA4B2">${escape(label)}</text><text x="400" y="${y}" text-anchor="end" font-size="18" font-weight="600">${escape(value)}</text>`;
const stars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
const forks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
const stats = card('Public repository statistics', row(82, 'Original repositories', repos.length) + row(125, 'Stars received', stars) + row(168, 'Forks received', forks) + '<text x="20" y="216" font-size="14" fill="#9AA4B2">Source: GitHub public repository data</text>');
const total = [...languages.values()].reduce((a, b) => a + b, 0);
const top = [...languages].sort((a, b) => b[1] - a[1]).slice(0, 5);
const colors = ['#2F7BFF', '#8B5CF6', '#22D3EE', '#60A5FA', '#A78BFA'];
let offset = 20;
const bars = top.map(([name, bytes], i) => {
  const width = total ? 380 * bytes / total : 0;
  const segment = `<rect x="${offset.toFixed(2)}" y="54" width="${width.toFixed(2)}" height="10" fill="${colors[i]}"/>`;
  offset += width;
  return segment;
}).join('');
const languageRows = top.map(([name, bytes], i) => row(88 + i * 27, name, `${(100 * bytes / total).toFixed(1)}%`)).join('');
const languageCard = card('Public code by language', bars + (top.length ? languageRows : row(88, 'No language data available', '')) + '<text x="20" y="226" font-size="13" fill="#9AA4B2">Share of public repository code bytes</text>');

const dir = resolve(process.argv[2] ?? 'assets/generated');
await mkdir(dir, { recursive: true });
await Promise.all([
  writeFile(resolve(dir, 'stats.svg'), stats),
  writeFile(resolve(dir, 'languages.svg'), languageCard),
]);
