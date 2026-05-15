import './App.css';
import Header from './components/header/Header';
import Hero from './sections/hero/Hero';
import Sobre from './sections/sobre/Sobre';
import Kits from './sections/kits/Kits';
import Contato from './sections/contato/Contato';
import Footer from './components/footer/Footer';
import Copy from './components/copy/Copy';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Sobre />
      <Kits />
      <Contato />
      <Footer />
      <Copy />
    </>
  );
}

export default App;