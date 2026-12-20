(() => {
  const page = document.body.dataset.page || "landing";
  const app = document.getElementById("app");
  const navItems = [
    ["dashboard", "Overview", "layout-dashboard", "dashboard.html"],
    ["skills", "My skills", "sparkles", "skills.html"],
    ["careers", "Career paths", "briefcase-business", "careers.html"],
    ["analysis", "Skill analysis", "scan-search", "analysis.html"],
    ["roadmap", "Learning roadmap", "route", "roadmap.html"],
    ["recommendations", "Recommendations", "lightbulb", "recommendations.html"],
    ["progress", "Progress", "chart-no-axes-combined", "progress.html"],
    ["reports", "Saved reports", "file-chart-column", "reports.html"]
  ];
  const pageInfo = {
    dashboard: ["Overview", "A clear picture of where you are and what comes next."],
    skills: ["My skills", "Keep your current toolkit accurate and up to date."],
    careers: ["Career paths", "Choose a target role to see the skills that matter."],
    analysis: ["Skill analysis", "Compare what you know with the requirements for your target role."],
    roadmap: ["Learning roadmap", "Turn missing skills into a practical sequence of next steps."],
    recommendations: ["Recommendations", "Focused next steps based on your latest skill analysis."],
    progress: ["Progress tracking", "See how your match and learning activity change over time."],
    reports: ["Saved reports", "Your previous skill analyses, ready to revisit or export."],
    profile: ["Profile settings", "Manage the details associated with your account."]
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const formatDate = value => value ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "â€”";
  const icon = name => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  function icons() { if (window.lucide) window.lucide.createIcons(); }
  function toast(message) {
    document.querySelector(".toast-note")?.remove();
    const node = document.createElement("div"); node.className = "toast-note"; node.textContent = message;
    document.body.append(node); window.setTimeout(() => node.remove(), 3000);
  }
  function empty(message, symbol = "inbox") { return `<div class="empty-state">${icon(symbol)}<div>${esc(message)}</div></div>`; }
  function renderLanding() {
    app.innerHTML = `<div class="landing">
      <nav class="site-nav"><div class="container d-flex align-items-center justify-content-between">
        <a class="brand" href="index.html"><span class="brand-mark">${icon("activity")}</span><span class="brand-name">Skill Gap Finder</span></a>
        <div class="nav-menu d-flex align-items-center gap-4"><a class="nav-link" href="#how">How it works</a><a class="nav-link" href="#features">Features</a><a class="nav-link" href="#roles">Career paths</a></div>
        <div class="d-flex gap-2"><a class="btn btn-link text-decoration-none text-dark" href="login.html">Sign in</a><a class="btn btn-primary" href="register.html">Get started</a></div>
      </div></nav>
      <header class="hero"><div class="container"><div class="hero-copy"><span class="eyebrow">A more deliberate next step</span><h1>Discover Your Skills.<br><span>Build Your Future.</span></h1><p>Know what you bring to your next role, see the skills to strengthen, and turn your career direction into a practical plan.</p><div class="hero-actions"><a class="btn btn-primary" href="register.html">Create your free account ${icon("arrow-right")}</a><a class="btn btn-outline-primary" href="#how">Explore the approach</a></div><div class="hero-proof">${icon("shield-check")} Private by design. Your skills and reports belong to your account.</div></div><div class="hero-visual"><div class="hero-orbit hero-orbit-one"></div><div class="hero-orbit hero-orbit-two"></div><div class="hero-image-card"><img src="hero-right.png" alt="A learner exploring skills and career goals"></div><div class="hero-insight hero-insight-match"><span class="hero-insight-icon">${icon("target")}</span><div><strong>Skill match</strong><small>Career-ready insights</small></div><b>86%</b></div><div class="hero-insight hero-insight-plan"><span class="hero-insight-icon green">${icon("route")}</span><div><strong>Next step</strong><small>Personal learning plan</small></div></div></div></div></header>
      <section class="smart-assistant-strip"><div class="container"><div class="assistant-copy"><span class="assistant-label">${icon("sparkles")} SkillGap AI Guide</span><h2>Ask, explore, and choose your next move.</h2><p>Use voice or quick prompts to learn how Skill Gap Finder builds your career direction.</p></div><div class="assistant-launcher"><button class="assistant-trigger" type="button" data-action="open-assistant">${icon("message-circle")}<span>Ask the guide</span><kbd>Tap</kbd></button></div></div></section>
      <aside class="voice-assistant" id="voice-assistant" aria-live="polite"><div class="assistant-header"><div><span class="eyebrow">Voice assistant</span><h2>SkillGap Guide</h2></div><button type="button" class="assistant-close" data-action="close-assistant" aria-label="Close assistant">${icon("x")}</button></div>
        <div class="chat-messages" id="chat-messages">
          <div class="chat-message bot">
            <span>Hello! Ask me about careers, skills, reports, progress, login, or learning roadmaps.</span>
          </div>
        </div>
        <div class="assistant-chips">
          <button type="button" data-action="assistant-prompt" data-answer="career">Career options</button>
          <button type="button" data-action="assistant-prompt" data-answer="skills">My skills</button>
          <button type="button" data-action="assistant-prompt" data-answer="roadmap">Roadmap</button>
        </div>
        <form class="chat-composer" id="chat-composer">
          <input id="chat-input" type="text" placeholder="Type your question..." autocomplete="off" aria-label="Type a question">
          <button type="button" class="chat-mic" data-action="start-voice" aria-label="Ask with voice">${icon("mic")}</button>
          <button type="submit" class="chat-send" aria-label="Send message">${icon("send")}</button>
        </form>
      </aside>
      <section id="how" class="landing-section steps-band"><div class="container"><div class="section-heading"><span class="eyebrow">A simple process</span><h2>Move from guessing to a plan</h2><p>Build a grounded view of your skills and decide what to work on next.</p></div><div class="feature-grid"><article class="feature-card"><div class="step-number">01 / ADD YOUR SKILLS</div><h3>Start with what you know</h3><p>Add the technical skills and tools you have actually used. You can update them anytime.</p></article><article class="feature-card"><div class="step-number">02 / PICK A DIRECTION</div><h3>Choose a career path</h3><p>Compare your skills against clear, predefined requirements for a role you want.</p></article><article class="feature-card"><div class="step-number">03 / BUILD YOUR PLAN</div><h3>Close the right gaps</h3><p>Get a saved skill match, a focused learning roadmap, and progress you can track.</p></article></div></div></section>
      <section id="features" class="landing-section"><div class="container"><div class="section-heading"><span class="eyebrow">Your career workspace</span><h2>Clarity you can put to work</h2><p>Practical tools for making your next learning decision with confidence.</p></div><div class="feature-grid"><article class="feature-card"><div class="feature-icon">${icon("scan-search")}</div><h3>Skill gap analysis</h3><p>See matched and missing requirements with a transparent match calculation.</p></article><article class="feature-card"><div class="feature-icon green">${icon("route")}</div><h3>Learning roadmaps</h3><p>Turn each missing skill into a sequence of small, actionable learning steps.</p></article><article class="feature-card"><div class="feature-icon violet">${icon("chart-no-axes-combined")}</div><h3>Progress and reports</h3><p>Save analyses, compare your match over time, and export a report for your records.</p></article></div></div></section>
      <section id="roles" class="landing-section steps-band"><div class="container"><div class="section-heading"><span class="eyebrow">Explore a direction</span><h2>Career paths to get started</h2><p>Each role includes a practical set of baseline technical skills that you can review in your workspace.</p></div><div class="role-list"><span class="role-pill">Java Developer</span><span class="role-pill">Python Developer</span><span class="role-pill">Full Stack Developer</span><span class="role-pill">Frontend Developer</span><span class="role-pill">Backend Developer</span><span class="role-pill">Software Tester</span><span class="role-pill">Data Analyst</span><span class="role-pill">UI/UX Designer</span></div></div></section>
      <footer class="footer"><div class="container d-flex justify-content-between flex-wrap gap-2"><span class="brand"><span class="brand-mark">${icon("activity")}</span><span class="brand-name">Skill Gap Finder</span></span><span>Career growth, one clear next step at a time.</span></div></footer>
    </div>`;
    icons();
  }
  function renderAuth(mode) {
    const registering = mode === "register";
    const authNotice = sessionStorage.getItem("authNotice");
    if (authNotice) sessionStorage.removeItem("authNotice");
    app.innerHTML = `<main class="auth-layout"><aside class="auth-aside"><a class="brand" href="index.html"><span class="brand-mark"></span><span class="brand-name">Skill Gap Finder</span></a><div class="auth-aside-copy"><span class="eyebrow">Your skills, in context</span><h1>${registering ? "Make your next move a considered one." : "Welcome back to your career workspace."}</h1><p>Keep your skills, role comparisons, and learning progress together in one private place.</p></div><div class="auth-aside-foot">Career growth starts with a clear picture.</div></aside><section class="auth-form-side"><form class="auth-form" id="auth-form" novalidate><a class="link-blue small d-inline-block mb-4" href="index.html">${icon("arrow-left")} Home</a><h2>${registering ? "Create your account" : "Sign in"}</h2><p>${registering ? "Set up your personal skill workspace." : "Continue building your next career step."}</p>${registering ? `<div class="mb-3"><label class="form-label" for="name">Your name</label><input class="form-control" id="name" name="name" maxlength="80" autocomplete="name" required></div>` : ""}<div class="mb-3"><label class="form-label" for="email">Email address</label><input class="form-control" id="email" name="email" type="email" autocomplete="email" required></div><div class="mb-2"><label class="form-label" for="password">Password</label><input class="form-control" id="password" name="password" type="password" minlength="8" autocomplete="${registering ? "new-password" : "current-password"}" required>${registering ? "" : `<div class="text-end mt-2"><a class="link-blue small" href="forgot-password.html">Forgot password?</a></div>`}</div><div class="form-alert" role="alert"></div><button class="btn btn-primary w-100" type="submit">${registering ? "Create account" : "Sign in"}</button><p class="text-center mt-4 mb-0">${registering ? "Already have an account?" : "New to Skill Gap Finder?"} <a class="link-blue" href="${registering ? "login.html" : "register.html"}">${registering ? "Sign in" : "Create an account"}</a></p></form></section></main>`;
    icons();
    if (authNotice) toast(authNotice);
  }
  function renderForgotPassword() {
    app.innerHTML = `<main class="auth-layout"><aside class="auth-aside"><a class="brand" href="index.html"><span class="brand-mark"></span><span class="brand-name">Skill Gap Finder</span></a><div class="auth-aside-copy"><span class="eyebrow">Account recovery</span><h1>Reset your password securely.</h1><p>Verify your account email, then choose a new password for your workspace.</p></div><div class="auth-aside-foot">Career growth starts with a clear picture.</div></aside><section class="auth-form-side"><form class="auth-form" id="forgot-form" novalidate><a class="link-blue small d-inline-block mb-4" href="login.html">${icon("arrow-left")} Back to sign in</a><h2>Forgot password</h2><p>Enter the email associated with your account.</p><div class="mb-3"><label class="form-label" for="reset-email">Email address</label><input class="form-control" id="reset-email" name="email" type="email" autocomplete="email" required></div><div class="mb-3"><label class="form-label" for="reset-password">New password</label><input class="form-control" id="reset-password" name="newPassword" type="password" minlength="8" autocomplete="new-password" required></div><div class="mb-2"><label class="form-label" for="reset-password-confirm">Confirm new password</label><input class="form-control" id="reset-password-confirm" name="confirmPassword" type="password" minlength="8" autocomplete="new-password" required></div><div class="form-alert" role="alert"></div><button class="btn btn-primary w-100" type="submit">Update password</button></form></section></main>`;
    icons();
  }
  function shell(content, user, title = pageInfo[page]?.[0], subtitle = pageInfo[page]?.[1]) {
    const active = page;
    app.innerHTML = `<div class="app-shell"><aside class="sidebar" id="sidebar"><a class="brand" href="dashboard.html"><span class="brand-mark">${icon("activity")}</span><span class="brand-name">Skill Gap Finder</span></a><div class="nav-caption">Workspace</div>${navItems.map(([id, label, glyph, href]) => `<a class="side-link ${id === active ? "active" : ""}" href="${href}">${icon(glyph)}<span>${label}</span></a>`).join("")}<div class="nav-caption mt-3">Account</div><a class="side-link ${active === "profile" ? "active" : ""}" href="profile.html">${icon("settings-2")}<span>Profile settings</span></a><div class="sidebar-bottom"><button class="side-link w-100 text-start" data-action="logout">${icon("log-out")}<span>Sign out</span></button></div></aside><main class="app-main"><header class="topbar"><button class="mobile-menu" data-action="menu" aria-label="Toggle navigation">${icon("menu")}</button><div class="topbar-kicker">Personal career workspace</div><div class="topbar-right user-chip"><span class="avatar">${esc((user?.name || "U").slice(0, 1).toUpperCase())}</span><span>${esc(user?.name || "Account")}</span></div></header><div class="content"><div class="page-head"><div><h1>${esc(title)}</h1><p>${esc(subtitle)}</p></div></div>${content}</div></main></div>`;
    icons();
  }
  function metric(label, value, note, glyph, tone = "") {
    return `<article class="metric-card"><span class="metric-mark ${tone}">${icon(glyph)}</span><div class="metric-label">${esc(label)}</div><div class="metric-value">${esc(value)}</div><div class="metric-foot">${esc(note)}</div></article>`;
  }
  function renderDashboard(data, user, summary) {
    const recent = data.recentAnalysis;
    shell(`<section class="welcome-band"><div><h1>Good to see you, ${esc(data.name)}.</h1><p>${data.role ? `Your current focus: ${esc(data.role)}.` : "Choose a career path to get a personalized skill comparison."}</p></div><a href="careers.html" class="btn btn-light">${data.role ? "Review career path" : "Choose a career path"} ${icon("arrow-up-right")}</a></section>
      <section class="metric-grid">${metric("Skills added", data.skillCount, "In your current toolkit", "sparkles")}${metric("Current role", data.role || "Not selected", "Your target direction", "briefcase-business")}${metric("Skill match", `${data.matchPercentage || 0}%`, "Latest saved analysis", "target")}${metric("Matched / missing", `${data.matchedCount || 0} / ${data.missingCount || 0}`, "Required skills", "list-check")}</section>
      <section class="dashboard-grid"><article class="surface surface-pad"><div class="surface-title"><h2>Skill match over time</h2><a href="progress.html">View progress ${icon("arrow-right")}</a></div><div class="chart-wrap"><canvas id="dashboard-chart" aria-label="Skill match percentage over time"></canvas></div></article><article class="surface surface-pad"><div class="surface-title"><h2>Recommended next skills</h2><a href="recommendations.html">All recommendations</a></div>${data.recommendedSkills?.length ? `<div class="mini-list">${data.recommendedSkills.map((skill, i) => `<div class="mini-row"><div><div class="label">${esc(skill)}</div><div class="sub">Suggested learning focus</div></div><span class="badge-soft">${String(i + 1).padStart(2, "0")}</span></div>`).join("")}</div>` : empty(data.role ? "Run an analysis to find your next skills." : "Choose a role and run your first analysis.", "lightbulb")}<a class="btn btn-outline-primary btn-sm mt-3" href="${data.role ? "analysis.html" : "careers.html"}">${data.role ? "Run skill analysis" : "Explore career paths"}</a></article></section>
      <section class="surface surface-pad mt-3"><div class="surface-title"><h2>Recent analysis</h2><a href="reports.html">View saved reports</a></div>${recent ? `<div class="mini-row"><div><div class="label">${esc(recent.roleName)}</div><div class="sub">${formatDate(recent.createdAt)} Â· ${recent.matchedCount} of ${recent.requiredCount} required skills matched</div></div><span class="badge-soft green">${recent.matchPercentage}% match</span></div>` : empty("Your saved skill comparisons will appear here.", "file-chart-column")}</section>`, user);
    if (window.Chart) new Chart(document.getElementById("dashboard-chart"), { type: "line", data: { labels: summary.reports.map(r => formatDate(r.date)), datasets: [{ data: summary.reports.map(r => r.matchPercentage), borderColor: "#3867e8", backgroundColor: "#3867e81b", fill: true, tension: .35, pointRadius: 4, pointBackgroundColor: "#3867e8" }] }, options: { maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100, ticks: { callback: value => `${value}%` }, grid: { color: "#edf0f5" } }, x: { grid: { display: false } } } } });
  }
  async function renderSkills(user) {
    const skills = await api.get("/skills");
    shell(`<div class="toolbar"><div class="search-field">${icon("search")}<input class="form-control" id="skill-search" type="search" placeholder="Search your skills" aria-label="Search skills"></div><span class="badge-soft">${skills.length} ${skills.length === 1 ? "skill" : "skills"}</span></div><section class="surface surface-pad mb-3"><div class="surface-title"><h2>Add skills</h2><span class="topbar-kicker">Add one or several, separated by commas</span></div><form id="add-skills-form" class="d-flex gap-2 flex-wrap"><input class="form-control flex-grow-1" name="skills" placeholder="Java, SQL, Spring Boot" required><button class="btn btn-primary" type="submit">${icon("plus")} Add skills</button></form></section><section id="skill-list" class="skill-list">${skills.length ? skills.map(item => `<div class="skill-row" data-skill-name="${esc(item.name.toLowerCase())}"><span class="skill-name">${esc(item.name)}</span><div class="d-flex"><button class="icon-btn" data-action="edit-skill" data-id="${item.id}" data-name="${esc(item.name)}" title="Edit ${esc(item.name)}" aria-label="Edit ${esc(item.name)}">${icon("pencil")}</button><button class="icon-btn danger" data-action="delete-skill" data-id="${item.id}" title="Remove ${esc(item.name)}" aria-label="Remove ${esc(item.name)}">${icon("trash-2")}</button></div></div>`).join("") : `<div class="surface" style="grid-column:1/-1">${empty("No skills yet. Add your first skill above.", "sparkles")}</div>`}</section>`, user);
  }
  async function renderCareers(user, current) {
    const roles = await api.get("/careers");
    shell(`<div class="toolbar"><span class="topbar-kicker">${current?.role ? `Selected: <strong>${esc(current.role)}</strong>` : "No career path selected yet"}</span></div><section class="role-grid">${roles.map(role => `<article class="role-card ${role.name === current?.role ? "selected" : ""}"><div class="d-flex justify-content-between align-items-start"><h3>${esc(role.name)}</h3>${role.name === current?.role ? `<span class="badge-soft green">Selected</span>` : ""}</div><p>${esc(role.description || `Build a skill profile for a ${role.name} role.`)}</p><div class="skill-tags">${role.requiredSkills.map(skill => `<span class="skill-tag">${esc(skill)}</span>`).join("")}</div><button class="btn ${role.name === current?.role ? "btn-primary" : "btn-outline-primary"} btn-sm" data-action="select-role" data-id="${role.id}">${role.name === current?.role ? "Selected" : "Choose this path"}</button></article>`).join("")}</section>`, user);
  }
  function renderAnalysis(report, user, error = "") {
    const result = report ? `<section class="surface surface-pad mb-3"><div class="d-flex justify-content-between gap-3 flex-wrap align-items-center"><div class="analysis-score"><div class="score-ring" style="--score:${report.matchPercentage}%"><strong>${report.matchPercentage}%</strong></div><div><span class="eyebrow">${esc(report.roleName)}</span><h2 class="mt-2 mb-1" style="font-size:20px;font-weight:800">${report.matchedCount} of ${report.requiredCount} skills matched</h2><p class="text-secondary mb-0">Analysis saved ${formatDate(report.createdAt)}</p></div></div><a class="btn btn-primary" href="roadmap.html">Build my roadmap ${icon("arrow-right")}</a></div><div class="progress-line mt-4"><span style="width:${report.matchPercentage}%"></span></div></section><section class="gap-grid"><article class="gap-box match"><h3>${icon("circle-check")} Matched skills <span class="badge-soft green">${report.matchedSkills.length}</span></h3>${report.matchedSkills.length ? report.matchedSkills.map(s => `<span class="gap-skill match">${esc(s)}</span>`).join("") : `<p class="text-secondary small mb-0">No required skills matched yet. Add skills and analyze again.</p>`}</article><article class="gap-box missing"><h3>${icon("circle-alert")} Skills to develop <span class="badge-soft red">${report.missingSkills.length}</span></h3>${report.missingSkills.length ? report.missingSkills.map(s => `<span class="gap-skill missing">${esc(s)}</span>`).join("") : `<p class="text-secondary small mb-0">You have matched every listed requirement.</p>`}</article></section>` : `<section class="surface surface-pad">${empty(error || "Choose a career path and add skills before your first analysis.", "scan-search")}<div class="d-flex gap-2 justify-content-center"><a class="btn btn-outline-primary" href="careers.html">Choose career path</a><a class="btn btn-outline-primary" href="skills.html">Add skills</a></div></section>`;
    shell(`<div class="toolbar"><span class="topbar-kicker">Analyses are saved automatically to your reports.</span><button class="btn btn-primary" data-action="run-analysis">${icon("refresh-cw")} Run new analysis</button></div><div id="analysis-result">${result}</div>`, user);
  }
  async function renderRoadmap(user) {
    const items = await api.get("/roadmap");
    shell(items.length ? `<section class="roadmap-list">${items.map(item => `<article class="roadmap-card"><div class="d-flex justify-content-between gap-2 align-items-start"><h3>${esc(item.skill)}</h3><span class="badge-soft ${item.status === "COMPLETED" ? "green" : item.status === "IN_PROGRESS" ? "amber" : ""}">${esc(item.status.replaceAll("_", " "))}</span></div><ol>${item.steps.map(step => `<li>${esc(step)}</li>`).join("")}</ol><label class="form-label small fw-bold" for="status-${item.id}">Learning status</label><select class="form-select roadmap-status" id="status-${item.id}" data-id="${item.id}"><option value="NOT_STARTED" ${item.status === "NOT_STARTED" ? "selected" : ""}>Not started</option><option value="IN_PROGRESS" ${item.status === "IN_PROGRESS" ? "selected" : ""}>In progress</option><option value="COMPLETED" ${item.status === "COMPLETED" ? "selected" : ""}>Completed</option></select></article>`).join("")}</section>` : `<section class="surface surface-pad">${empty("Run a skill analysis to build a roadmap from your missing skills.", "route")}<div class="text-center"><a class="btn btn-primary" href="analysis.html">Go to skill analysis</a></div></section>`, user);
  }
  async function renderRecommendations(user) {
    const result = await api.get("/recommendations");
    const body = result.suggestions.length ? `<div class="recommendation-list">${result.suggestions.map(item => `<article class="recommendation-row"><span class="order-dot">${esc(item.order)}</span><div><strong>${esc(item.skill)}</strong><div class="topbar-kicker">Priority skill Â· ${esc(result.role)}</div></div><div class="rec-detail"><strong>Practice project</strong>${esc(item.project)}</div><div class="rec-detail"><strong>Starting resource</strong>${esc(item.resource)}<div class="mt-1">${esc(item.tip)}</div></div></article>`).join("")}</div>` : `<section class="surface surface-pad">${empty("Your latest analysis has no missing skills. Keep your profile current and revisit the comparison as your goals change.", "badge-check")}</section>`;
    shell(body, user);
  }
  async function renderProgress(user) {
    const data = await api.get("/progress");
    shell(`<section class="metric-grid">${metric("Completed", data.completed, "Learning items finished", "circle-check", "green")}${metric("In progress", data.inProgress, "Currently being learned", "loader-circle", "")}${metric("Remaining", data.remaining, "Not yet completed", "book-open-check", "")}${metric("Analyses", data.reports.length, "Saved comparisons", "scan-search", "")}</section><section class="surface surface-pad"><div class="surface-title"><h2>Skill match history</h2><span class="topbar-kicker">Each point is a saved analysis</span></div>${data.reports.length ? `<div class="chart-wrap"><canvas id="progress-chart" aria-label="Skill match history"></canvas></div>` : empty("Your progress chart will appear after your first analysis.", "chart-no-axes-combined")}</section><section class="surface surface-pad mt-3"><div class="surface-title"><h2>Learning activity</h2><a href="roadmap.html">Open roadmap</a></div>${data.reports.length || data.completed || data.inProgress ? `<div class="d-flex gap-3 flex-wrap"><span class="badge-soft green">${data.completed} completed</span><span class="badge-soft amber">${data.inProgress} in progress</span><span class="badge-soft">${data.remaining} remaining</span></div>` : empty("Learning statuses appear here once you start a roadmap.", "route")}</section>`, user);
    if (data.reports.length && window.Chart) new Chart(document.getElementById("progress-chart"), { type: "line", data: { labels: [...data.reports].reverse().map(r => formatDate(r.date)), datasets: [{ label: "Skill match", data: [...data.reports].reverse().map(r => r.matchPercentage), borderColor: "#3867e8", backgroundColor: "#3867e81b", fill: true, tension: .34, pointRadius: 5 }] }, options: { maintainAspectRatio: false, scales: { y: { min: 0, max: 100, ticks: { callback: value => `${value}%` }, grid: { color: "#edf0f5" } }, x: { grid: { display: false } } } } });
  }
  async function renderReports(user) {
    const reports = await api.get("/reports");
    shell(`<section class="surface"><div class="table-wrap"><table class="table"><thead><tr><th>Report</th><th>Career path</th><th>Skill match</th><th>Matched</th><th>Created</th><th>Actions</th></tr></thead><tbody>${reports.map(report => `<tr><td class="fw-bold">${esc(report.title)}</td><td>${esc(report.roleName)}</td><td><span class="badge-soft ${report.matchPercentage >= 70 ? "green" : report.matchPercentage < 35 ? "red" : "amber"}">${report.matchPercentage}%</span></td><td>${report.matchedCount} / ${report.requiredCount}</td><td>${formatDate(report.createdAt)}</td><td><div class="report-actions d-flex"><button class="icon-btn" data-action="rename-report" data-id="${report.id}" data-title="${esc(report.title)}" title="Rename report" aria-label="Rename report">${icon("pencil")}</button><button class="icon-btn" data-action="export-report" data-id="${report.id}" title="Download PDF" aria-label="Download report as PDF">${icon("download")}</button><button class="icon-btn danger" data-action="delete-report" data-id="${report.id}" title="Delete report" aria-label="Delete report">${icon("trash-2")}</button></div></td></tr>`).join("")}</tbody></table>${reports.length ? "" : empty("Your analyses will be saved here automatically.", "file-chart-column")}</div></section>`, user);
  }
  async function renderProfile(user) {
    const profile = await api.get("/profile");
    shell(`<section class="surface surface-pad" style="max-width:680px"><form id="profile-form"><div class="mb-3"><label class="form-label fw-bold" for="profile-name">Name</label><input id="profile-name" name="name" class="form-control" maxlength="80" value="${esc(profile.name)}" required></div><div class="mb-3"><label class="form-label fw-bold" for="profile-email">Email</label><input id="profile-email" class="form-control" value="${esc(profile.email)}" readonly><div class="form-text">Email address is used to sign in and cannot be changed here.</div></div><div class="mb-3"><label class="form-label fw-bold" for="profile-bio">About you</label><textarea id="profile-bio" name="bio" class="form-control" maxlength="500" rows="4" placeholder="A short note about your goals">${esc(profile.bio || "")}</textarea></div><button class="btn btn-primary" type="submit">Save profile</button></form></section>`, user);
  }
  const landingAssistantAnswers = {
    roadmap: "To build a learning roadmap, choose a career role, add your skills, and run a skill analysis. The missing skills will become your learning plan.",
    skills: "Open My Skills and add tools or technologies you have used, separated by commas. Keep it accurate because the analysis uses this list.",
    career: "Open Career Paths and choose Java Developer, Python Developer, Full Stack Developer, Frontend Developer, Backend Developer, Software Tester, Data Analyst, or UI UX Designer.",
    analysis: "Skill analysis compares your current skills with the requirements of your selected career role and shows matched and missing skills.",
    progress: "Open Progress to view completed learning items, items in progress, remaining work, and your saved skill match history.",
    reports: "Open Saved Reports to review, rename, export, or delete your previous skill analyses.",
    account: "Use Create Account to register. If you already have an account, use Sign in. Use Forgot password if you need to reset your password.",
    password: "Use Forgot password on the Sign in page. Enter your registered email and confirm a new password with at least eight characters.",
    hello: "Hello. I can help you understand career paths, skills, skill analysis, learning roadmaps, reports, progress, and account access.",
    website: "Skill Gap Finder helps you compare your skills with a career role, identify missing skills, and create a practical learning roadmap.",
    login: "Use Sign in from the top navigation. Enter your registered email and password. If you do not have an account, choose Create account.",
    register: "Choose Create Account or Get Started, enter your name, email, and a password with at least eight characters, then submit the form."
  };

  function getLandingAssistantAnswer(query) {
    const text = String(query || "").toLowerCase().trim();
    if (!text) return "Please ask a question about careers, skills, analysis, roadmap, progress, reports, or account access.";
    if (/\b(hi|hello|hey|good morning|good evening)\b/.test(text)) return landingAssistantAnswers.hello;
    if (/\b(password|forgot|reset)\b/.test(text)) return landingAssistantAnswers.password;
    if (/\b(register|sign up|create account|new account)\b/.test(text)) return landingAssistantAnswers.register;
    if (/\b(login|sign in|log in)\b/.test(text)) return landingAssistantAnswers.login;
    if (/\b(account|profile)\b/.test(text) && !/\bcreate\b/.test(text)) return landingAssistantAnswers.account;
    if (/\b(roadmap|learning plan|learn)\b/.test(text)) return landingAssistantAnswers.roadmap;
    if (/\b(report|pdf|export)\b/.test(text)) return landingAssistantAnswers.reports;
    if (/\b(progress|completed|learning status)\b/.test(text)) return landingAssistantAnswers.progress;
    if (/\b(analy|compare|matched|missing skill)\b/.test(text)) return landingAssistantAnswers.analysis;
    if (/\b(skill|skills|tool|technology)\b/.test(text)) return landingAssistantAnswers.skills;
    if (/\b(career|job|role|direction|path)\b/.test(text)) return landingAssistantAnswers.career;
    if (/\b(what is|about|website|app|application)\b/.test(text)) return landingAssistantAnswers.website;
    return "I can help with skill matching, career choices, learning roadmaps, progress tracking, reports, sign in, registration, or password reset. Please ask one of those specifically.";
  }

  function appendChatMessage(text, sender = "bot") {
    const messages = document.getElementById("chat-messages");
    if (!messages) return;
    const message = document.createElement("div");
    message.className = `chat-message ${sender}`;
    const bubble = document.createElement("span");
    bubble.textContent = text;
    message.append(bubble);
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function sendChatQuestion(question) {
    const text = String(question || "").trim();
    if (!text) return;
    appendChatMessage(text, "user");
    const answer = getLandingAssistantAnswer(text);
    window.setTimeout(() => appendChatMessage(answer, "bot"), 180);
  }

  function speakLandingMessage(message) {
    appendChatMessage(message, "bot");
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const spoken = new SpeechSynthesisUtterance(message);
      spoken.rate = 1;
      spoken.pitch = 1;
      window.speechSynthesis.speak(spoken);
    }
  }
  function toggleLandingAssistant(open = null) {
    const panel = document.getElementById("voice-assistant");
    if (!panel) return;
    panel.classList.toggle("open", open === null ? !panel.classList.contains("open") : open);
  }

  function startVoiceListening(button) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      speakLandingMessage("Voice recognition is not available in this browser. Use Chrome or Edge and allow microphone access, or choose a quick prompt below.");
      return;
    }
    const recognition = new Recognition(); recognition.lang = "en-US"; recognition.interimResults = false;
    button.classList.add("listening"); button.setAttribute("aria-label", "Listening");
    const label = button.querySelector("span");
    if (label) label.textContent = "Listening...";
    recognition.onresult = event => {
      const query = event.results[0][0].transcript;
      appendChatMessage(query, "user");
      window.setTimeout(() => speakLandingMessage(getLandingAssistantAnswer(query)), 180);
    };
    recognition.onend = () => {
      button.classList.remove("listening");
      if (label) label.textContent = "Tap to speak";
    };
    recognition.onerror = event => {
      const message = event.error === "not-allowed"
        ? "Microphone access is blocked. Allow microphone permission in browser settings, then try again."
        : event.error === "no-speech"
          ? "I did not hear anything. Please try again and speak clearly."
          : "Voice recognition could not start. Try Chrome or Edge, or use a quick prompt.";
      speakLandingMessage(message);
    };
    recognition.start();
  }

  async function initialize() {
    if (page === "landing") { renderLanding(); return; }
    if (page === "login" || page === "register") { renderAuth(page); return; }
    if (page === "forgot-password") { renderForgotPassword(); return; }
    let user;
    try { user = await api.get("/auth/me"); }
    catch (error) {
      if (error.status === 401 || error.status === 403 || error.status === 500) {
        window.location.replace("login.html");
      } else {
        document.getElementById("app").innerHTML = `<main class="auth-form-side"><div class="auth-form"><h2>Backend unavailable</h2><p>Start the Spring Boot server on port 8080, then refresh this page.</p><a class="btn btn-primary w-100" href="login.html">Back to sign in</a></div></main>`;
      }
      return;
    }
    try {
      switch (page) {
        case "dashboard": { const [data, summary] = await Promise.all([api.get("/dashboard"), api.get("/progress")]); renderDashboard(data, user, summary); break; }
        case "skills": await renderSkills(user); break;
        case "careers": await renderCareers(user, await api.get("/dashboard")); break;
        case "analysis": { let report = null; try { report = await api.get("/analysis/latest"); } catch (e) { if (e.status !== 404) throw e; } renderAnalysis(report, user); break; }
        case "roadmap": await renderRoadmap(user); break;
        case "recommendations": await renderRecommendations(user); break;
        case "progress": await renderProgress(user); break;
        case "reports": await renderReports(user); break;
        case "profile": await renderProfile(user); break;
        default: window.location.replace("dashboard.html");
      }
    } catch (error) { shell(`<section class="surface surface-pad">${empty(error.message || "Could not load this page.", "circle-alert")}<div class="text-center"><button class="btn btn-outline-primary" onclick="location.reload()">Try again</button></div></section>`, user); }
  }
  async function submitForm(form) {
    const formData = new FormData(form);
    if (form.id === "auth-form") {
      const email = String(formData.get("email")).trim().toLowerCase(); const password = String(formData.get("password"));
      const alert = form.querySelector(".form-alert");
      const submitButton = form.querySelector("button[type='submit']");
      const originalLabel = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = page === "register" ? "Creating account..." : "Signing in...";
      try {
        if (page === "register") {
          const name = String(formData.get("name")).trim();
          if (name.length < 2) throw new Error("Please enter a name with at least two characters.");
          await api.post("/auth/register", { name, email, password });
          sessionStorage.setItem("authNotice", "Account created successfully. Please sign in.");
          window.location.replace("login.html");
          return;
        }
        await api.post("/auth/login", { email, password });
        await api.get("/auth/me");
        sessionStorage.setItem("authNotice", page === "register" ? "Account created successfully. Welcome to Skill Gap Finder!" : "Signed in successfully.");
        window.location.replace("dashboard.html");
      } catch (error) {
        alert.textContent = error.status === 409
          ? "An account already exists with this email. Please sign in or reset your password."
          : error.status === 401
            ? "Email or password is incorrect."
            : error.message || "Unable to sign in. Check that the backend is running on port 8080.";
        submitButton.disabled = false;
        submitButton.textContent = originalLabel;
      }
    }
    if (form.id === "add-skills-form") {
      const names = String(formData.get("skills")).split(/[\n,;]/).map(value => value.trim()).filter(Boolean);
      if (!names.length) return;
      try { await api.post("/skills/bulk", { skills: names }); toast("Skills added to your profile"); await renderSkills(await api.get("/auth/me")); }
      catch (error) { toast(error.message); }
    }
    if (form.id === "profile-form") {
      try { await api.put("/profile", { name: String(formData.get("name")).trim(), bio: String(formData.get("bio")).trim() }); toast("Profile saved"); initialize(); }
      catch (error) { toast(error.message); }
    }
    if (form.id === "forgot-form") {
      const email = String(formData.get("email")).trim().toLowerCase();
      const newPassword = String(formData.get("newPassword"));
      const confirmPassword = String(formData.get("confirmPassword"));
      const alert = form.querySelector(".form-alert");
      try {
        if (newPassword.length < 8) throw new Error("New password must be at least 8 characters.");
        if (newPassword !== confirmPassword) throw new Error("Passwords do not match.");
        await api.post("/auth/forgot-password", { email });
        await api.post("/auth/reset-password", { email, newPassword });
        toast("Password updated successfully. You can now sign in with your new password.");
        sessionStorage.setItem("authNotice", "Password updated successfully. Please sign in.");
        window.location.assign("login.html");
      } catch (error) { alert.textContent = error.message; }
    }
  }
  async function exportReport(id) {
    const report = (await api.get("/reports")).find(item => String(item.id) === String(id));
    if (!report) throw new Error("Report not found");
    if (!window.jspdf?.jsPDF) { window.print(); return; }
    const doc = new window.jspdf.jsPDF();
    doc.setFontSize(20); doc.text("Skill Gap Finder", 18, 22); doc.setFontSize(14); doc.text(report.title, 18, 34);
    doc.setFontSize(11); doc.text(`Career path: ${report.roleName}`, 18, 45); doc.text(`Analysis date: ${formatDate(report.createdAt)}`, 18, 53);
    doc.text(`Skill match: ${report.matchPercentage}% (${report.matchedCount} of ${report.requiredCount})`, 18, 61);
    let y = 77; doc.setFontSize(12); doc.text("Matched skills", 18, y); y += 8; doc.setFontSize(10);
    for (const skill of report.matchedSkills) { doc.text(`- ${skill}`, 21, y); y += 6; }
    y += 6; doc.setFontSize(12); doc.text("Skills to develop", 18, y); y += 8; doc.setFontSize(10);
    for (const skill of report.missingSkills) { if (y > 275) { doc.addPage(); y = 20; } doc.text(`- ${skill}`, 21, y); y += 6; }
    doc.save(`skill-gap-report-${report.id}.pdf`);
  }
  document.addEventListener("submit", event => {
    if (event.target.id === "chat-composer") {
      event.preventDefault();
      const input = document.getElementById("chat-input");
      sendChatQuestion(input?.value);
      if (input) input.value = "";
      return;
    }
    if (["auth-form", "add-skills-form", "profile-form", "forgot-form"].includes(event.target.id)) {
      event.preventDefault();
      submitForm(event.target);
    }
  });
  document.addEventListener("input", event => {
    if (event.target.id === "skill-search") {
      const query = event.target.value.trim().toLowerCase();
      document.querySelectorAll(".skill-row").forEach(row => { row.hidden = !row.dataset.skillName.includes(query); });
    }
  });
  document.addEventListener("change", async event => {
    if (event.target.matches(".roadmap-status")) {
      try { await api.patch(`/learning/${event.target.dataset.id}`, { status: event.target.value }); toast("Learning status updated"); }
      catch (error) { toast(error.message); }
    }
  });
  document.addEventListener("click", async event => {
    const button = event.target.closest("[data-action]"); if (!button) return;
    const action = button.dataset.action;
    try {
      if (action === "menu") document.getElementById("sidebar")?.classList.toggle("open");
      if (action === "logout") { await api.post("/auth/logout"); window.location.assign("index.html"); }
      if (action === "select-role") { await api.post(`/careers/select/${button.dataset.id}`); toast("Career path selected"); window.location.assign("analysis.html"); }
      if (action === "run-analysis") { button.disabled = true; button.innerHTML = `${icon("loader-circle")} Analyzing`; const report = await api.post("/analysis"); renderAnalysis(report, await api.get("/auth/me")); toast("Analysis saved to your reports"); }
      if (action === "edit-skill") {
        const name = window.prompt("Update skill name", button.dataset.name); if (!name?.trim()) return;
        await api.put(`/skills/${button.dataset.id}`, { name: name.trim() }); toast("Skill updated"); await renderSkills(await api.get("/auth/me"));
      }
      if (action === "delete-skill" && window.confirm("Remove this skill from your profile?")) { await api.delete(`/skills/${button.dataset.id}`); toast("Skill removed"); await renderSkills(await api.get("/auth/me")); }
      if (action === "rename-report") {
        const title = window.prompt("Report title", button.dataset.title); if (!title?.trim()) return;
        await api.put(`/reports/${button.dataset.id}`, { title: title.trim() }); toast("Report renamed"); await renderReports(await api.get("/auth/me"));
      }
      if (action === "delete-report" && window.confirm("Delete this saved analysis report?")) { await api.delete(`/reports/${button.dataset.id}`); toast("Report deleted"); await renderReports(await api.get("/auth/me")); }
      if (action === "export-report") await exportReport(button.dataset.id);
      if (action === "open-assistant") toggleLandingAssistant(true);
      if (action === "close-assistant") toggleLandingAssistant(false);
      if (action === "assistant-prompt") {
        const answer = landingAssistantAnswers[button.dataset.answer];
        appendChatMessage(button.textContent.trim(), "user");
        window.setTimeout(() => appendChatMessage(answer, "bot"), 180);
      }
      if (action === "start-voice") startVoiceListening(button);
    } catch (error) { toast(error.message || "That action could not be completed"); }
  });
  initialize();
})();
