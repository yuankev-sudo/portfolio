// Shared site script. Each page defines window.render(data).
const ROOT = '';
const EMAIL = 'yuankev@umich.edu';
const LINKS = {
    linkedin: 'https://www.linkedin.com/in/shilin-yuan/',
    x: 'https://x.com/KevinYu46165738',
    letterboxd: 'https://boxd.it/ovXjb',
};

// Bracketed site nav: <nav data-nav></nav>
// Empty on the home page; every other page gets a single way home.
const NAV = [["I'm tired, take me back", 'index.html']];
document.addEventListener('DOMContentLoaded', () => {
    const here = location.pathname.split('/').pop() || 'index.html';
    if (here === 'index.html') return;
    document.querySelectorAll('[data-nav]').forEach(nav => {
        nav.innerHTML = '[ ' + NAV.map(([label, href]) => `<a href="${href}">${label}</a>`).join(', ') + ' ]';
    });
});

const yearOf = date => (String(date).match(/\d{4}/) || ['Now'])[0];
const img = src => ROOT + encodeURI(src);

fetch(ROOT + 'projects.json')
    .then(r => r.json())
    .then(data => window.render(data));
