// TLAE with Meghana Gaur, Fri 19 Mar 2027. Render: node posts/tlae/template/render.js posts/tlae/2027-03-19-meghana-gaur
// When she sends a photo, save it here as photo.jpg and set photo:"photo.jpg". Replace the working talk title and bio with hers.
window.CONTENT = {
  speaker: {
    name: "Meghana Gaur", first: "Meghana", initials: "MG", photo: "",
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
