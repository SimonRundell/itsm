import CMFloatAd from './CMFloatAd.jsx';
import Hero from './components/Hero.jsx';
import QuickNav from './components/QuickNav.jsx';
import BigIdea from './components/BigIdea.jsx';
import Relation from './components/Relation.jsx';
import ValueChain from './components/ValueChain.jsx';
import Dimensions from './components/Dimensions.jsx';
import Practices from './components/Practices.jsx';
import Compare from './components/Compare.jsx';
import Quiz from './components/Quiz.jsx';
import Glossary from './components/Glossary.jsx';
import Footer from './components/Footer.jsx';

/**
 * App
 *
 * ITSM vs ITIL revision page for BTEC Level 3 Unit 14: IT Service Delivery.
 * @returns {JSX.Element}
 */
function App() {
  return (
    <>
      <div className="topstrip">
        <strong>BTEC Level 3 • Unit 14: IT Service Delivery</strong>
        <span>ITSM × ITIL — TEACHER-LED / SELF-STUDY</span>
      </div>

      <div className="wrap">
        <Hero />
        <QuickNav />
        <BigIdea />
        <Relation />
        <ValueChain />
        <Dimensions />
        <Practices />
        <Compare />
        <Quiz />
        <Glossary />
        <Footer />
      </div>

      <CMFloatAd />
    </>
  );
}

export default App;
