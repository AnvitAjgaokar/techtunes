import './styles/globals.css';
import './styles/animations.css';

import Nav        from './components/Nav';
import Hero       from './components/Hero';
import About      from './components/About';
import Goal       from './components/Goal';
import Albums     from './components/Albums';
import HowItWorks from './components/HowItWorks';
import Feedback   from './components/Feedback';
import Footer     from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <main className="page">
        <Hero />
        <About />
        <Goal />
        <Albums />
        <HowItWorks />
        <Feedback />
        <Footer />
      </main>
    </>
  );
}
