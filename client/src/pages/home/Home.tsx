import Panel from "../../components/panel/Panel";

function Home() {
  return (
    <div id='home' className="page">
      <div className='center column'>
        <h2>Welcome to Better Every Time!</h2>
        <h3>Guitar Tools and Lessons</h3>
        <div className="panels"> 
          <Panel
            header="Tabulator"
            description="Generate tabs from chord progressions"
            panelImage="/images/screenshots/tabulator.png"
            handleClick={() => window.location.href = "/tabulator"}
          />
          <Panel
            header="Guitar Scales"
            description="Visualize guitar scales and arpeggios"
            panelImage="/images/screenshots/scale.png"
            handleClick={() => window.location.href = "/scales"}
          />
          <Panel
            header="Music Lessons"
            description="Guitar and music theory lessons"
            panelImage="/images/photos/strat.jpg"
            circle={true}
            handleClick={() => window.location.href = "/lessons"}
          />
          <Panel
            header="About"
            description="Hello fellow person!"
            panelImage="/images/photos/profile.jpg"
            circle={true}
            handleClick={() => window.location.href = "/about"}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
