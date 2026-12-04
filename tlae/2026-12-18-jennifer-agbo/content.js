// TLAE with Jennifer Agbo, Fri 18 Dec 2026, 8:00 AM ET = 6:45 PM Nepal. Render: node posts/tlae/template/render.js posts/tlae/2026-12-18-jennifer-agbo
// When she sends a headshot, save it here as photo.jpg and set photo:"photo.jpg". Replace the working talk title and the journey steps with hers.
window.CONTENT = {
  when: {
    weekday: "FRIDAY", day: "18 DECEMBER", year: "2026", label: "18 December 2026", nepal: "6:45 PM",
    zones: [["6:45 PM", "Nepal"], ["6:30 PM", "India"], ["1:00 PM", "GMT"], ["8:00 AM", "US Eastern"]]
  },
  speaker: {
    name: "Jennifer Agbo", first: "Jennifer", initials: "JA", photo: "",
    role: "PhD student, Science, Technology and Environmental Policy, Princeton University",
    talk: "Finding My Way into <b>Economics and Policy</b>"
  },
  slides: [
    { type: "savedate", top: 250, size: 96 },
    { type: "speaker", top: 262 },
    { type: "journey", top: 262, kicker: "This Friday",
      steps: [
        ["First steps", "Her studies and early work (to confirm with Jennifer)"],
        ["PhD, Princeton University", "Science, Technology and Environmental Policy (STEP)"],
        ["Fri 18 December, 6:45 PM Nepal", "Her story, live, with your questions"]
      ],
      topics: ["How she found economics and policy", "Choosing a PhD programme", "What PhD life is really like", "Advice for students starting out"] },
    { type: "today" },
    { type: "thanks", top: 270,
      text: "for sharing your journey with <b>aspiring economists</b> around the world.",
      takeaways: [] }
  ]
};
