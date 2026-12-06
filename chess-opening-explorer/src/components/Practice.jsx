// bring in { useState }
import { useState } from 'react';
// bring in ChessBoard
import ChessBoard from './ChessBoard';
// bring in OpeningSelector
import OpeningSelector from './OpeningSelector';
// bring in OpeningDetails
import OpeningDetails from './OpeningDetails';
// bring in MoveSuggestions
import MoveSuggestions from './MoveSuggestions';
// bring in VideoList
import VideoList from './VideoList';
// bring in videos
import videos from '../data/videos';
// bring in { getOpeningMoves, getPosition }
import { getOpeningMoves, getPosition } from '../utils/openingUtils';


// define Practice
function Practice(props) {
  // stores the player's color and selected opening
  const [playerColor, setPlayerColor] = useState('white');
  const [opening, setOpening] = useState(null);

  // stores the opening moves and the current move number
  const [moves, setMoves] = useState([]);
  const [step, setStep] = useState(0);

  // stores errors from the chessboard
  const [error, setError] = useState('');


  // rebuild the chessboard using the moves already played
  const game = getPosition(moves, step);

  // Black starts after White's first move
  const firstStep = playerColor === 'black' ? 1 : 0;
  const completed = opening !== null && step >= moves.length;


  // Start practicing an opening
  
  function startPractice(selectedOpening) {
    try {
      // convert the PGN into individual moves
      const openingMoves = getOpeningMoves(selectedOpening.pgn);

      if (openingMoves.length <= firstStep) {
        setError('Choose a longer opening variation.');
        return;
      }

      setOpening(selectedOpening);
      setMoves(openingMoves);
      setStep(firstStep);
      setError('');

    } catch (err) {
      setError('Unable to load this opening.');
    }
  }

  
  // Check the move the player makes on the board

  function handlePieceDrop(sourceSquare, targetSquare) {
    if (!opening || completed) {
      return false;
    }

    try {
      // try moving the selected piece
      const trialGame = getPosition(moves, step);
      const move = trialGame.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q'
      });

      // check whether this matches the opening
      if (move.san !== moves[step]) {
        setError('Try playing ' + moves[step] + '.');
        return false;
      }

      // move forward to the next player turn
      nextMove();
      return true;

    } catch (err) {
      setError('Illegal move. Try again.');
      return false;
    }
  }

  // Board buttons
 
  function nextMove() {
    // skip over the opponent's move automatically
    let nextStep = step + 2;
    if (nextStep > moves.length) {
      nextStep = moves.length;
    }
    setStep(nextStep);
    setError('');
  }


  function previousMove() {
    // return to the previous player turn
    let previous = step - 2;

    // handle a final move without an opponent response
    if (step === moves.length && (step - firstStep) % 2 === 1) {
      previous = step - 1;
    }
    if (previous < firstStep) {
      previous = firstStep;
    }

    setStep(previous);
    setError('');
  }


  function resetPractice() {
    setOpening(null);
    setMoves([]);
    setStep(0);
    setError('');
  }


  return (
    <main className="explorer-layout">

      {/* Left: useful chess videos */}
      <VideoList videos={videos.slice(0, 3)} />


      {/* Middle: chessboard and buttons */}
      <section className="panel board-panel">
        <ChessBoard
          position={game.fen()}
          playerColor={playerColor}
          isStarted={opening !== null && !completed}
          onPieceDrop={handlePieceDrop}
        />

        {!opening && <p>Choose an opening to begin.</p>}
        {completed && <p>Opening completed!</p>}

        {opening && (
          <div className="board-controls">
            <button
              disabled={step <= firstStep}
              onClick={previousMove}
            >
              Back
            </button>

            <button onClick={() => startPractice(opening)}>
              Restart
            </button>

            <button disabled={completed} onClick={nextMove}>
              Next
            </button>
          </div>
        )}

        {error && <p className="error-message">{error}</p>}

      </section>


      {/* Right: select an opening or view suggested moves */}
      <aside className="controls-panel">
        {!opening ? (
          <OpeningSelector
            openings={props.openings}
            playerColor={playerColor}
            setPlayerColor={setPlayerColor}
            startPractice={startPractice}
          />
        ) : (
          <section className="panel">
            <OpeningDetails opening={opening} />

            <MoveSuggestions
              moves={moves}
              step={step}
              playerColor={playerColor}
            />

            <button className="primary" onClick={resetPractice}>
              Change opening
            </button>
          </section>
        )}
      </aside>

    </main>
  );
}

// make Practice available to other files
export default Practice;
