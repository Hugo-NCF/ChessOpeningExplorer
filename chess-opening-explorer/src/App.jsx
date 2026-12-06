// bring in { useState, useEffect }
import { useState, useEffect } from 'react';
// bring in PageHeader
import PageHeader from './components/PageHeader';
// bring in Practice
import Practice from './components/Practice';
// bring in OpeningLibrary
import OpeningLibrary from './components/OpeningLibrary';
// bring in VideoList
import VideoList from './components/VideoList';
// bring in videos
import videos from './data/videos';
// bring in { loadOpenings }
import { loadOpenings } from './utils/openingUtils';
// bring in the stylesheet
import './App.css';


// define App
function App() {
  // stores the page the user is currently viewing
  const [tab, setTab] = useState('Home');

  // stores the openings from the Lichess dataset
  const [openings, setOpenings] = useState([]);

  // stores the loading state and any errors
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Load the opening dataset when the website opens

  useEffect(() => {

    async function getOpenings() {
      try {

        // load the JSON data
        const data = await loadOpenings();

        // save the openings in state
        setOpenings(data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    }

    getOpenings();

  }, []);


  return (
    <div className="app">

      <PageHeader tab={tab} setTab={setTab} />

      {loading && <p>Loading openings...</p>}
      {error && <p className="error-message">{error}</p>}


      {/* Show the selected page */}
      {tab === 'Home' && (
        <Practice openings={openings} />
      )}

      {tab === 'Openings' && (
        <OpeningLibrary openings={openings} />
      )}

      {tab === 'Videos' && (
        <VideoList videos={videos} fullPage={true} />
      )}

      {tab === 'About' && (
        <section className="panel about">
          <h2>About</h2>

          <p>
            This project helps beginners learn chess openings
            and practice different variations.
          </p>

          <p>Built with React, JavaScript, CSS, chess.js and react-chessboard.</p>
          <p>Opening data from the Lichess Chess Openings dataset.</p>
          <p>Python and Pandas were used to convert the dataset to JSON.</p>
          <p>Total openings: {openings.length}</p>
          <p>Educational videos by GothamChess.</p>

          <a
            href="https://github.com/lichess-org/chess-openings"
            target="_blank"
            rel="noopener noreferrer"
          >
            View the Lichess dataset
          </a>
        </section>
      )}

    </div>
  );
}

// make App available to other files
export default App;
