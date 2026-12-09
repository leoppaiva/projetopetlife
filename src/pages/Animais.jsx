import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PersonalityFilters from '../components/FiltrosPersonalidade.jsx';
import PetCard from '../components/CartaoAnimal.jsx';
import { FAIXAS, faixaEtaria, normalizar } from '../data/animais.js';
import '../styles/Animais.css';

export default function Pets({ pets, favoritos, onFavoritar }) {
  const [params, setParams] = useSearchParams();
  const busca = params.get('busca') || '';

  const [especie, setEspecie] = useState('todas');
  const [faixa, setFaixa] = useState('todas');
  const [ordem, setOrdem] = useState('recentes');
  const [selecionadas, setSelecionadas] = useState([]);

  useEffect(() => {
    document.title = 'Animais • PetLife';
  }, []);

  function alternarPersonalidade(id) {
    if (selecionadas.includes(id)) {
      setSelecionadas(selecionadas.filter((item) => item !== id));
    } else {
      setSelecionadas([...selecionadas, id]);
    }
  }

  function limparFiltros() {
    setEspecie('todas');
    setFaixa('todas');
    setOrdem('recentes');
    setSelecionadas([]);
    setParams({});
  }

  const termo = normalizar(busca);

  const filtrados = pets.filter((p) => {
    const bateBusca =
      !termo ||
      normalizar(p.nome).includes(termo) ||
      normalizar(p.cidade).includes(termo) ||
      normalizar(p.especie).includes(termo);
    const bateEspecie = especie === 'todas' || p.especie === especie;
    const bateFaixa = faixa === 'todas' || faixaEtaria(p.idadeMeses) === faixa;
    const batePersonalidade =
      selecionadas.length === 0 || p.personalidades.some((tag) => selecionadas.includes(tag));

    return bateBusca && bateEspecie && bateFaixa && batePersonalidade;
  });

  const listaOrdenada = [...filtrados].sort((a, b) => {
    if (ordem === 'nome') return a.nome.localeCompare(b.nome);
    if (ordem === 'idade') return a.idadeMeses - b.idadeMeses;
    return 0;
  });

  const temFiltro = busca || especie !== 'todas' || faixa !== 'todas' || selecionadas.length > 0;

  return (
    <div>
      <div className="container page-header">
        <div>
          <h1><i className="fa-solid fa-paw"></i> Animais para adoção</h1>
          <p className="section-subtitle">Encontre o pet que combina com a sua rotina.</p>
        </div>
        <Link to="/cadastrar" className="btn-primary">
          <i className="fa-solid fa-plus"></i> Cadastrar animal
        </Link>
      </div>

      <PersonalityFilters selecionadas={selecionadas} onAlternar={alternarPersonalidade} />

      <section className="featured-pets lista-pets">
        <div className="container">
          <div className="toolbar">
            <label className="toolbar-item">
              <span>Espécie</span>
              <select className="control compacto" value={especie} onChange={(e) => setEspecie(e.target.value)}>
                <option value="todas">Todas</option>
                <option value="Cachorro">Cachorros</option>
                <option value="Gato">Gatos</option>
              </select>
            </label>

            <label className="toolbar-item">
              <span>Idade</span>
              <select className="control compacto" value={faixa} onChange={(e) => setFaixa(e.target.value)}>
                <option value="todas">Todas</option>
                {FAIXAS.map((f) => (
                  <option key={f.id} value={f.id}>{f.label}</option>
                ))}
              </select>
            </label>

            <label className="toolbar-item">
              <span>Ordenar por</span>
              <select className="control compacto" value={ordem} onChange={(e) => setOrdem(e.target.value)}>
                <option value="recentes">Mais recentes</option>
                <option value="nome">Nome (A–Z)</option>
                <option value="idade">Mais novos primeiro</option>
              </select>
            </label>

            {temFiltro && (
              <button type="button" className="btn-ghost btn-pequeno" onClick={limparFiltros}>
                <i className="fa-solid fa-rotate-left"></i> Limpar filtros
              </button>
            )}
          </div>

          <p className="resultado-info">
            {listaOrdenada.length === 1 ? '1 animal encontrado' : `${listaOrdenada.length} animais encontrados`}
            {busca && ` para "${busca}"`}
          </p>

          {listaOrdenada.length > 0 ? (
            <div className="pets-grid">
              {listaOrdenada.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  isFavorito={favoritos.includes(pet.id)}
                  onFavoritar={onFavoritar}
                />
              ))}
            </div>
          ) : (
            <div className="estado-vazio">
              <i className="fa-solid fa-magnifying-glass"></i>
              <h3>Nenhum animal encontrado</h3>
              <p>Mude os filtros ou cadastre um novo animal para a plataforma.</p>
              <div className="estado-vazio-acoes">
                <button type="button" className="btn-ghost" onClick={limparFiltros}>
                  Limpar filtros
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
