import './Sobre.css';
import sobreGaleria from '../../assets/images/Sobre-Galeria.png';

function Sobre() {
  return (
    <section className="sobre">
      <div className="sobre-content">
        <span className="sobre-label">Sobre nós</span>

        <h2>
          Criamos experiências naturais para
          <br />
          sua casa
        </h2>

        <p>
          Na Casa Botânica, acreditamos que o contato com a natureza transforma
          não só os ambientes, mas também a forma como vivemos e nos sentimos
          no dia a dia.
        </p>

        <p>
          Por isso, selecionamos cuidadosamente plantas e criamos soluções
          práticas para que qualquer pessoa, mesmo sem experiência, consiga
          cultivar um espaço mais leve, saudável e cheio de vida.
        </p>

        <div className="sobre-cards">
          <div className="sobre-card">
            <div className="sobre-icon">🌿</div>
            <p>Curadoria de plantas para iniciantes</p>
          </div>

          <div className="sobre-card">
            <div className="sobre-icon">📖</div>
            <p>Guia completo de manutenção</p>
          </div>

          <div className="sobre-card">
            <div className="sobre-icon">📦</div>
            <p>Kits prontos e fáceis de cuidar</p>
          </div>
        </div>
      </div>

      <img
        src={sobreGaleria}
        alt="Composição de plantas em ambiente interno"
        className="sobre-image"
      />
    </section>
  );
}

export default Sobre;