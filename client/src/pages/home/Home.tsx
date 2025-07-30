import './home.css';
import { useState } from 'react';
import Panel from "../../components/panel/Panel";
import Banner from '../../components/banner/Banner';
import { BANNER_CLOSED_FLAG, hasLocalFlag, setLocalFlag } from '../../utils/localHostHelper';

function Home() {
  const [showBanner, setShowBanner] = useState(!hasLocalFlag(BANNER_CLOSED_FLAG));

  function handleBannerClose() {
    setLocalFlag(BANNER_CLOSED_FLAG);
    setShowBanner(false);
  }

  return (
    <div id='home' className="page">
      <div className='center column'>
        {showBanner && <Banner
          handleClick={handleBannerClose}
        />}
        <h1>Welcome to Better Every Time!</h1>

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
            description="Learn music theory from the very beginning"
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
