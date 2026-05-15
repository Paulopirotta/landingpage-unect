import './Kits.css';

import kitIniciante from '../../assets/images/Kit-Iniciante.png';
import kitRelaxamento from '../../assets/images/Kit-Relaxamento.png';
import kitDecoracao from '../../assets/images/Kit-Decoracao.png';
import kitProdutividade from '../../assets/images/Kit-Produtividade.png';

function Kits() {
  return (
    <section className="kits">
      <span className="kits-label">Kits</span>

      <div className="kits-container">
        <div className="kit-card active">
          <img src={kitIniciante} alt="Kit Iniciante" />

          <div className="kit-info">
            <div>
              <h3>Kit Iniciante</h3>
              <p>Ideal para quem está começando no mundo das plantas.</p>
            </div>

            <strong>R$ 79.90</strong>
          </div>
        </div>

        <div className="kit-card">
          <img src={kitRelaxamento} alt="Kit Relaxamento" />

          <div className="kit-info">
            <div>
              <h3>Kit Relaxamento</h3>
              <p>Perfeito para criar um ambiente leve e tranquilo.</p>
            </div>

            <strong>R$ 99.90</strong>
          </div>
        </div>

        <div className="kit-card">
          <img src={kitDecoracao} alt="Kit Decoração" />

          <div className="kit-info">
            <div>
              <h3>Kit Decoração</h3>
              <p>Transforme seu espaço com plantas sofisticadas.</p>
            </div>

            <strong>R$ 149.90</strong>
          </div>
        </div>

        <div className="kit-card">
          <img src={kitProdutividade} alt="Kit Produtividade" />

          <div className="kit-info">
            <div>
              <h3>Kit Produtividade</h3>
              <p>Perfeito para quem quer mais foco, organização mental e um ambiente de trabalho mais agradável.</p>
            </div>

            <strong>R$ 89.90</strong>
          </div>
        </div>
      </div>

      <button className="kits-button">
        Montar meu espaço
      </button>
    </section>
  );
}

export default Kits;