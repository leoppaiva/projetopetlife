import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Solicitacoes.css';

export default function Requests({ pets, solicitacoes, onCancelar, mostrarAviso }) {
  const [pedidoParaCancelar, setPedidoParaCancelar] = useState(null);

  useEffect(() => {
    document.title = 'Solicitações • PetLife';
  }, []);

  function confirmarCancelamento() {
    onCancelar(pedidoParaCancelar.id);
    setPedidoParaCancelar(null);
    mostrarAviso('Solicitação cancelada.');
  }

  return (
    <div className="container page-header-bloco">
      <div className="page-header">
        <div>
          <h1><i className="fa-solid fa-hand-holding-heart"></i> Minhas solicitações</h1>
          <p className="section-subtitle">Acompanhe os pedidos de adoção que você enviou.</p>
        </div>
      </div>

      {solicitacoes.length > 0 ? (
        <div className="lista-solicitacoes">
          {solicitacoes.map((s) => {
            const pet = pets.find((p) => p.id === s.petId);
            if (!pet) return null;

            return (
              <div key={s.id} className="solicitacao">
                <div className="pet-photo-ring">
                  {pet.foto ? (
                    <img src={pet.foto} alt={pet.nome} />
                  ) : (
                    <div className="img-fallback"><i className="fa-solid fa-paw"></i></div>
                  )}
                </div>

                <div>
                  <h3><Link to={`/animais/${pet.id}`}>{pet.nome}</Link></h3>
                  <span className="status"><i className="fa-solid fa-hourglass-half"></i> {s.status}</span>
                  <div className="solicitacao-meta">
                    <span><i className="fa-regular fa-calendar"></i> {new Date(s.criadaEm).toLocaleDateString('pt-BR')}</span>
                    <span><i className="fa-solid fa-house"></i> {s.moradia}</span>
                    <span><i className="fa-solid fa-user"></i> {s.nome}</span>
                  </div>
                  <p className="solicitacao-motivo">“{s.motivo}”</p>
                </div>

                <button type="button" className="btn-ghost btn-pequeno" onClick={() => setPedidoParaCancelar(s)}>
                  Cancelar pedido
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="estado-vazio">
          <i className="fa-solid fa-hand-holding-heart"></i>
          <h3>Nenhuma solicitação enviada</h3>
          <p>Abra o perfil de um animal e clique em “Quero adotar” para começar.</p>
          <div className="estado-vazio-acoes">
            <Link to="/animais" className="btn-primary">Ver animais</Link>
          </div>
        </div>
      )}

      {pedidoParaCancelar && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Cancelar solicitação?</h2>
              <button type="button" className="modal-close" onClick={() => setPedidoParaCancelar(null)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <p className="modal-texto">Tem certeza que deseja cancelar este pedido de adoção?</p>
            <div className="form-actions">
              <button type="button" className="btn-ghost" onClick={() => setPedidoParaCancelar(null)}>Voltar</button>
              <button type="button" className="btn-primary btn-danger" onClick={confirmarCancelamento}>Cancelar pedido</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
