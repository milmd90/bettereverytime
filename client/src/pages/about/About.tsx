import './about.css';
import Footer from '../../components/footer/Footer';

function About() {
  return (
    <div id='about' className="container">
      <div className='item center column'>
        <div className='item center'>
          <img id='headshot' src="/images/profile.jpg" alt="MDM"/>
        </div>
        <h3>Hey!</h3>
        <p>
          This site was created by Matthew Miller, a musician/producer in Los Angeles.
        </p>
        <p>
          Please, feel free to contact me at productionbymiller@gmail.com
        </p>
      </div>
      <div className='item center'>
        <Footer />
      </div>
    </div>
  );
}

export default About;
