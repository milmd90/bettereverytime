import './about.css';
import Footer from '../../components/footer/Footer';

function About() {
  return (
    <div id='about' className="container">
      <div className='item center column'>
        <div className='item center'>
          <img id='headshot' src="/images/profile.jpg" alt="MDM"/>
        </div>
        <p>
          Hey! This site was created and maintained by Matthew Miller.
        </p>
        <p>
          All business inqueries can be sent to me at productionbymiller@gmail.com
        </p>
      </div>
      <div className='item center'>
        <Footer />
      </div>
    </div>
  );
}

export default About;
