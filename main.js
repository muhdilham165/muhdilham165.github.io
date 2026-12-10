/* Fills the page from content.js. You normally don't need to edit this file. */
(function () {
  'use strict';
  const d = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  document.title = `${d.name} | Portfolio`;
  $('logo').textContent = d.initials;
  $('university').textContent = d.university;
  $('name').textContent = d.name;
  $('role').textContent = d.role;
  $('intro').textContent = d.intro;
  $('about-text').innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join('');

  $('project-list').innerHTML = d.projects.map((p) => `
    <article class="card">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <ul class="tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="links">
        ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Open app ↗</a>` : ''}
        ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Code ↗</a>` : ''}
      </div>
    </article>`).join('');

  $('skill-list').innerHTML = d.skills.map((g) => `
    <div class="skill-group">
      <h3>${esc(g.group)}</h3>
      <ul class="tags">${g.items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    </div>`).join('');

  const c = d.contact;
  const links = [
    c.email && ['Email', `mailto:${c.email}`, c.email],
    c.github && ['GitHub', c.github, c.github.replace(/^https?:\/\//, '')],
    c.linkedin && ['LinkedIn', c.linkedin, c.linkedin.replace(/^https?:\/\/(www\.)?/, '')],
  ].filter(Boolean);
  $('contact-list').innerHTML = links.map(([label, href, text]) => `
    <a class="contact-item" href="${esc(href)}" target="_blank" rel="noopener">
      <span>${label}</span><strong>${esc(text)}</strong>
    </a>`).join('');

  $('footer').textContent = `© ${new Date().getFullYear()} ${d.name}`;
})();
