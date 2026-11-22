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
    // Ordered by seniority: current elected officials, then former elected
    // officials, then current and former commission members.
    { name: "Cathy Adduci", role: "River Forest Village President" },
    { name: "Katie Bevan", role: "D90 Board of Education member and former River Forest Public Library Trustee" },
    { name: "Eric Isenberg", role: "D90 Board of Education member" },
    { name: "Kristine Mackey", role: "D90 Board of Education member" },
    { name: "Jeff Blaine", role: "Former D90 Board of Education president" },
    { name: "Frowene Harvey-Rodgers", role: "Fire and Police Commissioner" },
    { name: "Kevin Horan", role: "Fire and Police Commissioner" },
    { name: "Mike Trucco", role: "Former Fire and Police Commission chair" },
    { name: "Raj Chiplunkar", role: "Economic Development Commission member" },
    { name: "Ori Gottlieb", role: "Economic Development Commission member" },
    { name: "Ross Lissuzzo", role: "Ethics Commission member" },
  ],

  // River Forest neighbors: just names, in any order.
  // They're sorted by last name automatically, and the count updates itself.
  // Format (one name per line, in quotes, with a comma after each):
  //   "Jane Smith",
  //   "John Doe",
  neighbors: [
    "Joe Baker",
    "Peter Bevan",
    "Sue Blaine",
    "Aaron Burnstein",
    "Sheba Chiplunkar",
    "Mindy Credi",
    "Elyse Cutler",
    "Artur Feierberg",
    "Ron Friedman",
    "Carol Gerson",
    "Gary Gerson",
    "Giovanni Giannotti",
    "Karen Goldberg",
    "Mike Goldberg",
    "Amy Guralnick",
    "Allison Jack",
    "Becca Kaufman",
    "Kim Lefko",
    "Steve Lefko",
    "Susan Lissuzzo",
    "Camille McLamb",
    "Chris Niewoehner",
    "Rachel Niewoehner",
    "Dan Potter",
    "Clara Rubinstein",
    "Peter Schonman",
    "Dania Sharma",
    "Vivek Sharma",
    "Joyce St. Clair",
    "Adam Stern",
    "Vladimir Tsesis",
    "Holly Utter",
    "Bob Zeh",
    "Mary Anne Zeh",
  ]
};
