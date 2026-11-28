const cards = [
  { id: 1, sport: "baseball", year: 1954, set: "Bowman", number: "65", variant: "", player: "", grade: "PSA VG 3", front: "images/card01-front.jpg", back: "images/card01-back.jpg", notes: "" },
  { id: 2, sport: "baseball", year: 1955, set: "Bowman", number: "202", variant: "", player: "", grade: "PSA EX-MT 6", front: "images/card02-front.jpg", back: "images/card02-back.jpg", notes: "" },
  { id: 3, sport: "baseball", year: 1956, set: "Topps", number: "135", variant: "White Back", player: "", grade: "PSA EX-MT 6", front: "images/card03-front.jpg", back: "images/card03-back.jpg", notes: "" },
  { id: 4, sport: "baseball", year: 1956, set: "Topps", number: "135", variant: "Gray Back", player: "", grade: "PSA VG-EX+ 4.5", front: "images/card04-front.jpg", back: "images/card04-back.jpg", notes: "" },
  { id: 5, sport: "baseball", year: 1957, set: "Topps", number: "95", variant: "", player: "", grade: "PSA EX-MT 6", front: "images/card05-front.jpg", back: "images/card05-back.jpg", notes: "" },
  { id: 6, sport: "baseball", year: 1958, set: "Topps", number: "418", variant: "Mantle/Aaron", player: "Mickey Mantle / Hank Aaron", grade: "PSA EX+ 5.5", front: "images/card06-front.jpg", back: "images/card06-back.jpg", notes: "" },
  { id: 7, sport: "baseball", year: 1958, set: "Topps", number: "418", variant: "Mantle/Aaron", player: "Mickey Mantle / Hank Aaron", grade: "CGC NM/Mint 8", front: "images/card07-front.jpg", back: "images/card07-back.jpg", notes: "" },
  { id: 8, sport: "baseball", year: 1961, set: "Topps", number: "300", variant: "", player: "", grade: "PSA NM 7", front: "images/card08-front.jpg", back: "images/card08-back.jpg", notes: "" },
  { id: 9, sport: "baseball", year: 1962, set: "Topps", number: "200", variant: "", player: "", grade: "MBA EX-MT 6", front: "images/card09-front.jpg", back: "images/card09-back.jpg", notes: "" },
  { id: 10, sport: "baseball", year: 1963, set: "Topps", number: "200", variant: "", player: "", grade: "PSA NM 7", front: "images/card10-front.jpg", back: "images/card10-back.jpg", notes: "" }
  // Add cards 11-50 here, copying the format above.
  // Basketball cards: use sport: "basketball".
];

function cardTitle(c) {
  return [c.year, c.set, "#" + c.number, c.variant].filter(Boolean).join(" ");
}
