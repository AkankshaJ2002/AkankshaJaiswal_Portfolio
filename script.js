const profile = {
  name: "Akanksha Jaiswal",
  role: "Portfolio Website",
  summary:
    "I build meaningful projects with a blend of clean design, strong execution, and a continuous learning mindset.",
  about:
    "I am an enthusiastic and goal-focused professional. I enjoy converting ideas into practical solutions and collaborating on projects that create measurable value.",
  email: "akanksha@example.com",
  github: "https://github.com/AkankshaJ2002",
  linkedin: "https://www.linkedin.com/",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "Responsive Design",
    "Git & GitHub",
    "Problem Solving",
    "Communication"
  ],
  projects: [
    {
      title: "Project One",
      description: "Replace with your real project description from your CV.",
      live: "#",
      code: "#"
    },
    {
      title: "Project Two",
      description: "Add your main outcomes, tools used, and your impact.",
      live: "#",
      code: "#"
    },
    {
      title: "Project Three",
      description: "Highlight measurable result, such as users reached or time saved.",
      live: "#",
      code: "#"
    }
  ],
  experience: [
    {
      role: "Role Title",
      org: "Organization Name",
      period: "YYYY - YYYY",
      detail: "Write your key responsibilities and achievements."
    }
  ],
  education: [
    {
      degree: "Degree / Course",
      school: "Institution Name",
      period: "YYYY - YYYY",
      detail: "Any distinctions, percentages, or notable coursework."
    }
  ]
};

const byId = (id) => document.getElementById(id);

function renderHero() {
  byId("heroName").textContent = profile.name;
  byId("heroRole").textContent = profile.role;
  byId("heroSummary").textContent = profile.summary;
  byId("aboutText").textContent = profile.about;
  byId("footerName").textContent = profile.name;
  byId("year").textContent = ` | ${new Date().getFullYear()}`;
}

function renderSkills() {
  const skillsEl = byId("skillsList");
  skillsEl.innerHTML = profile.skills.map((skill) => `<span>${skill}</span>`).join("");
}

function renderProjects() {
  const projectsEl = byId("projectsList");
  projectsEl.innerHTML = profile.projects
    .map(
      (project) => `
      <article class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-links">
          <a href="${project.live}" target="_blank" rel="noreferrer">Live</a>
          <a href="${project.code}" target="_blank" rel="noreferrer">Code</a>
        </div>
      </article>
    `
    )
    .join("");
}

function renderTimeline(list, rootId, keyTitle, keySub) {
  const root = byId(rootId);
  root.innerHTML = list
    .map(
      (item) => `
      <article class="timeline-item">
        <h3>${item[keyTitle]}</h3>
        <p class="meta">${item[keySub]} | ${item.period}</p>
        <p>${item.detail}</p>
      </article>
    `
    )
    .join("");
}

function renderContact() {
  byId("emailLink").href = `mailto:${profile.email}`;
  byId("emailLink").textContent = profile.email;
  byId("githubLink").href = profile.github;
  byId("linkedinLink").href = profile.linkedin;
}

function setupNav() {
  const menuBtn = byId("menuBtn");
  const nav = byId("navMenu");

  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

renderHero();
renderSkills();
renderProjects();
renderTimeline(profile.experience, "experienceList", "role", "org");
renderTimeline(profile.education, "educationList", "degree", "school");
renderContact();
setupNav();
setupReveal();
