import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PERSONALIDADES, formatarIdade } from '../data/animais.js';

export default function PetCard({ pet, isFavorito, onFavoritar }) {
  const [erroFoto, setErroFoto] = useState(false);

  return (
    <div className="pet-card">
      <button
        type="button"
        className={`btn-fav ${isFavorito ? 'ativo' : ''}`}
        onClick={() => onFavoritar(pet.id)}
        title={isFavorito ? 'Remover dos favoritos' : 'Favoritar'}
      >
        <i className={isFavorito ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
      </button>

      <Link to={`/animais/${pet.id}`} className="pet-card-main">
        <div className="pet-photo-ring">
          {!pet.foto || erroFoto ? (
            <div className="img-fallback">
              <i className="fa-solid fa-paw"></i>
            </div>
          ) : (
            <img src={pet.foto} alt={pet.nome} onError={() => setErroFoto(true)} />
          )}
        </div>

        <div className="pet-basic-info">
          <h3>
            {pet.nome}{' '}
            <span className={`gender ${pet.genero === 'F' ? 'female' : 'male'}`}>
              {pet.genero === 'F' ? '♀' : '♂'}
            </span>
          </h3>
          <p className="pet-location">
            <i className="fa-solid fa-location-dot"></i> {pet.cidade} - {pet.uf}
          </p>
          <span className="pet-age">
            {pet.especie} • {formatarIdade(pet.idadeMeses)}
          </span>
        </div>
      </Link>

      <div className="pet-card-hover-panel">
        <div className="hover-panel-content">
          <span className="panel-title">Personalidade</span>
          <div className="personality-tags">
            {pet.personalidades.map((id) => {
              const info = PERSONALIDADES.find((item) => item.id === id);
              const texto = info ? (pet.genero === 'F' ? info.feminino : info.masculino) : id;
              return (
                <span key={id} className="tag">
                  <i className={info ? info.icone : 'fa-solid fa-paw'}></i> {texto}
                </span>
              );
            })}
          </div>
          <Link to={`/animais/${pet.id}`} className="btn-profile">
            Ver perfil <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
