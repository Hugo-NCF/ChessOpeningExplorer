// Educational notes for popular opening families
const openings = [
  {
    name: "Queen's Gambit",
    color: 'white',
    description: "Offer the c-pawn to challenge Black's central pawn.",
    strategy: 'Develop knights, build central pressure and castle.',
    mistake: 'Do not rush to recover the pawn at the cost of development.'
  },
  {
    name: 'Italian Game',
    color: 'white',
    description: 'Develop the bishop toward f7 and prepare to castle.',
    strategy: 'Build a strong center with c3 and d4 when appropriate.',
    mistake: 'Avoid premature attacks before developing your pieces.'
  },
  {
    name: 'Ruy Lopez',
    color: 'white',
    description: 'Pressure the knight on c6 and indirectly challenge e5.',
    strategy: 'Castle and prepare central pawn breaks.',
    mistake: 'Do not assume capturing the knight wins the e5 pawn.'
  },
  {
    name: 'London System',
    color: 'white',
    description: 'Develop the dark-square bishop early and build a solid setup.',
    strategy: 'Use e3, Nf3 and c3 when appropriate.',
    mistake: 'Watch for early pressure against b2.'
  },
  {
    name: 'Sicilian Defense',
    color: 'black',
    description: 'Challenge e4 with c5 and create an asymmetric position.',
    strategy: 'Develop actively and look for central or queenside counterplay.',
    mistake: 'Do not neglect king safety while chasing counterplay.'
  },
  {
    name: 'French Defense',
    color: 'black',
    description: "Prepare d5 with e6 to challenge White's center.",
    strategy: 'Pressure the pawn chain with c5 and sometimes f6.',
    mistake: 'Plan how to develop the light-square bishop.'
  },
  {
    name: 'Caro-Kann Defense',
    color: 'black',
    description: 'Prepare d5 with c6 for a solid central structure.',
    strategy: 'Develop the light-square bishop before closing it in when possible.',
    mistake: 'Avoid passive play after establishing the center.'
  },
  {
    name: "King's Indian Defense",
    color: 'black',
    description: 'Allow White central space while preparing counterplay.',
    strategy: 'Fianchetto the bishop, castle and challenge the center.',
    mistake: 'Do not launch a pawn attack without considering the center.'
  }
];

// make openings available to other files
export default openings;
