/*
  Everything you'll need to update regularly lives in this file.
  You don't need to touch the HTML to add endorsements or swap in form links.
*/
window.SITE_DATA = {
  // Paste the Google Form links here once they exist. Until then, the buttons
  // open an email to the campaign address with a pre-filled subject line.
  forms: {
    endorse: "",
    yardSign: ""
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
