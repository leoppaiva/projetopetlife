import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ESTADOS, PERSONALIDADES, PORTES } from '../data/animais.js';
import '../styles/FormularioAnimal.css';

export default function PetFormPage({ pets, onAdicionar, onAtualizar, mostrarAviso }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdicao = Boolean(id);
  const petAtual = isEdicao ? pets.find((p) => p.id === id) : null;

  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('Cachorro');
  const [genero, setGenero] = useState('F');
  const [idadeValor, setIdadeValor] = useState('');
  const [idadeUnidade, setIdadeUnidade] = useState('anos');
  const [porte, setPorte] = useState('Médio');
  const [cidade, setCidade] = useState('');
  const [uf, setUf] = useState('SP');
  const [personalidades, setPersonalidades] = useState([]);
  const [vacinado, setVacinado] = useState(false);
  const [castrado, setCastrado] = useState(false);
  const [vermifugado, setVermifugado] = useState(false);
  const [historia, setHistoria] = useState('');
  const [foto, setFoto] = useState('');
  const [erros, setErros] = useState({});

  useEffect(() => {
    document.title = isEdicao ? 'Editar animal • PetLife' : 'Cadastrar animal • PetLife';
    if (petAtual) {
      setNome(petAtual.nome);
      setEspecie(petAtual.especie);
      setGenero(petAtual.genero);
      if (petAtual.idadeMeses >= 12 && petAtual.idadeMeses % 12 === 0) {
        setIdadeValor(String(petAtual.idadeMeses / 12));
        setIdadeUnidade('anos');
      } else {
        setIdadeValor(String(petAtual.idadeMeses));
        setIdadeUnidade('meses');
      }
      setPorte(petAtual.porte);
      setCidade(petAtual.cidade);
      setUf(petAtual.uf);
      setPersonalidades(petAtual.personalidades);
      setVacinado(petAtual.vacinado);
      setCastrado(petAtual.castrado);
      setVermifugado(petAtual.vermifugado);
      setHistoria(petAtual.historia);
      setFoto(petAtual.foto || '');
    }
  }, [isEdicao, petAtual]);

  if (isEdicao && !petAtual) {
    return (
      <div className="container page-header">
        <div className="estado-vazio">
          <i className="fa-solid fa-paw"></i>
          <h3>Animal não encontrado</h3>
          <p>Não existe um animal cadastrado com esse endereço.</p>
          <div className="estado-vazio-acoes">
            <Link to="/animais" className="btn-primary">Ver todos os animais</Link>
          </div>
        </div>
      </div>
    );
  }

  function alternarPersonalidade(tagId) {
    if (personalidades.includes(tagId)) {
      setPersonalidades(personalidades.filter((p) => p !== tagId));
    } else {
      setPersonalidades([...personalidades, tagId]);
    }
  }

  function handleUploadFoto(e) {
    const arquivo = e.target.files[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = () => setFoto(leitor.result);
    leitor.readAsDataURL(arquivo);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const novosErros = {};

    if (nome.trim().length < 2) novosErros.nome = 'O nome precisa ter pelo menos 2 letras.';
    const numIdade = Number(idadeValor);
    if (!idadeValor || numIdade < 1) novosErros.idade = 'Informe uma idade válida.';
    if (cidade.trim().length < 2) novosErros.cidade = 'Informe a cidade.';
    if (personalidades.length < 1 || personalidades.length > 3) {
      novosErros.personalidades = 'Escolha de 1 a 3 traços de personalidade.';
    }
    if (historia.trim().length < 30) {
      novosErros.historia = 'A história precisa ter pelo menos 30 caracteres.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length === 0) {
      const dadosPet = {
        nome: nome.trim(),
        especie,
        genero,
        idadeMeses: idadeUnidade === 'anos' ? numIdade * 12 : numIdade,
        porte,
        cidade: cidade.trim(),
        uf,
        personalidades,
        vacinado,
        castrado,
        vermifugado,
        historia: historia.trim(),
        foto: foto.trim(),
      };

      if (isEdicao) {
        onAtualizar(petAtual.id, dadosPet);
        mostrarAviso(`Perfil de ${dadosPet.nome} atualizado!`);
        navigate(`/animais/${petAtual.id}`);
      } else {
        const criado = onAdicionar(dadosPet);
        mostrarAviso(`${criado.nome} cadastrado com sucesso!`);
        navigate(`/animais/${criado.id}`);
      }
    }
  }

  return (
    <div className="container pagina-formulario">
      <div className="page-header page-header-centro">
        <h1>{isEdicao ? `Editar ${petAtual.nome}` : 'Cadastrar animal'}</h1>
        <p className="section-subtitle">
          {isEdicao ? 'Atualize as informações do perfil.' : 'Preencha os dados para divulgar o animal para adoção.'}
        </p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className={`campo ${erros.nome ? 'invalido' : ''}`}>
          <label>Nome do animal</label>
          <input className="control" type="text" maxLength={30} value={nome} onChange={(e) => setNome(e.target.value)} />
          {erros.nome && <p className="campo-erro">{erros.nome}</p>}
        </div>

        <div className="campos-linha">
          <div className="grupo">
            <legend>Espécie</legend>
            <div className="opcoes">
              <label className="opcao">
                <input type="radio" name="especie" checked={especie === 'Cachorro'} onChange={() => setEspecie('Cachorro')} /> Cachorro
              </label>
              <label className="opcao">
                <input type="radio" name="especie" checked={especie === 'Gato'} onChange={() => setEspecie('Gato')} /> Gato
              </label>
            </div>
          </div>

          <div className="grupo">
            <legend>Sexo</legend>
            <div className="opcoes">
              <label className="opcao">
                <input type="radio" name="genero" checked={genero === 'F'} onChange={() => setGenero('F')} /> Fêmea
              </label>
              <label className="opcao">
                <input type="radio" name="genero" checked={genero === 'M'} onChange={() => setGenero('M')} /> Macho
              </label>
            </div>
          </div>
        </div>

        <div className="campos-linha">
          <div className={`campo ${erros.idade ? 'invalido' : ''}`}>
            <label>Idade</label>
            <div className="campos-linha campos-linha-compacta">
              <input className="control" type="number" min="1" value={idadeValor} onChange={(e) => setIdadeValor(e.target.value)} />
              <select className="control" value={idadeUnidade} onChange={(e) => setIdadeUnidade(e.target.value)}>
                <option value="anos">anos</option>
                <option value="meses">meses</option>
              </select>
            </div>
            {erros.idade && <p className="campo-erro">{erros.idade}</p>}
          </div>

          <div className="campo">
            <label>Porte</label>
            <select className="control" value={porte} onChange={(e) => setPorte(e.target.value)}>
              {PORTES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="campos-linha campos-linha-cidade">
          <div className={`campo ${erros.cidade ? 'invalido' : ''}`}>
            <label>Cidade</label>
            <input className="control" type="text" value={cidade} onChange={(e) => setCidade(e.target.value)} />
            {erros.cidade && <p className="campo-erro">{erros.cidade}</p>}
          </div>

          <div className="campo">
            <label>Estado</label>
            <select className="control" value={uf} onChange={(e) => setUf(e.target.value)}>
              {ESTADOS.map((estado) => (
                <option key={estado} value={estado}>{estado}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={`grupo ${erros.personalidades ? 'invalido' : ''}`}>
          <legend>Personalidade (escolha até 3)</legend>
          <div className="opcoes">
            {PERSONALIDADES.map((p) => (
              <label key={p.id} className="opcao">
                <input
                  type="checkbox"
                  checked={personalidades.includes(p.id)}
                  onChange={() => alternarPersonalidade(p.id)}
                />
                <i className={p.icone}></i> {genero === 'F' ? p.feminino : p.masculino}
              </label>
            ))}
          </div>
          {erros.personalidades && <p className="campo-erro">{erros.personalidades}</p>}
        </div>

        <div className="grupo">
          <legend>Saúde</legend>
          <div className="opcoes">
            <label className="opcao">
              <input type="checkbox" checked={vacinado} onChange={(e) => setVacinado(e.target.checked)} /> Vacinado
            </label>
            <label className="opcao">
              <input type="checkbox" checked={castrado} onChange={(e) => setCastrado(e.target.checked)} /> Castrado
            </label>
            <label className="opcao">
              <input type="checkbox" checked={vermifugado} onChange={(e) => setVermifugado(e.target.checked)} /> Vermifugado
            </label>
          </div>
        </div>

        <div className={`campo ${erros.historia ? 'invalido' : ''}`}>
          <label>História</label>
          <textarea className="control" rows="5" maxLength={500} value={historia} onChange={(e) => setHistoria(e.target.value)} />
          <span className="contador">{historia.length}/500</span>
          {erros.historia && <p className="campo-erro">{erros.historia}</p>}
        </div>

        <div className="campo">
          <label>Foto</label>
          <div className="foto-preview">
            <div className="thumb">
              {foto ? (
                <img src={foto} alt="Prévia" />
              ) : (
                <div className="img-fallback"><i className="fa-solid fa-paw"></i></div>
              )}
            </div>
            <div className="foto-campos">
              <input
                className="control"
                type="text"
                placeholder="Cole o link da imagem (https://...)"
                value={foto.startsWith('data:') ? '' : foto}
                onChange={(e) => setFoto(e.target.value)}
              />
              <input className="control" type="file" accept="image/*" onChange={handleUploadFoto} />
            </div>
          </div>
          <small className="campo-dica">Cole um link ou selecione uma imagem do computador.</small>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-ghost" onClick={() => navigate(isEdicao ? `/animais/${petAtual.id}` : '/animais')}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary">
            {isEdicao ? 'Salvar alterações' : 'Cadastrar animal'}
          </button>
        </div>
      </form>
    </div>
  );
}
