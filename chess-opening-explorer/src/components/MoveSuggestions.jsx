// bring in { moveLabel }
import { moveLabel } from '../utils/openingUtils';


// define MoveSuggestions
function MoveSuggestions(props) {
  return (
    <section>

      <h3>Suggested Moves</h3>

      <div className="move-list">
        {props.moves.map((move, index) => {

          // check which side is playing this move
          const color = index % 2 === 0 ? 'white' : 'black';

          // show whether a move was played or is still upcoming
          let message = 'Opponent';

          if (index < props.step) {
            message = 'Played';

          } else if (color === props.playerColor) {
            message = 'Your move';
          }

          return (
            <div
              key={index}
              className={index === props.step ? 'move-row current-move' : 'move-row'}
            >
              <span>{moveLabel(move, index)}</span>
              <span>{message}</span>
            </div>
          )
        })}
      </div>

    </section>
  );
}

// make MoveSuggestions available to other files
export default MoveSuggestions;
