import './Footer.css';
import logoFooter from '../../assets/images/Logo-Footer.png';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src={logoFooter} alt="Casa Botânica" />
      </div>

      <div className="footer-column">
        <h3>Navegação</h3>
        <a href="/">Início</a>
        <a href="/">Sobre</a>
        <a href="/">Kits</a>
        <a href="/">Contato</a>
      </div>

      <div className="footer-column">
        <h3>Suporte</h3>
        <a href="mailto:casabotanica@gmail.com">casabotanica@gmail.com</a>
        <a href="tel:+5547999999999">(47) 99999-9999</a>
        <a href="/">Ajuda & Suporte</a>
        <a href="/">Termos de Compromisso</a>
      </div>

      <div className="footer-social">
        <h3>Redes Sociais</h3>

        <div className="social-icons">
          <a href="/">☘</a>
          <a href="/">◎</a>
          <a href="/">f</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;