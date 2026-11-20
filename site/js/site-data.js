/*
  Everything you'll need to update regularly lives in this file.
  You don't need to touch the HTML to add endorsements or swap in form links.
*/
window.SITE_DATA = {
  // Google Form for endorsements and yard sign requests (one combined form).
  // Every "Endorse Nate / Request a yard sign" button uses this link. If it's left
  // empty (""), the buttons open an email to the campaign instead.
  forms: {
    support: "https://forms.gle/ytr6ptRCoAYtJgRi7"
  },

  // ---------------------------------------------------------------------------
  // ENDORSEMENTS
  // While a list is empty, the site shows a friendly "coming soon" message.
  // ---------------------------------------------------------------------------

  // Community leaders: name plus role, shown in the order listed.
  // Format (copy a line, fill it in, and keep the comma between entries):
  //   { name: "Jane Smith", role: "Former River Forest Village Trustee" },
  leaders: [
    { name: "Cathy Adduci", role: "River Forest Village President" },
    { name: "Frowene Rodgers", role: "Fire and Police Commissioner" },
    { name: "Kevin Horan", role: "Fire and Police Commissioner" },
    { name: "Katie Bevan", role: "D90 Board of Education member and former River Forest Public Library Trustee" },
    { name: "Eric Isenberg", role: "D90 Board of Education member" },
    { name: "Mike Trucco", role: "Former Fire and Police Commission chair" },
    { name: "Ori Gottlieb", role: "Economic Development Commission member" },
  ],

  // River Forest neighbors: just names, in any order.
  // They're sorted by last name automatically, and the count updates itself.
  // Format (one name per line, in quotes, with a comma after each):
  //   "Jane Smith",
  //   "John Doe",
  neighbors: [
    "Elyse Cutler",
    "Giovanni Giannotti",
    "Amy Guralnick",
    "Kim Lefko",
    "Steve Lefko",
  ]
};
