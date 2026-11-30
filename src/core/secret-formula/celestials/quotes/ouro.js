export const ouroQuotes = {
  initial: {
    id: 0,
    lines: [
      "Hello, I'm Ouro.",
      "You probably think all your efforts have been erased, don't you?",
      "I erased them, but I gave you a bonus.",
      "Every time you reach the end, you'll lose all your power, but in return, this bonus will grow.",
      "Good luck."
    ]
  },
  secondLoop: {
    id: 1,
    requirement: () => Ouro.loops >= 2,
    lines: [
      "You came back. Most things do not survive their first Loop.",
      "Your progress is gone, but the Loop remembers what you have learned."
    ]
  },
  thirdLoop: {
    id: 2,
    requirement: () => Ouro.loops >= 3,
    lines: [
      "You have started carrying pieces of your previous existence.",
      "Milestones are small anchors. They keep you from falling all the way back."
    ]
  },
  fourthLoop: {
    id: 3,
    requirement: () => Ouro.loops >= 4,
    lines: [
      "Time is becoming less important to you.",
      "You can afford to wait. The achievements will come to you."
    ]
  },
  fifthLoop: {
    id: 4,
    requirement: () => Ouro.loops >= 5,
    lines: [
      "Infinity is no longer only an ending.",
      "Even the possibility of an Infinity can now produce something."
    ]
  },
  sixthLoop: {
    id: 5,
    requirement: () => Ouro.loops >= 6,
    lines: [
      "Eternity can be drawn from the possibility of an Eternity.",
      "You are learning to make resets work for you."
    ]
  },
  seventhLoop: {
    id: 6,
    requirement: () => Ouro.loops >= 7,
    lines: [
      "Challenges are beginning to complete themselves.",
      "Soon, even the Glyphs will remember the shape of this cycle."
    ]
  },
  eighthLoop: {
    id: 7,
    requirement: () => Ouro.loops >= 8,
    lines: [
      "You have reached the eighth Loop.",
      "Take this Glyph. It is small, but it carries the shape of the cycle itself.",
      "Equip it when you are ready. Its effects are yours to use."
    ]
  }
};
