import './Header.css';
import logo from '../../assets/images/Logo-Header.png';

function Header() {
  return (
    <header className="header">
      <img
        src={logo}
        alt="Casa Botânica"
        className="logo"
      />

      <nav className="menu">
        <a href="/">Início</a>
        <a href="/">Sobre</a>
        <a href="/">Kits</a>
        <a href="/">Contato</a>
      </nav>

      <button className="catalog-button">
        Explorar Catálogo
      </button>

    </header>
  );
}

export default Header;