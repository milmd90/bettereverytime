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

        <h2>Welcome to Better Every Time!</h2>
        <h4>Accelerate your guitar practice using these tools and music theory!</h4>
        <div className="home-panels home-section"> 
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
