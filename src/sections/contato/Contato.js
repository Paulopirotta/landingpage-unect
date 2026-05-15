import './Contato.css';

import contatoBackground from '../../assets/images/Contato-Background.png';
import mapa from '../../assets/images/Mapa.png';

function Contato() {
  return (
    <section className="contato">
      <img
        src={contatoBackground}
        alt=""
        className="contato-background"
      />

      <span className="contato-label">Entre em Contato</span>

      <div className="contato-container">
        <div className="contato-left">
          <h2>
            Fale com a gente e transforme seu
            <br />
            espaço
          </h2>

          <p>
            Tem dúvidas ou quer ajuda para escolher suas plantas?
            Envie uma mensagem e nossa equipe responde rapidamente.
          </p>

          <form className="contato-form">
            <label>Nome Completo</label>
            <input type="text" placeholder="Seu nome completo" />

            <label>Email</label>
            <input type="email" placeholder="seuemail@email.com" />

            <label>Comentário</label>
            <textarea placeholder="Escreva sua mensagem ou dúvida..." />

            <button type="button">
              Enviar Mensagem
            </button>
          </form>
        </div>

        <div className="contato-right">
          <img
            src={mapa}
            alt="Mapa da localização"
            className="mapa"
          />

          <div className="address-card">
            <div className="address-icon">📍</div>

            <div>
              <h3>Rua das Palmeiras, 123</h3>
              <p>Centro - Blumenau, SC - CEP: 89015-901</p>
            </div>
          </div>

          <div className="contact-list">
            <p>🟢 (47) 99999-9999</p>
            <p>🟢 @casa_botanica</p>
            <p>🟢 Casa Botânica</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contato;