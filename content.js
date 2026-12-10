/*
 * ===== EDIT THIS FILE ONLY =====
 * All the text on your portfolio lives here.
 * Change the words between the quotes '...'. Keep the quotes and commas.
 */
window.PORTFOLIO = {
  name: 'Muhammad Ilham bin Rosli',
  initials: 'MI',
  role: 'Bachelor of Mechanical Engineering Technology (Design and Analysis) with Honours, Year 2',
  university: 'Universiti Malaysia Pahang Al-Sultan Abdullah (UMPSA)',
  intro: "Hi, I'm Ilham. I study design and analysis at UMPSA, with an interest in ergonomics, CAD and simple tools that make engineering work easier.",

  about: [
    "I'm a second-year Mechanical Engineering Technology (Design and Analysis) student at UMPSA. My coursework covers product design, CAD modelling in CATIA V5 and ergonomic assessment of workplaces.",
    'This portfolio collects the projects I build along the way, starting with a RULA / REBA calculator for posture assessment.',
  ],

  skills: [
    { group: 'From coursework', items: ['CATIA V5 basics (part & assembly modelling)', 'Human manikin exercises in CATIA V5', 'RULA / REBA posture assessment'] },
    { group: 'Getting started with', items: ['Git & GitHub'] },
  ],

  projects: [
    {
      title: 'RULA / REBA Calculator',
      description: 'A web calculator for ergonomic posture assessment. Pick a posture for each body part and it shows the RULA or REBA score, risk level and the table-by-table breakdown. Built with the help of an AI coding assistant while learning GitHub.',
      tags: ['Ergonomics', 'JavaScript', 'GitHub Pages'],
      live: 'https://muhdilham165.github.io/rula-reba-calculator/',
      code: 'https://github.com/muhdilham165/rula-reba-calculator',
    },
    {
      title: 'FEA: Plate with a Central Hole',
      description: 'My first finite element analysis project. A 5 mm aluminium plate is pulled in tension in Fusion 360, and the peak stress at the hole is compared with theory. After a seven-run mesh convergence study, the result was 5.7% above the hand calculation. I set up the model; an AI coding assistant ran the mesh study and helped with the Python script and write-up.',
      tags: ['FEA', 'Fusion 360', 'Python'],
      live: '',
      code: 'https://github.com/muhdilham165/fea-plate-with-hole',
    },
    // To add a project, copy the block above (from { to },) and paste it here.
  ],

  contact: {
    email: 'ilhamrosli73@gmail.com',   // leave empty '' to hide
    github: 'https://github.com/muhdilham165',
    linkedin: 'https://www.linkedin.com/in/muhammad-ilham-rosli-08a491303/',   // leave empty '' to hide
  },
};
