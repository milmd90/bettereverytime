import Panel from "../../components/panel/Panel";

function Lessons() {
  return (
    <div id='lessons' className="page">
      <div className='center column'>
        <h2>Music Lessons</h2>
        <div className="panels">
          <Panel
            header="Music Theory"
            description="Learn music theory from the very beginning"
            panelImage="/images/diagrams/circle-of-fifths.png"
            handleClick={() => window.location.href = "/music-theory"}
          />
          <Panel
            header="Introduction to Guitar"
            description="Guitar anatomy and reading tabs"
            panelImage="/images/photos/strat.jpg"
            circle={true}
            handleClick={() => window.location.href = "/guitar-lessons"}
          />
          <Panel
            header="Scales & Arpeggios"
            description="Practice your scales and arpeggios"
            panelImage="/images/photos/strat.jpg"
            circle={true}
            handleClick={() => window.location.href = "/scales-and-arpeggios"}
          />
          <Panel
            header="CAGED System"
            description="Learn about the CAGED system"
            panelImage="/images/diagrams/circle-of-fifths.png"
            handleClick={() => window.location.href = "/caged-system"}
          />
        </div>
      </div>
    </div>
  );
}

export default Lessons;
