import './home.css'
import Panel from "../../components/panel/Panel";

function Home() {
  return (
    <div id='about' className="container">
      <div className='item center column'>
        <h1>Welcome to Better Every Time!</h1>
        <div className='home-overview'>
          <h3>(THIS SITE IS IN DEVELOPMENT)</h3>
          <h4>(If you are interest in any of these tools, please let me know!)</h4>
          <h5>Accelerate your guitar practice using these tools and music theory!</h5>
          <h5>Dive into music theory, generate tabs, or practice scales</h5>
        </div>
        <div className="home-panels"> 
          <Panel
            header="Tabulator"
            description="Generate tabs from chord progressions"
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/tabulator"}
          />
          <Panel
            header="Scales"
            description="Explore guitar scale patterns"
            panelImage="/images/music-theory/circle-of-fifths.png"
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
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/about"}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
