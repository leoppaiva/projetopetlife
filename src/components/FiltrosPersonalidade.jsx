import { PERSONALIDADES } from '../data/animais.js';

export default function PersonalityFilters({ selecionadas, onAlternar }) {
  return (
    <section className="personality-bar-section">
      <div className="container">
        <div className="personality-bar">
          <div className="personality-label">
            Explore por<br />personalidade:
          </div>
          <div className="personality-divider"></div>
          <div className="personality-filters">
            {PERSONALIDADES.map((p) => {
              const ativo = selecionadas.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`filter-pill ${ativo ? 'selected' : ''}`}
                  onClick={() => onAlternar(p.id)}
                >
                  <i className={p.icone}></i> {p.masculino}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
