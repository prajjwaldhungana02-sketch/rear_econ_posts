// TLAE with Meghana Gaur, Fri 19 Mar 2027. Render: node posts/tlae/template/render.js posts/tlae/2027-03-19-meghana-gaur
// photo.png is a PLACEHOLDER (initials). When she sends her photo, save it as photo.jpg, delete photo.png and set photo:"photo.jpg". Replace the working talk title and bio with hers.
window.CONTENT = {
  // Classic TLAE 5 look (the posters to post): node posts/tlae/template/classic-render.js posts/tlae/2027-03-19-meghana-gaur
  classic: {
    honorific: "Ms.", affiliation: "PhD Scholar at Princeton University",
    date: "Mar 19, 2027", time: "7 PM (NPT)", timeNote: "9:15 AM ET", platform: "Google Meet",
    zones: [["7:00 PM", "Nepal"], ["6:45 PM", "India"], ["1:15 PM", "GMT"], ["9:15 AM", "US Eastern"]],
    slides: ["speaker", "today", "thanks"]
  },
  when: {
    weekday: "FRIDAY", day: "19 MARCH", year: "2027", label: "19 March 2027", nepal: "7:00 PM",
    zones: [["7:00 PM", "Nepal"], ["6:45 PM", "India"], ["1:15 PM", "GMT"], ["9:15 AM", "US Eastern"]]
  },
  speaker: {
    name: "Meghana Gaur", first: "Meghana", initials: "MG", photo: "photo.png",
    role: "PhD candidate in Economics, Princeton University",
    talk: "From Maths to an Econ PhD: <b>Mentors, Choices and Honest Advice</b>"
  },
  slides: [
    { type: "savedate" },
    { type: "speaker", top: 262 },
    { type: "journey", top: 262,
      steps: [
        ["Mathematics and mathematical economics", "Undergraduate, Rice University"],
        ["PhD in Economics", "Princeton University, labor and macroeconomics"],
        ["Fri 19 March, 7:00 PM Nepal", "Her story, live, with your questions"]
      ],
      topics: ["Moving from maths to economics", "Why a good mentor matters", "What PhD life is really like", "Is a PhD right for you?"] },
    { type: "today" },
    { type: "thanks", top: 270,
      text: "for sharing your journey with <b>aspiring economists</b> across South Asia and beyond.",
      takeaways: [] }
  ]
};
