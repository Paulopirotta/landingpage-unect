import './Hero.css';

import arvoreHero from '../../assets/images/Arvore-Hero.png';
import heroBackground from '../../assets/images/Hero-Background.png';

function Hero() {
  return (
    <section className="hero">

      <img
        src={heroBackground}
        alt=""
        className="hero-background"
      />

      <div className="hero-content">
        <span className="hero-tag">
          Cultivo natural • Bem-estar • Sustentabilidade
        </span>

        <h1>
          Transforme seu espaço
          <br />
          com o <strong>poder das plantas</strong>
        </h1>

        <p>
          Selecionamos plantas ideais para sua rotina e seu ambiente,
          com orientação completa para você cuidar sem complicação
        </p>

        <div className="hero-buttons">
          <button className="primary-button">
            Explorar Plantas
          </button>

          <button className="secondary-button">
            Montar Meu Kit
          </button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src={arvoreHero}
          alt="Planta decorativa em vaso"
        />
      </div>

    </section>
  );
}

export default Hero;