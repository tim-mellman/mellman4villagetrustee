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
    { name: "Lisa Gillis", role: "River Forest Village Trustee" },
    { name: "Bob O'Connell", role: "River Forest Village Trustee" },
    { name: "Respicio Vazquez", role: "River Forest Village Trustee" },
    { name: "Katie Bevan", role: "D90 Board of Education member and former River Forest Public Library Trustee" },
    { name: "Eric Isenberg", role: "D90 Board of Education member" },
    { name: "Kristine Mackey", role: "D90 Board of Education member" },
    { name: "Josh Gertz", role: "D200 Board of Education member" },
    { name: "Mark Hosty", role: "River Forest Township Clerk" },
    { name: "Susan Conti", role: "Former River Forest Village Trustee and Village Clerk" },
    { name: "Jeff Blaine", role: "Former D90 Board of Education president" },
    { name: "John Phelan", role: "Former D200 Board of Education president" },
    { name: "Judy Deogracias", role: "Former D90 Board of Education member and former Historic Preservation Commission member" },
    { name: "Frowene Rodgers", role: "Fire and Police Commissioner" },
    { name: "Kevin Horan", role: "Fire and Police Commissioner" },
    { name: "Mike Trucco", role: "Former Board of Fire and Police Commissioners chair" },
    { name: "Julie Jacobs", role: "Former Fire and Police Commissioner" },
    { name: "Raj Chiplunkar", role: "Economic Development Commission member" },
    { name: "Ori Gottlieb", role: "Economic Development Commission member" },
    { name: "Ross Lissuzzo", role: "Ethics Commission member" },
    { name: "Janet Saeger", role: "Historic Preservation Commission member" },
    { name: "Rick Gillis", role: "Traffic and Safety Commission member" },
    { name: "Corina Davis", role: "Development Review Board and Zoning Board of Appeals member" },
  ],

  // River Forest neighbors: just names, in any order.
  // They're sorted by last name automatically, and the count updates itself.
  // Format (one name per line, in quotes, with a comma after each):
  //   "Jane Smith",
  //   "John Doe",
  neighbors: [
    "Paul Aanonsen",
    "Rowena Abrahams",
    "Joe Baker",
    "Peter Bevan",
    "Sue Blaine",
    "Kim Briggs",
    "Kenn Brotman",
    "Aaron Burnstein",
    "Sadie Calvin",
    "Sheba Chiplunkar",
    "Matthew Conti",
    "Lauren Conway",
    "Mindy Credi",
    "Elyse Cutler",
    "Jim deBeers",
    "Bob Denise",
    "Jan Dressel",
    "Artur Feierberg",
    "Michael Flynn",
    "Terri Flynn",
    "Stephanie Franke",
    "Ron Friedman",
    "Carol Gerson",
    "Gary Gerson",
    "Giovanni Giannotti",
    "Karen Goldberg",
    "Mike Goldberg",
    "Amy Guralnick",
    "Henry Guralnick",
    "Sally Guralnick",
    "Jeff Hunkele",
    "Megan Hunkele",
    "Allison Jack",
    "Becca Kaufman",
    "Andrea Keeney",
    "Tyler Kirk",
    "Julie Krueger",
    "Krista Lambe",
    "Kim Lefko",
    "Steve Lefko",
    "Susan Lissuzzo",
    "Camille McLamb",
    "Carolyn Meanza",
    "Jean Davidson Meister",
    "John Meister",
    "Joe Mitzenmacher",
    "Kathy Navilio",
    "Chris Niewoehner",
    "Rachel Niewoehner",
    "Ted Perlstein",
    "Daniel Phelan",
    "Dan Potter",
    "David Robson",
    "Robin Rothbard",
    "Clara Rubinstein",
    "Stacy Saunders",
    "Lysette Schafer",
    "Richard Schneider",
    "Susan Schneider",
    "Peter Schonman",
    "Dania Sharma",
    "Vivek Sharma",
    "John Silvestri",
    "Karen Silvestri",
    "Natalie Siragusa",
    "Nancy Snyder",
    "Tom Snyder",
    "Joyce St. Clair",
    "Anna Sterk",
    "Adam Stern",
    "Seth Travis",
    "Tammy Travis",
    "Vladimir Tsesis",
    "Holly Utter",
    "Divya Variyam",
    "Bob Zeh",
    "Mary Anne Zeh",
    "Arie Zmora",
  ]
};
