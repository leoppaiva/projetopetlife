import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from '../components/Cabecalho.jsx';
import Footer from '../components/Rodape.jsx';
import Home from './Inicio.jsx';
import Pets from './Animais.jsx';
import PetProfile from './PerfilAnimal.jsx';
import PetFormPage from './FormularioAnimal.jsx';
import About from './Sobre.jsx';
import Favorites from './Favoritos.jsx';
import Requests from './Solicitacoes.jsx';
import { initialPets } from '../data/animais.js';

export default function App() {
  const { pathname } = useLocation();

  // Carrega dados salvos no navegador ou usa os iniciais
  const [pets, setPets] = useState(() => {
    const salvos = localStorage.getItem('petlife:pets');
    return salvos ? JSON.parse(salvos) : initialPets;
  });

  const [favoritos, setFavoritos] = useState(() => {
    const salvos = localStorage.getItem('petlife:favoritos');
    return salvos ? JSON.parse(salvos) : [];
  });

  const [solicitacoes, setSolicitacoes] = useState(() => {
    const salvos = localStorage.getItem('petlife:solicitacoes');
    return salvos ? JSON.parse(salvos) : [];
  });

  const [aviso, setAviso] = useState(null);

  // Salva sempre que houver alteração
  useEffect(() => {
    localStorage.setItem('petlife:pets', JSON.stringify(pets));
  }, [pets]);

  useEffect(() => {
    localStorage.setItem('petlife:favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  useEffect(() => {
    localStorage.setItem('petlife:solicitacoes', JSON.stringify(solicitacoes));
  }, [solicitacoes]);

  // Sobe a página ao mudar de rota
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  function mostrarAviso(mensagem, tipo = 'sucesso') {
    setAviso({ mensagem, tipo });
    setTimeout(() => {
      setAviso(null);
    }, 3500);
  }

  function adicionarPet(dados) {
    const novoPet = {
      ...dados,
      id: Date.now().toString(),
      criadoEm: new Date().toISOString(),
    };
    setPets([novoPet, ...pets]);
    return novoPet;
  }

  function atualizarPet(id, dados) {
    setPets(pets.map((p) => (p.id === id ? { ...p, ...dados } : p)));
  }

  function removerPet(id) {
    setPets(pets.filter((p) => p.id !== id));
    setFavoritos(favoritos.filter((favId) => favId !== id));
    setSolicitacoes(solicitacoes.filter((s) => s.petId !== id));
  }

  function alternarFavorito(id) {
    const pet = pets.find((p) => p.id === id);
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((favId) => favId !== id));
      if (pet) mostrarAviso(`${pet.nome} removido dos favoritos.`);
    } else {
      setFavoritos([...favoritos, id]);
      if (pet) mostrarAviso(`${pet.nome} adicionado aos favoritos!`);
    }
  }

  function adicionarSolicitacao(dados) {
    const nova = {
      ...dados,
      id: Date.now().toString(),
      status: 'Em análise',
      criadaEm: new Date().toISOString(),
    };
    setSolicitacoes([nova, ...solicitacoes]);
  }

  function cancelarSolicitacao(id) {
    setSolicitacoes(solicitacoes.filter((s) => s.id !== id));
  }

  function restaurarDados() {
    setPets(initialPets);
    setFavoritos([]);
    setSolicitacoes([]);
    mostrarAviso('Dados de exemplo restaurados!');
  }

  return (
    <div>
      <Header totalFavoritos={favoritos.length} totalSolicitacoes={solicitacoes.length} />

      <main id="conteudo">
        <Routes>
          <Route
            path="/"
            element={<Home pets={pets} favoritos={favoritos} onFavoritar={alternarFavorito} />}
          />
          <Route
            path="/animais"
            element={<Pets pets={pets} favoritos={favoritos} onFavoritar={alternarFavorito} />}
          />
          <Route
            path="/animais/:id"
            element={
              <PetProfile
                pets={pets}
                favoritos={favoritos}
                solicitacoes={solicitacoes}
                onFavoritar={alternarFavorito}
                onRemover={removerPet}
                onSolicitar={adicionarSolicitacao}
                mostrarAviso={mostrarAviso}
              />
            }
          />
          <Route
            path="/animais/:id/editar"
            element={
              <PetFormPage
                pets={pets}
                onAdicionar={adicionarPet}
                onAtualizar={atualizarPet}
                mostrarAviso={mostrarAviso}
              />
            }
          />
          <Route
            path="/cadastrar"
            element={
              <PetFormPage
                pets={pets}
                onAdicionar={adicionarPet}
                onAtualizar={atualizarPet}
                mostrarAviso={mostrarAviso}
              />
            }
          />
          <Route
            path="/favoritos"
            element={<Favorites pets={pets} favoritos={favoritos} onFavoritar={alternarFavorito} />}
          />
          <Route
            path="/solicitacoes"
            element={
              <Requests
                pets={pets}
                solicitacoes={solicitacoes}
                onCancelar={cancelarSolicitacao}
                mostrarAviso={mostrarAviso}
              />
            }
          />
          <Route path="/sobre" element={<About />} />
          <Route
            path="*"
            element={
              <div className="container page-header">
                <div className="estado-vazio">
                  <i className="fa-solid fa-paw"></i>
                  <h3>Página não encontrada</h3>
                  <p>O endereço que você acessou não existe.</p>
                </div>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer onRestaurar={restaurarDados} />

      {/* Mensagem rápida no canto da tela */}
      {aviso && (
        <div className="toast-area">
          <div className={`toast ${aviso.tipo}`}>
            <i className={aviso.tipo === 'erro' ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-check'}></i>
            <span>{aviso.mensagem}</span>
            <button type="button" onClick={() => setAviso(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
