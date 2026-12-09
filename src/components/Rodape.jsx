import { Link } from 'react-router-dom';

export default function Footer({ onRestaurar }) {
  function handleRestaurar() {
    if (window.confirm('Deseja restaurar os dados de exemplo? Isso vai apagar os cadastros novos, favoritos e solicitações.')) {
      onRestaurar();
    }
  }

  return (
    <footer className="footer">
      <div className="container footer-banner">
        <h2>Pronto para transformar uma vida?</h2>
        <p>Adotar é um ato de amor e responsabilidade. Cada cão e gato merece um lar acolhedor.</p>
        <span className="slogan">"Adote. Cuide. Faça a diferença."</span>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 PetLife — Plataforma de Adoção Responsável.</p>
        <div className="footer-links">
          <Link to="/animais">Animais</Link>
          <Link to="/sobre">Como funciona</Link>
          <Link to="/cadastrar">Cadastrar animal</Link>
          <button type="button" onClick={handleRestaurar}>Restaurar dados de exemplo</button>
        </div>
      </div>
    </footer>
  );
}
