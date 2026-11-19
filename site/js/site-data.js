/*
  Everything you'll need to update regularly lives in this file.
  You don't need to touch the HTML to add endorsements or swap in form links.
*/
window.SITE_DATA = {
  // Google Form links. Endorsements and yard sign requests share one combined form,
  // so both sets of buttons point to the same link. If one is left empty (""), its
  // buttons fall back to opening an email to the campaign with a pre-filled subject line.
  forms: {
    endorse: "https://forms.gle/ytr6ptRCoAYtJgRi7",
    yardSign: "https://forms.gle/ytr6ptRCoAYtJgRi7"
  },

  // ---------------------------------------------------------------------------
  // ENDORSEMENTS
  // While a list is empty, the site shows a friendly "coming soon" message.
  // ---------------------------------------------------------------------------

  // Community leaders: name plus role, shown in the order listed.
  // Format (copy a line, fill it in, and keep the comma between entries):
  //   { name: "Jane Smith", role: "Former River Forest Village Trustee" },
  leaders: [
  ],

  // River Forest neighbors: just names, in any order.
  // They're sorted by last name automatically, and the count updates itself.
  // Format (one name per line, in quotes, with a comma after each):
  //   "Jane Smith",
  //   "John Doe",
  neighbors: [
  ]
};
