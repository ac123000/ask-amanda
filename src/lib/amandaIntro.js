import { AMANDA } from "@/lib/amandaImages";

// The 7 intro screens. headlineParts: [before, highlighted, after]
export const INTRO_SCREENS = [
  {
    id: "opening",
    image: AMANDA.ribbon,
    kicker: "welcome",
    headlineParts: ["I've been helping people quietly for a while. Now I finally have a website!"],
    note: "hi, I'm Amanda 🧡",
  },
  {
    id: "point-1",
    image: AMANDA.peek,
    point: 1,
    headlineParts: ["Fun fact: I used to be the ", "interviewer", " 👀"],
    body: "At Citi, I interviewed students from my school for front-office roles, and my feedback helped decide who got to the final round. So yes, I've seen what makes interviewers go “ooh, I like this one” ✨",
  },
  {
    id: "point-2",
    image: AMANDA.latte,
    point: 2,
    headlineParts: ["I know the ", "candidate side", " really well."],
    body: "Interviews or offers at 3 of 5 top banks and 2 of 3 top consulting firms. Not luck, just a lot of prep I can now share with you ✨",
  },
  {
    id: "point-3",
    image: AMANDA.flag,
    point: 3,
    headlineParts: ["I've tried on ", "a lot of hats", ""],
    body: "banking, trading, research, marketing, and now I'm a PM (and got promoted, yay 🎉). Curious about any of these? I've probably been there.",
  },
  {
    id: "point-4",
    image: AMANDA.notebook,
    point: 4,
    headlineParts: ["Transferring or picking a major? Ooh, I ", "love", " this stuff 🧡"],
    body: "Ivy League applications? Competitive clubs? Honestly, I've helped with both, a lot. And yep, I was a club president myself, yay!",
  },
  {
    id: "point-5",
    image: AMANDA.globe,
    point: 5,
    headlineParts: ["And honestly, my favorite part: I have ", "friends in basically every industry", " 🌍"],
    body: "tech, finance, consulting, healthcare, you name it. Wondering what a job is really like? I'll get you the real scoop 🍵",
  },
  {
    id: "bot",
    image: AMANDA.wave,
    kicker: "ready when you are",
    headlineParts: ["Do you want to know more? You can talk to Amanda Bot."],
    cta: "Talk to Amanda Bot",
  },
];