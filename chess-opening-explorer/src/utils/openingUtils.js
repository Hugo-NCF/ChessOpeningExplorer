// bring in { Chess }
import { Chess } from 'chess.js';


// ----------------------------------------------------------
// Load the chess opening dataset
// ----------------------------------------------------------

export async function loadOpenings() {
  // fetch the JSON file created by the Python script
  const response = await fetch(
    import.meta.env.BASE_URL + 'data/openings.json'
  );

  if (!response.ok) {
    throw new Error('Failed to load openings')
  }

  // convert the response into JavaScript data
  const openings = await response.json();

  return openings
}


// ----------------------------------------------------------
// Search and filter openings
// ----------------------------------------------------------

export function searchOpenings(openings, searchText) {
  // convert the search to lowercase
  const search = searchText.toLowerCase();

  // keep openings that match the name
  return openings.filter(opening =>
    opening.name.toLowerCase().includes(search)
  );
}


export function getVariations(openings, family) {
  // only look for variations after an opening is selected
  if (family === '') {
    return []
  }

  return openings.filter(opening =>
    opening.name.includes(family)
  );
}


// ----------------------------------------------------------
// Chessboard functions
// ----------------------------------------------------------

export function getOpeningMoves(pgn) {
  const game = new Chess();

  // chess.js reads the PGN and returns the moves
  game.loadPgn(pgn)

  return game.history()
}


export function getPosition(moves, step) {
  const game = new Chess();

  // replay the moves up to the current step
  for (let i = 0; i < step; i++) {
    game.move(moves[i])
  }

  return game
}


export function moveLabel(move, index) {
  // convert the move index into a chess move number
  const number = Math.floor(index / 2) + 1;
  const dots = index % 2 === 0 ? '.' : '...';

  return number + dots + ' ' + move
}
