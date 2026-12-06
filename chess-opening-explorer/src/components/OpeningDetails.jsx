// bring in notes
import notes from '../data/openings';


// define OpeningDetails
function OpeningDetails(props) {
  const opening = props.opening;

  // find the notes for this opening family
  const note = notes.find(item =>
    opening.name.includes(item.name)
  );


  return (
    <section>
      <h2>{opening.name}</h2>

      <p>ECO: {opening.eco}</p>

      {note && (
        <>
          <p>{note.description}</p>
          <p>{note.strategy}</p>
          <p><strong>Common mistake:</strong> {note.mistake}</p>
        </>
      )}

    </section>
  );
}

// make OpeningDetails available to other files
export default OpeningDetails;
