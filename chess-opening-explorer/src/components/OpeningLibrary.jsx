// bring in { useState }
import { useState } from 'react';
// bring in { searchOpenings }
import { searchOpenings } from '../utils/openingUtils';


// define OpeningLibrary
function OpeningLibrary(props) {
  // stores the search text typed by the user
  const [search, setSearch] = useState('');

  // filter the openings using the search text
  const results = searchOpenings(props.openings, search);


  return (
    <section className="panel library">

      <h2>Openings</h2>

      <label htmlFor="search">Search openings:</label>

      <input
        id="search"
        value={search}
        placeholder="Search by opening name"
        onChange={event => setSearch(event.target.value)}
      />

      <p>{results.length} openings found</p>


      {/* Keep the openings in a scrollable list */}
      <div className="library-list">
        {results.map(opening => (
          <article className="library-row" key={opening.id}>
            <h3>{opening.eco} - {opening.name}</h3>
            <p>{opening.pgn}</p>
          </article>
        ))}
      </div>

    </section>
  );
}

// make OpeningLibrary available to other files
export default OpeningLibrary;
