import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';

export default function Header({ totalFavoritos, totalSolicitacoes }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const [busca, setBusca] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    setMenuAberto(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/animais') {
      setBusca(params.get('busca') || '');
    }
  }, [pathname, params]);

  function handleBusca(e) {
    e.preventDefault();
    if (busca.trim()) {
      navigate(`/animais?busca=${encodeURIComponent(busca)}`);
    } else {
      navigate('/animais');
    }
  }

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <svg width="42" height="38" viewBox="0 0 64 58" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M32 55C32 55 4 37.5 4 18.5C4 9.5 11 3 19.5 3C24.8 3 29.5 5.8 32 10C34.5 5.8 39.2 3 44.5 3C53 3 60 9.5 60 18.5C60 37.5 32 55 32 55Z"
              fill="#69B7E8"
              stroke="#123C67"
              strokeWidth="3.5"
            />
            <path d="M16 32C16 26 20 22 24 22L27 17L30 22C32 23 33 26 33 30V38H16V32Z" fill="#FFFFFF" />
            <path d="M33 31C33 26 36 23 39 23L40 18L43 22L46 18L47 23C50 24 51 27 51 31V39H33V31Z" fill="#123C67" />
          </svg>
          <span className="logo-text">
            Pet<span>Life</span>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <i className={menuAberto ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
        </button>

        <form className="search-box" onSubmit={handleBusca}>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="search"
            placeholder="Buscar por nome..."
            value={busca}
            onChange={(e) => {
              setBusca(e.target.value);
              if (pathname === '/animais') {
                navigate(e.target.value ? `/animais?busca=${encodeURIComponent(e.target.value)}` : '/animais', { replace: true });
              }
            }}
          />
        </form>

        <nav className={`nav-menu ${menuAberto ? 'open' : ''}`}>
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Início
          </NavLink>
          <NavLink to="/animais" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Animais
          </NavLink>
          <NavLink to="/sobre" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Sobre
          </NavLink>
          <NavLink to="/favoritos" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Favoritos <i className="fa-regular fa-heart"></i>
            {totalFavoritos > 0 && <span className="badge">{totalFavoritos}</span>}
          </NavLink>
          <NavLink to="/solicitacoes" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Solicitações
            {totalSolicitacoes > 0 && <span className="badge">{totalSolicitacoes}</span>}
          </NavLink>
          <NavLink to="/cadastrar" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Cadastrar
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
