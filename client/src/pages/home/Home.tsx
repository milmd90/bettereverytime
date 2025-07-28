import './home.css'
import Panel from "../../components/panel/Panel";

function Home() {
  return (
    <div id='about' className="container">
      <div className='item center column'>
        <h1>Welcome to Better Every Time!</h1>
        <div className='home-intro'>
        <h4>(THIS SITE IS IN DEVELOPMENT)</h4>
        <h5>(If you are interest in any of these tools, please let me know!)</h5>
        <p>Accelerate your guitar practice using these tools and music theory!</p>
        <p>Dive into music theory, generate tabs, and practice scales</p>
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
