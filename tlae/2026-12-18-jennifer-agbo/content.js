// TLAE with Jennifer Agbo, Fri 18 Dec 2026, 8:00 AM ET = 6:45 PM Nepal. Render: node posts/tlae/template/render.js posts/tlae/2026-12-18-jennifer-agbo
// Photo and bio from Jennifer's email of 5 Dec 2026 (bio.md; photo.jpg is a square crop of photo-original.jpg). The talk title is still a working title.
window.CONTENT = {
  // Classic TLAE 5 look (the posters to post): node posts/tlae/template/classic-render.js posts/tlae/2026-12-18-jennifer-agbo
  classic: {
    honorific: "Ms.", affiliation: "PhD Scholar at Princeton University",
    date: "Dec 18, 2026", time: "6:45 PM (NPT)", timeNote: "8:00 AM ET", platform: "Google Meet",
    zones: [["6:45 PM", "Nepal"], ["6:30 PM", "India"], ["1:00 PM", "GMT"], ["8:00 AM", "US Eastern"]],
    slides: ["speaker", "today", "thanks"]
  },
  when: {
    weekday: "FRIDAY", day: "18 DECEMBER", year: "2026", label: "18 December 2026", nepal: "6:45 PM",
    zones: [["6:45 PM", "Nepal"], ["6:30 PM", "India"], ["1:00 PM", "GMT"], ["8:00 AM", "US Eastern"]]
  },
  speaker: {
    name: "Jennifer Agbo", first: "Jennifer", initials: "JA", photo: "photo.jpg",
    role: "PhD student, Science, Technology and Environmental Policy, Princeton University",
    talk: "From Nsukka to Princeton: <b>Economics, Climate and Energy</b>"
  },
  slides: [
    { type: "savedate", top: 250, size: 96 },
    { type: "speaker", top: 262 },
    { type: "journey", top: 262, kicker: "This Friday",
      steps: [
        ["BSc Economics, University of Nigeria, Nsukka", "Then KPMG Nigeria and Lagos Business School"],
        ["MA, Yale University", "International and Development Economics"],
        ["Predoc, University of Chicago", "Energy Policy Institute (EPIC), Climate Impact Lab"],
        ["PhD, Princeton University", "Science, Technology and Environmental Policy"]
      ],
      topics: ["From a job at KPMG back to economics", "What a predoc is, and how to get one", "Researching climate and energy access", "Mentoring young African scholars"] },
    { type: "today" },
    { type: "thanks", top: 270,
      text: "for sharing your journey with <b>aspiring economists</b> around the world.",
      takeaways: [] }
  ]
};
