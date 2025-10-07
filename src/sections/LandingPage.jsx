import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Comparison from '../components/Comparison';
import Accessories from '../components/Accessories';
import Couple from '../components/Couple';
import ListIpad from '../components/ListIpad';

const LandingPage = () => {
  return (
    <div className="bg-white min-h-screen">
      <header>
        <Navbar animation="fade-left" />
      </header>
      <main>
        <Hero
          animation="fade-up"
          animationDelay="300"
          animationCard1="fade-up"
          animationDelayCard1="350"
          animationCard2="fade-up"
          animationDelayCard2="400"
          animationCard3="fade-up"
          animationDelayCard3="450"
          animationCard4="fade-up"
          animationDelayCard4="500"
          animationCard5="fade-up"
          animationDelayCard5="550"
          animationCard6="fade-up"
          animationDelayCard6="600"
          animationCard7="fade-up"
          animationDelayCard7="650"
        />
        <Comparison
          animation="fade-up"
          animationDelay="300"
          animationCard1="fade-up"
          animationDelayCard1="350"
          animationCard2="fade-up"
          animationDelayCard2="400"
          animationCard3="fade-up"
          animationDelayCard3="450"
          animationCard4="fade-up"
          animationDelayCard4="500"
        />
        <Accessories animation="fade-up" animationDelay="300" animationCard1="fade-up" animationDelayCard1="400" animationCard2="fade-up" animationDelayCard2="500" />

        <Couple animation="fade-up" animationDelay="300" animationCard1="fade-up" animationDelayCard1="400" />
        <ListIpad animation="fade-up" animationDelay="300" animationCard1="fade-up" animationDelayCard1="400" animationCard2="fade-up" animationDelayCard2="500" />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default LandingPage;
