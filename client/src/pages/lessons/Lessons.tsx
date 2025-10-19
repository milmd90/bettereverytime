import Panel from "../../components/panel/Panel";

function Lessons() {
  return (
    <div id='lessons' className="page">
      <div className='center column'>
        <h2>Music Lessons</h2>
        <div className="panels">
          <Panel
            header="Guitar Lessons"
            description="Guitar lessons for all skill levels"
            panelImage="/images/photos/strat.jpg"
            circle={true}
            handleClick={() => window.location.href = "/guitar-lessons"}
          />    
          <Panel
            header="Music Theory"
            description="Learn music theory from the very beginning"
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/music-theory"}
          />
        </div>
      </div>
    </div>
  );
}

export default Lessons;
