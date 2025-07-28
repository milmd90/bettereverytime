import './home.css'
import Panel from "../../components/panel/Panel";

function Home() {
  return (
    <div id='home' className="container">
      <div className='item center column'>
        <h1>Welcome to Better Every Time!</h1>
        <div className='home-disclaimer home-section'>
          <h3>(THIS SITE IS IN DEVELOPMENT)</h3>
          <h3>(If you are interest in any of these tools, please let me know!)</h3>
        </div>
        <div className='home-overview home-section'>
          <h2>Accelerate your guitar practice using these tools and music theory!</h2>
          <h3>Dive into music theory, generate tabs, or practice scales</h3>
        </div>
        <div className="home-panels home-section"> 
          <Panel
            header="Tabulator"
            description="Generate tabs from chord progressions"
            panelImage="/images/screenshots/tabulator.png"
            handleClick={() => window.location.href = "/tabulator"}
          />
          <Panel
            header="Scales"
            description="Explore guitar scale patterns"
            panelImage="/images/screenshots/scale.png"
            handleClick={() => window.location.href = "/scales"}
          />     
          <Panel
            header="Music Theory"
            description="Learn music theory from the very beginning!"
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/music-theory"}
          />     
          <Panel
            header="About"
            description="Hello fellow person!"
            panelImage="/images/profile.jpg"
            handleClick={() => window.location.href = "/about"}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
