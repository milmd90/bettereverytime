import './home.css'
import Panel from "../../components/panel/Panel";

function Home() {
  return (
    <div id='about' className="container">
      <div className='item center column'>
        <h1>Welcome to Better Every Time!</h1>
        <h3>
          Explore ...
        </h3>
        <div className="home-panels"> 
          <Panel
            header="Music Theory"
            description="Learn music theory from the very beginning!"
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/music-theory"}
          />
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
            header="About"
            description="Hello fellow person!"
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/about"}
          />
          <Panel
            header="Blog"
            description="Blog coming soon!"
            panelImage="/images/music-theory/circle-of-fifths.png"
            handleClick={() => window.location.href = "/blog"}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
