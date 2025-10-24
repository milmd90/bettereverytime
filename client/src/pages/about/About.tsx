import './about.css';
import Footer from '../../components/footer/Footer';

function About() {
  return (
    <div id='about' className="page">
      <div className='item center column'>
        <div className='item center'>
          <img id='headshot' src="/images/photos/profile.jpg" alt="MDM"/>
        </div>
        <h2>Hey!</h2>
        <p>
          This site was created by Matthew Miller, a musician/producer in Los Angeles.
        </p>
        <p>
          As a guitarist, I made these tools for myself to help practice.
          I hope you find them useful as well.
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
