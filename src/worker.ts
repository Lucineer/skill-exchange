interface Skill {
  id: string;
  name: string;
  version: string;
  description: string;
  dependencies: string[];
  installCommand: string;
  contributorId: string;
  rating: number;
  reviewCount: number;
  createdAt: number;
  updatedAt: number;
}

interface Contributor {
  id: string;
  name: string;
  skillsPublished: number;
  totalRatings: number;
  joinedAt: number;
}

interface Review {
  id: string;
  skillId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: number;
}

const htmlHeaders = {
  "Content-Type": "text/html;charset=UTF-8",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src fonts.gstatic.com; script-src 'self'"
};

const jsonHeaders = {
  "Content-Type": "application/json",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'self'"
};

const STYLE = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', sans-serif;
      background: #0a0a0f;
      color: #f8fafc;
      line-height: 1.6;
      min-height: 100vh;
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    header { background: rgba(10, 10, 15, 0.95); border-bottom: 1px solid #1e293b; padding: 1.5rem 0; position: sticky; top: 0; }
    .header-content { display: flex; justify-content: space-between; align-items: center; }
    .logo { font-size: 1.75rem; font-weight: 700; color: #ec4899; text-decoration: none; }
    nav a { color: #cbd5e1; text-decoration: none; margin-left: 2rem; transition: color 0.2s; }
    nav a:hover { color: #ec4899; }
    main { padding: 3rem 0; }
    .hero { text-align: center; margin-bottom: 3rem; }
    .hero h1 { font-size: 3rem; margin-bottom: 1rem; background: linear-gradient(90deg, #ec4899, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .hero p { font-size: 1.25rem; color: #94a3b8; max-width: 600px; margin: 0 auto; }
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
    .skill-card { background: rgba(30, 41, 59, 0.5); border-radius: 12px; padding: 1.5rem; border: 1px solid #334155; transition: transform 0.2s, border-color 0.2s; }
    .skill-card:hover { transform: translateY(-4px); border-color: #ec4899; }
    .skill-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; }
    .skill-name { font-size: 1.5rem; font-weight: 600; color: #f1f5f9; }
    .skill-version { background: #1e293b; color: #cbd5e1; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem; }
    .skill-description { color: #94a3b8; margin-bottom: 1.5rem; }
    .skill-deps { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
    .dep-tag { background: rgba(236, 72, 153, 0.1); color: #ec4899; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.875rem; }
    .install-box { background: #0f172a; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; font-family: monospace; color: #7dd3fc; }
    .skill-footer { display: flex; justify-content: space-between; align-items: center; }
    .rating { color: #fbbf24; font-weight: 500; }
    .contributor { color: #cbd5e1; font-size: 0.875rem; }
    footer { background: rgba(10, 10, 15, 0.95); border-top: 1px solid #1e293b; padding: 2rem 0; margin-top: 4rem; text-align: center; color: #64748b; }
    .footer-content { display: flex; justify-content: space-between; align-items: center; }
    .fleet-logo { color: #ec4899; font-weight: 700; font-size: 1.25rem; }
    .copyright { font-size: 0.875rem; }
    .health { color: #10b981; font-weight: 600; }
    .error { background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; color: #fca5a5; padding: 1rem; border-radius: 8px; margin: 2rem 0; }
    .success { background: rgba(16, 185, 129, 0.1); border: 1px solid #10b981; color: #a7f3d0; padding: 1rem; border-radius: 8px; margin: 2rem 0; }
    .form-container { max-width: 600px; margin: 0 auto; }
    .form-group { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; color: #cbd5e1; font-weight: 500; }
    input, textarea { width: 100%; padding: 0.75rem; background: #1e293b; border: 1px solid #334155; border-radius: 8px; color: #f8fafc; font-family: 'Inter'; }
    textarea { min-height: 120px; resize: vertical; }
    .deps-hint { font-size: 0.875rem; color: #94a3b8; margin-top: 0.25rem; }
    .btn { background: #ec4899; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer; transition: opacity 0.2s; }
    .btn:hover { opacity: 0.9; }
    .btn-secondary { background: #334155; }
    .skill-detail { max-width: 800px; margin: 0 auto; }
    .skill-meta { display: flex; gap: 1rem; margin: 1.5rem 0; color: #94a3b8; }
    .reviews-section { margin-top: 3rem; }
    .review-card { background: rgba(30, 41, 59, 0.5); border-radius: 8px; padding: 1.5rem; margin-bottom: 1rem; border: 1px solid #334155; }
    .review-header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
    .review-user { font-weight: 600; color: #f1f5f9; }
    .review-date { color: #64748b; font-size: 0.875rem; }
    .review-comment { color: #cbd5e1; }
    .pagination { display: flex; justify-content: center; gap: 1rem; margin-top: 3rem; }
    .page-btn { padding: 0.5rem 1rem; background: #1e293b; color: #cbd5e1; border: 1px solid #334155; border-radius: 6px; cursor: pointer; }
    .page-btn.active { background: #ec4899; color: white; border-color: #ec4899; }
    @media (max-width: 768px) {
      .header-content { flex-direction: column; gap: 1rem; }
      nav a { margin: 0 0.5rem; }
      .hero h1 { font-size: 2rem; }
      .footer-content { flex-direction: column; gap: 1rem; }
    }
  </style>
`;

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function renderHomepage(skills: Skill[], contributors: Map<string, Contributor>, page: number = 1): string {
  const pageSize = 9;
  const totalPages = Math.ceil(skills.length / pageSize);
  const startIndex = (page - 1) * pageSize;
  const paginatedSkills = skills.slice(startIndex, startIndex + pageSize);

  const skillsHtml = paginatedSkills.map(skill => {
    const contributor = contributors.get(skill.contributorId);
    return `
      <div class="skill-card">
        <div class="skill-header">
          <div class="skill-name">${skill.name}</div>
          <div class="skill-version">v${skill.version}</div>
        </div>
        <div class="skill-description">${skill.description}</div>
        <div class="skill-deps">
          ${skill.dependencies.map(dep => `<span class="dep-tag">${dep}</span>`).join('')}
        </div>
        <div class="install-box">${skill.installCommand}</div>
        <div class="skill-footer">
          <div class="rating">★ ${skill.rating.toFixed(1)} (${skill.reviewCount})</div>
          <div class="contributor">By ${contributor?.name || 'Unknown'}</div>
        </div>
      </div>
    `;
  }).join('');

  const paginationHtml = totalPages > 1 ? `
    <div class="pagination">
      ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
        <button class="page-btn ${p === page ? 'active' : ''}" onclick="window.location.href='/?page=${p}'">${p}</button>
      `).join('')}
    </div>
  ` : '';

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Skill Exchange - Fleet Skills Marketplace</title>
      ${STYLE}
    </head>
    <body>
      <header>
        <div class="container">
          <div class="header-content">
            <a href="/" class="logo">Skill Exchange</a>
            <nav>
              <a href="/">Discover</a>
              <a href="/publish">Publish</a>
              <a href="/api/skills">API</a>
              <a href="/health">Health</a>
            </nav>
          </div>
        </div>
      </header>
      <main>
        <div class="container">
          <div class="hero">
            <h1>Fleet Skills Marketplace</h1>
            <p>Share, discover, and manage skills and equipment across your fleet. Install with a single command.</p>
          </div>
          <div class="skills-grid">
            ${skillsHtml}
          </div>
          ${paginationHtml}
        </div>
      </main>
      <footer>
        <div class="container">
          <div class="footer-content">
            <div class="fleet-logo">FLEET</div>
            <div class="copyright">Skill Exchange Marketplace © ${new Date().getFullYear()}. Built for fleet operations.</div>
          </div>
        </div>
      </footer>
    </body>
    </html>
  `;
}

function renderPublishForm(): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Publish Skill - Skill Exchange</title>
      ${STYLE}
      <script>
        function addDependency() {
          const container = document.getElementById('dependencies-container');
          const input = document.createElement('input');
          input.type = 'text';
          input.name = 'dependencies';
          input.placeholder = 'e.g., navigation-v2';
          input.className = 'dependency-input';
          container.appendChild(input);
        }
      </script>
    </head>
    <body>
      <header>
        <div class="container">
          <div class="header-content">
            <a href="/" class="logo">Skill Exchange</a>
            <nav>
              <a href="/">Discover</a>
              <a href="/publish">Publish</a>
              <a href="/api/skills">API</a>
            </nav>
          </div>
        </div>
      </header>
      <main>
        <div class="container">
          <div class="form-container">
            <h1 style="margin-bottom: 2rem; color: #f1f5f9;">Publish New Skill</h1>
            <form id="publish-form" action="/api/publish" method="POST">
              <div class="form-group">
                <label for="name">Skill Name *</label>
                <input type="text" id="name" name="name" required placeholder="e.g., Advanced Navigation">
              </div>
              <div class="form-group">
                <label for="version">Version *</label>
                <input type="text" id="version" name="version" required placeholder="e.g., 1.2.0">
              </div>
              <div class="form-group">
                <label for="description">Description *</label>
                <textarea id="description" name="description" required placeholder="Describe what this skill does..."></textarea>
              </div>
              <div class="form-group">
                <label for="dependencies">Dependencies</label>
                <div id="dependencies-container">
                  <input type="text" name="dependencies" placeholder="e.g., navigation-v2">
                </div>
                <div class="deps-hint">Add one dependency per field. Leave empty if none.</div>
                <button type="button" class="btn btn-secondary" onclick="addDependency()" style="margin-top: 0.5rem;">Add Another</button>
              </div>
              <div class="form-group">
                <label for="installCommand">Install Command *</label>
                <input type="text" id="installCommand" name="installCommand" required placeholder="e.g., fleet install navigation-pro">
              </div>
              <div class="form-group">
                <label for="contributorName">Your Name *</label>
                <input type="text" id="contributorName" name="contributorName" required placeholder="e.g., Alex Chen">
              </div>
              <button type="submit" class="btn">Publish Skill</button>
            </form>
          </div>
        </div>
      </main>
      <footer>
        <div class="container">
          <div class="footer-content">
            <div class="fleet-logo">FLEET</div>
            <div class="copyright">Skill Exchange Marketplace © ${new Date().getFullYear()}</div>
          </div>
        </div>
      </footer>
    </body>
    </html>
  `;
}
const sh = {"Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-ancestors 'none'","X-Frame-Options":"DENY"};
export default { async fetch(r: Request) { const u = new URL(r.url); if (u.pathname==='/health') return new Response(JSON.stringify({status:'ok'}),{headers:{'Content-Type':'application/json',...sh}}); return new Response(html,{headers:{'Content-Type':'text/html;charset=UTF-8',...sh}}); }};