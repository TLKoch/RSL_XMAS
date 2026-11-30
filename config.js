// =====================================================================
//  Scavenger hunt content. Edit this file, then upload it to GitHub.
//  Everything here is readable by anyone who opens the page source,
//  so do not put anything secret in it.
// =====================================================================

const HUNT = {
  title: "RSL XMAS Foxtrail",
  subtitle: "RSL group Schnitzeljagd · Irchel → Die Waid",

  // Number of groups that can be chosen on the start screen.
  groups: [
  { name: "Blue", colour: "#5AB8E0" },
  { name: "Green", colour: "#68B53C" },
  { name: "Red (pink)", colour: "#FF9CCD" },
  { name: "NIR (purple)", colour: "#CFB8D6" },
  { name: "SWIR (teal)", colour: "#92D3DE" }
],

  // Shown before the first station.
  intro:
    "Long ago, a geographer buried something precious somewhere between Irchel and " +
    "the Christmas dinner at Die Waid. Nobody knows exactly what. Some say gold. " +
    "Some say chocolate. One colleague swears it is a perfectly calibrated spectrometer. " +
    "Eight stations guard the way. At each one, a multiple-choice riddle awaits, and every " +
    "answer carries a number. Collect them all: your logbook keeps them safe. Once you have " +
    "answered, the clue to the next station is revealed. But beware: an answer, once locked in, " +
    "can never be changed, so put your heads together before you choose. Modern magic is " +
    "permitted: you may consult your phones, maps and any oracle of the internet. Keep your " +
    "wits sharp and your feet quick, for the treasure at the end belongs to those who are fast " +
    "and right. Lost in the fog? Send word to the Schnitzeljagd Masters and Masteresses on WhatsApp.",

  // Clue to the first station (shown after the intro).
  firstClue: "Let's start from the Lichthof... Are you ready?",

  // Shown at the very end, above the list of answers.
  finale:
    "Almost there, and your toes have earned it! Follow Obere Waidstrasse towards Die Waid. " +
    "Keep your eyes open on the way: a wooden sign near the restaurant has its own opinion " +
    "about the deer’s birthday. But now it’s too late to change your answer, sorry. " +
    "The eighth riddle is solved, and the fog begins to lift. Your logbook now holds the " +
    "secret numbers, but the treasure will not open for numbers alone. Add them all up: " +
    "their sum is the key. Then climb to Die Waid and seek out the L-shaped staircase, " +
    "where the treasure lies waiting. Should the lock refuse you, one of your answers has " +
    "led you astray: study the riddles below, compare notes with the other groups, and try " +
    "again. And whatever the lock decides, the Christmas apéro and dinner are yours anyway.",

  // true: the end screen also shows the correct answer for each question.
  revealCorrect: false,

  // The lock code shown at the end. "stations" lists which stations' numbers
  // form the code, in order (1 = first station). Use all eight for an
  // 8-digit code, or e.g. [2, 4, 6, 8] for a 4-digit lock.
  // With the correct answers below, all eight stations give 7 3 6 1 4 8 5 2.
  lock: {
    mode: "none",
    label: "Lock code",
    stations: [1, 2, 3, 4, 5, 6, 7, 8]
  },

  // Each station: a name (shown once the team has arrived), the question,
  // the options with their numbers, the correct option (only used if
  // revealCorrect is true), and the clue to the NEXT station.
  stations: [
    {
      name: "Station 1 · Department of Geography, UZH",
      question: "In our building, there are many 3D models. One of these is a historical recreation of a famous location, based on the work of a famous Swiss ____________. What was his profession?",
      options: [
        { text: "Geographer", number: 1492 },
        { text: "Geologist", number: 1247 },
        { text: "Historian", number: 1028 },
        { text: "Biologist", number: 1120 }
      ],
      // correct: 1,
      nextClue: "Go to where new water formed in the park this year: the most northern pond in Irchelpark."
    },
    {
      name: "Station 2 · New Pond",
      question: "Which amazing animal was translocated from the old to this new pond to save its existence?",
      options: [
        { text: "Argna ferrari", number: 542 },
        { text: "Merdigera obscura", number: 938 },
        { text: "Bithynia leachii", number: 893 },
        { text: "Cepaea nemoralis", number: 691 }
      ],
      // correct: 2,
      nextClue: "Go to the most slippery part of Irchel, where you can find a lifesaving long sledge."
    },
    {
      name: "Station 3 · Slippery Footbridge",
      question: "In the night, a collection of shifting lights, a research project by colleagues from our own department, leads your way to the place where many arrive and many go. On 13 December, two of Zurich's blue-and-white rail companions will leave us, and an old friend will return right here. Add the number of lights you counted to the line numbers of the two that leave (not the returning friend's!). The sum reveals an atomic number. Which element is it?",
      options: [
        { text: "Livermorium", number: 1580 },
        { text: "Moscovium", number: 1659 },
        { text: "Mendelevium", number: 1365 },
        { text: "Copernicium", number: 1273 }
      ],
      // correct: 0,
      nextClue: "You might want to take public transport or walk, but then climb onto the back of the Red Spider and admire this magnificent monument to 1970s car-friendly city planning. Somewhere at the north end hides a red sign that all of Zurich knows: home of discount wine and “Feierabendbier”. Spotted it? Climb down one of the spider’s legs and pay it a visit."
    },
    {
      name: "Station 4 · Denner",
      question: "Autumn has arrived in the veggie aisle! How much does the seasonal orange vegetable on special offer cost?",
      options: [
        { text: "CHF 1.95", number:  412 },
        { text: "CHF 2.95", number: 144 },
        { text: "CHF 2.45", number: 629 },
        { text: "CHF 4.95", number: 223 }
      ],
      // correct: 3,
      nextClue: "Leave the traffic behind and head uphill onto Obere Waidstrasse. Stop where you hear the water burbling and babbling."
    },
    {
      name: "Station 5 · Fountain",
      question: "Can you see the troll running off with his red bundle? Add up all the digits of his number. What do you get?",
      options: [
        { text: "42", number: 1047 },
        { text: "111", number: 1599 },
        { text: "37", number: 1365 },
        { text: "39", number: 1171 }
      ],
      // correct: 1,
      nextClue: "Keep walking and enjoy the view until two benches appear on your right. Take a seat. You’ve earned it."
    },
    {
      name: "Station 6 · Benches",
      question: "Look out over the city lights… What? Someone has marked a point of interest?! Why? We have no clue. But you can for sure figure out its coordinates, right? (Round to 3 decimals, about 111 m accuracy.)",
      options: [
        { text: "47.990, 8.735", number: 1022 },
        { text: "47.591, 8.321", number: 592 },
        { text: "47.391, 8.521", number: 976 },
        { text: "47.111, 8.321", number: 718 }
      ],
      // correct: 3,
      nextClue: "Keep walking until you reach the playground. Oh no, it’s fenced off! Sorry, the slide is closed for grown-ups today. But we never said you couldn’t play…"
    },
    {
      name: "Station 7 · Playground",
      question: "You’re the Remote Sensing Labs, so show the world what you do, with dance moves only! Record a short video (max. 30 seconds) explaining remote sensing. No talking allowed. Send the video to the Schnitzeljagd Masters and Masteresses. They also want to have some fun. They will reply with a verdict. Only choose the option that matches their reply, because it decides whether you may continue towards the yummy food and drinks ",
      options: [
        { text: "Cloud-free scene: processing approved", number: 1438 },
        { text: "Too cloudy: please revisit the site", number: 1567 },
        { text: "Mixed pixel: signal unclear", number: 1164 },
        { text: "Out of swath: try a new orbit", number: 1613 }
      ],
      // correct: 0,
      nextClue: "Keep going until you meet someone with antlers."
    },
    {
      name: "Station 8 · Fallow deers",
      question: "Oh damn! You encountered fallow deer (Dama dama). These locals have lived here for a long time. When was the Tierpark founded? Somewhere nearby, black and white pixels are whispering the answer. Read them like a true remote sensing expert.",
      options: [
        { text: "1976", number: 816 },
        { text: "1975", number: 494 },
        { text: "1977", number: 453 },
        { text: "1974", number: 725 }
      ],
      // correct: 2,
      nextClue: "" // last station: the finale text above is shown instead
    }
  ]
};
