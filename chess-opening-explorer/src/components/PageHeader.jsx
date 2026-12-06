// define PageHeader
function PageHeader(props) {
  // navigation pages
  const tabs = ['Home', 'Openings', 'Videos', 'About'];


  return (
    <header className="page-header">

      <h1>
        Chess Opening <span>Explorer</span>
      </h1>

      <p>Learn chess openings and practice variations.</p>

      <nav>
        {tabs.map(tab => (
          <button
            key={tab}
            className={props.tab === tab ? 'active' : ''}
            onClick={() => props.setTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

    </header>
  );
}

// make PageHeader available to other files
export default PageHeader;
