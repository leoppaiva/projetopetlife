import { useEffect } from 'react';

import { Link } from 'react-router-dom';

import PetCard from '../components/CartaoAnimal.jsx';

import '../styles/Favoritos.css';

export default function Favorites({ pets, favoritos, onFavoritar }) {
  useEffect(() => {
    document.title = 'Favoritos • PetLife';}, []);

  const salvos = pets.filter((p) => favoritos.includes(p.id));

  return (
    <div className="container page-header-bloco favoritos-pagina">
      <div className="page-header">
        <div>
          <h1><i className="fa-solid fa-heart"></i> Favoritos</h1>
          <p className="section-subtitle">Os animais que você salvou para decidir com calma.</p>
        </div>
      </div>

      {salvos.length > 0 ? (
        <div className="pets-grid">
          {salvos.map((pet) => (
            <PetCard key={pet.id} pet={pet} isFavorito={true} onFavoritar={onFavoritar} />
          ))}
        </div>
      ) : (
        <div className="estado-vazio">
          <i className="fa-regular fa-heart"></i>
          <h3>Você ainda não salvou nenhum animal</h3>
          <p>Clique no coração de um card para guardar o pet aqui.</p>
          <div className="estado-vazio-acoes">
            <Link to="/animais" className="btn-primary">Explorar animais</Link>
          </div>
        </div>
      )}
    </div>
  );
}
