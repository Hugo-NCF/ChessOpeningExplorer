// bring in { useState }
import { useState } from 'react';
// bring in notes
import notes from '../data/openings';
// bring in { getVariations }
import { getVariations } from '../utils/openingUtils';


// define OpeningSelector
function OpeningSelector(props) {
  // stores the opening and variation selected by the user
  const [family, setFamily] = useState('');
  const [variation, setVariation] = useState('');


  // only show openings for the selected color
  const families = notes.filter(note => note.color === props.playerColor);

  // find variations for the selected opening
  const variations = getVariations(props.openings, family);

  // find the actual variation object from the dataset
  const selectedOpening = variations.find(opening =>
    String(opening.id) === variation
  );


  // clear both dropdowns when the color changes
  function changeColor(color) {
    props.setPlayerColor(color);
    setFamily('');
    setVariation('');
  }


  // clear the variation when the opening changes
  function changeFamily(name) {
    setFamily(name);
    setVariation('');
  }


  return (
    <section className="panel opening-panel">

      <h2>Opening Setup</h2>

      {/* Choose a color */}
      <label>Choose your color:</label>

      <div className="color-buttons">
        <button
          className={props.playerColor === 'white' ? 'selected' : ''}
          onClick={() => changeColor('white')}
        >
          ♙ White
        </button>

        <button
          className={props.playerColor === 'black' ? 'selected' : ''}
          onClick={() => changeColor('black')}
        >
          ♟ Black
        </button>
      </div>


      {/* Choose an opening family */}
      <label htmlFor="family">Choose an opening:</label>

      <select
        id="family"
        value={family}
        onChange={event => changeFamily(event.target.value)}
      >
        <option value="">Select an opening</option>

        {families.map(note => (
          <option key={note.name} value={note.name}>
            {note.name}
          </option>
        ))}
      </select>


      {/* Choose a variation from the Lichess dataset */}
      <label htmlFor="variation">Choose a variation:</label>

      <select
        id="variation"
        value={variation}
        disabled={!family}
        onChange={event => setVariation(event.target.value)}
      >
        <option value="">Select a variation</option>

        {variations.map(opening => (
          <option key={opening.id} value={opening.id}>
            {opening.name}
          </option>
        ))}
      </select>


      <button
        className="primary"
        disabled={!selectedOpening}
        onClick={() => props.startPractice(selectedOpening)}
      >
        Start
      </button>

    </section>
  );
}

// make OpeningSelector available to other files
export default OpeningSelector;
