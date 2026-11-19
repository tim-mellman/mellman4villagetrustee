/*
  Everything you'll need to update regularly lives in this file.
  You don't need to touch the HTML to add endorsements or swap in form links.
*/
window.SITE_DATA = {
  // Google Form links. If one is left empty (""), its buttons fall back to
  // opening an email to the campaign address with a pre-filled subject line.
  forms: {
    endorse: "https://forms.gle/Z9bdqhC7HQWrsKmL9",
    yardSign: "https://forms.gle/FY7shUWEiqyp2STt9"
  },

  // Community leaders: name plus role, shown in the order listed.
  // PLACEHOLDERS: delete these sample entries before launch.
  leaders: [
    { name: "Leader Name", role: "Role or title, e.g. former Village Trustee" },
    { name: "Leader Name", role: "Role or title" },
    { name: "Leader Name", role: "Role or title" },
    { name: "Leader Name", role: "Role or title" }
  ],

  // River Forest neighbors: just names. Sorted by last word automatically.
  // PLACEHOLDERS: delete these sample entries before launch.
  neighbors: Array.from({ length: 42 }, function (_, i) { return "Neighbor Name " + (i + 1); })
};
