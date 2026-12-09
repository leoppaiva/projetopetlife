import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PERSONALIDADES, formatarIdade } from '../data/animais.js';
import '../styles/PerfilAnimal.css';

export default function PetProfile({
  pets,
  favoritos,
  solicitacoes,
  onFavoritar,
  onRemover,
  onSolicitar,
  mostrarAviso,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [aba, setAba] = useState('historia');
  const [modalAdocao, setModalAdocao] = useState(false);
  const [modalExcluir, setModalExcluir] = useState(false);

  // Estados do formulário de adoção
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [moradia, setMoradia] = useState('');
  const [teveAnimais, setTeveAnimais] = useState('');
  const [motivo, setMotivo] = useState('');
  const [aceite, setAceite] = useState(false);
  const [erros, setErros] = useState({});

  const pet = pets.find((p) => p.id === id);

  useEffect(() => {
    document.title = pet ? `${pet.nome} • PetLife` : 'Animal não encontrado • PetLife';
    setAba('historia');
    setModalAdocao(false);
    setModalExcluir(false);
  }, [id, pet]);

  if (!pet) {
    return (
      <div className="container profile-container">
        <div className="estado-vazio">
          <i className="fa-solid fa-paw"></i>
          <h3>Animal não encontrado</h3>
          <p>Este perfil não existe ou foi removido.</p>
          <div className="estado-vazio-acoes">
            <Link to="/animais" className="btn-primary">Ver todos os animais</Link>
          </div>
        </div>
      </div>
    );
  }

  const indice = pets.findIndex((p) => p.id === id);
  const anterior = pets[indice - 1];
  const proximo = pets[indice + 1];
  const isFavorito = favoritos.includes(pet.id);
  const totalPedidos = solicitacoes.filter((s) => s.petId === pet.id).length;

  function enviarAdocao(e) {
    e.preventDefault();
    const novosErros = {};

    if (nome.trim().split(' ').length < 2) novosErros.nome = 'Informe nome e sobrenome.';
    if (!email.includes('@') || !email.includes('.')) novosErros.email = 'Digite um e-mail válido.';
    if (telefone.replace(/\D/g, '').length < 10) novosErros.telefone = 'Informe DDD e número (mínimo 10 dígitos).';
    if (!moradia) novosErros.moradia = 'Escolha o tipo de moradia.';
    if (!teveAnimais) novosErros.teveAnimais = 'Responda se já teve animais.';
    if (motivo.trim().length < 20) novosErros.motivo = 'Escreva pelo menos 20 caracteres sobre o motivo.';
    if (!aceite) novosErros.aceite = 'Você precisa aceitar o termo de compromisso.';

    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      onSolicitar({
        petId: pet.id,
        nome: nome.trim(),
        email: email.trim(),
        telefone,
        moradia,
        teveAnimais,
        motivo: motivo.trim(),
      });
      setModalAdocao(false);
      setNome('');
      setEmail('');
      setTelefone('');
      setMoradia('');
      setTeveAnimais('');
      setMotivo('');
      setAceite(false);
      mostrarAviso(`Solicitação para adotar ${pet.nome} enviada!`);
    }
  }

  function confirmarExclusao() {
    onRemover(pet.id);
    mostrarAviso(`${pet.nome} foi removido.`);
    navigate('/animais');
  }

  function compartilhar() {
    navigator.clipboard?.writeText(window.location.href);
    mostrarAviso('Link do perfil copiado!');
  }

  return (
    <div className="profile-page-body">
      <div className="container profile-container">
        <div className="profile-topbar">
          <Link to="/animais" className="back-link">
            <i className="fa-solid fa-arrow-left"></i> Voltar aos animais
          </Link>
          <div className="profile-switcher">
            {anterior && <Link to={`/animais/${anterior.id}`} className="switch-pill">← {anterior.nome}</Link>}
            {proximo && <Link to={`/animais/${proximo.id}`} className="switch-pill">{proximo.nome} →</Link>}
          </div>
        </div>

        <div className="social-profile-header">
          <div className="social-avatar-ring">
            {pet.foto ? (
              <img src={pet.foto} alt={pet.nome} />
            ) : (
              <div className="img-fallback"><i className="fa-solid fa-paw"></i></div>
            )}
          </div>

          <div className="social-info">
            <div className="social-username-row">
              <h1>{pet.nome}</h1>
              <span className={`gender ${pet.genero === 'F' ? 'female' : 'male'}`}>
                {pet.genero === 'F' ? '♀' : '♂'}
              </span>
            </div>

            <div className="social-numbers">
              <div className="stat-item">
                <strong>{formatarIdade(pet.idadeMeses)}</strong>
                <span>Idade</span>
              </div>
              <div className="stat-item">
                <strong>{pet.porte}</strong>
                <span>Porte</span>
              </div>
              <div className="stat-item">
                <strong>{totalPedidos}</strong>
                <span>Seus pedidos</span>
              </div>
            </div>
          </div>
        </div>

        <div className="social-bio">
          <h2>{pet.especie} • {pet.cidade} - {pet.uf}</h2>
          <p>{pet.historia.split('. ')[0]}.</p>
          <div className="bio-tags">
            <div className="personality-tags">
              {pet.personalidades.map((tagId) => {
                const info = PERSONALIDADES.find((item) => item.id === tagId);
                const texto = info ? (pet.genero === 'F' ? info.feminino : info.masculino) : tagId;
                return (
                  <span key={tagId} className="tag">
                    <i className={info ? info.icone : 'fa-solid fa-paw'}></i> {texto}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="social-action-buttons">
          <button type="button" className="btn-adopt-main" onClick={() => setModalAdocao(true)}>
            <i className="fa-solid fa-hand-holding-heart"></i> Quero adotar {pet.nome}
          </button>

          <button
            type="button"
            className={`btn-share-secondary ${isFavorito ? 'ativo' : ''}`}
            onClick={() => onFavoritar(pet.id)}
          >
            <i className={isFavorito ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i> {isFavorito ? 'Favorito' : 'Favoritar'}
          </button>

          <button type="button" className="btn-share-secondary" onClick={compartilhar}>
            <i className="fa-solid fa-share-nodes"></i> Compartilhar
          </button>
        </div>

        <div className="social-highlights">
          <div className={`highlight-item ${pet.vacinado ? '' : 'inativo'}`}>
            <div className="highlight-circle"><i className="fa-solid fa-syringe"></i></div>
            {pet.vacinado ? 'Vacinado' : 'Sem vacina'}
          </div>
          <div className={`highlight-item ${pet.castrado ? '' : 'inativo'}`}>
            <div className="highlight-circle"><i className="fa-solid fa-scissors"></i></div>
            {pet.castrado ? 'Castrado' : 'Não castrado'}
          </div>
          <div className={`highlight-item ${pet.vermifugado ? '' : 'inativo'}`}>
            <div className="highlight-circle"><i className="fa-solid fa-pills"></i></div>
            {pet.vermifugado ? 'Vermifugado' : 'Sem vermífugo'}
          </div>
        </div>

        <div className="social-tabs">
          <button
            type="button"
            className={`social-tab ${aba === 'historia' ? 'ativa' : ''}`}
            onClick={() => setAba('historia')}
          >
            História
          </button>
          <button
            type="button"
            className={`social-tab ${aba === 'adotar' ? 'ativa' : ''}`}
            onClick={() => setAba('adotar')}
          >
            Como adotar
          </button>
        </div>

        <div className="tab-conteudo">
          {aba === 'historia' ? (
            <p>{pet.historia}</p>
          ) : (
            <ul className="checklist">
              <li><i className="fa-solid fa-circle-check"></i> Clique em “Quero adotar” e preencha o formulário com seus dados.</li>
              <li><i className="fa-solid fa-circle-check"></i> Conte como é a sua moradia e a sua rotina com animais.</li>
              <li><i className="fa-solid fa-circle-check"></i> Acompanhe o andamento do pedido na página Solicitações.</li>
              <li><i className="fa-solid fa-circle-check"></i> Adotar é um compromisso para a vida toda do animal.</li>
            </ul>
          )}
        </div>

        <div className="profile-manage">
          <Link to={`/animais/${pet.id}/editar`} className="link-acao">
            <i className="fa-solid fa-pen"></i> Editar perfil
          </Link>
          <button type="button" className="link-acao perigo" onClick={() => setModalExcluir(true)}>
            <i className="fa-solid fa-trash"></i> Excluir animal
          </button>
        </div>
      </div>

      {/* Modal de Adoção */}
      {modalAdocao && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Adotar {pet.nome}</h2>
              <button type="button" className="modal-close" onClick={() => setModalAdocao(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={enviarAdocao}>
              <p className="modal-texto">
                Preencha seus dados para demonstrar interesse em adotar <strong>{pet.nome}</strong>.
              </p>

              <div className={`campo ${erros.nome ? 'invalido' : ''}`}>
                <label>Nome completo</label>
                <input className="control" type="text" value={nome} onChange={(e) => setNome(e.target.value)} />
                {erros.nome && <p className="campo-erro">{erros.nome}</p>}
              </div>

              <div className="campos-linha">
                <div className={`campo ${erros.email ? 'invalido' : ''}`}>
                  <label>E-mail</label>
                  <input className="control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  {erros.email && <p className="campo-erro">{erros.email}</p>}
                </div>

                <div className={`campo ${erros.telefone ? 'invalido' : ''}`}>
                  <label>Telefone</label>
                  <input
                    className="control"
                    type="text"
                    placeholder="(11) 91234-5678"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                  />
                  {erros.telefone && <p className="campo-erro">{erros.telefone}</p>}
                </div>
              </div>

              <div className={`campo ${erros.moradia ? 'invalido' : ''}`}>
                <label>Onde você mora?</label>
                <select className="control" value={moradia} onChange={(e) => setMoradia(e.target.value)}>
                  <option value="">Selecione...</option>
                  <option value="Casa com quintal">Casa com quintal</option>
                  <option value="Casa sem quintal">Casa sem quintal</option>
                  <option value="Apartamento">Apartamento</option>
                </select>
                {erros.moradia && <p className="campo-erro">{erros.moradia}</p>}
              </div>

              <div className={`grupo ${erros.teveAnimais ? 'invalido' : ''}`}>
                <legend>Você já teve animais de estimação?</legend>
                <div className="opcoes">
                  <label className="opcao">
                    <input type="radio" name="teveAnimais" checked={teveAnimais === 'Sim'} onChange={() => setTeveAnimais('Sim')} /> Sim
                  </label>
                  <label className="opcao">
                    <input type="radio" name="teveAnimais" checked={teveAnimais === 'Não'} onChange={() => setTeveAnimais('Não')} /> Não
                  </label>
                </div>
                {erros.teveAnimais && <p className="campo-erro">{erros.teveAnimais}</p>}
              </div>

              <div className={`campo ${erros.motivo ? 'invalido' : ''}`}>
                <label>Por que você quer adotar {pet.nome}?</label>
                <textarea className="control" rows="4" value={motivo} onChange={(e) => setMotivo(e.target.value)} />
                {erros.motivo && <p className="campo-erro">{erros.motivo}</p>}
              </div>

              <div className={`campo ${erros.aceite ? 'invalido' : ''}`}>
                <label className="opcao opcao-termo">
                  <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />
                  Me comprometo a cuidar do animal com responsabilidade durante toda a vida dele.
                </label>
                {erros.aceite && <p className="campo-erro">{erros.aceite}</p>}
              </div>

              <div className="form-actions">
                <button type="button" className="btn-ghost" onClick={() => setModalAdocao(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Enviar solicitação</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Exclusão */}
      {modalExcluir && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Excluir {pet.nome}?</h2>
              <button type="button" className="modal-close" onClick={() => setModalExcluir(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <p className="modal-texto">Tem certeza que deseja excluir este perfil? Essa ação não pode ser desfeita.</p>
            <div className="form-actions">
              <button type="button" className="btn-ghost" onClick={() => setModalExcluir(false)}>Voltar</button>
              <button type="button" className="btn-primary btn-danger" onClick={confirmarExclusao}>Excluir animal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
