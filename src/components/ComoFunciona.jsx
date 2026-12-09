export default function HowItWorks() {
  return (
    <section id="como-funciona" className="how-it-works">
      <div className="container">
        <div className="section-header-center">
          <h2>Como funciona a adoção?</h2>
          <p>Centralizamos todas as informações para tornar o encontro com seu novo melhor amigo simples e seguro.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-icon bg-blue">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
            <h3>1. Explore perfis</h3>
            <p>Filtre por espécie, idade ou selecione traços de personalidade que combinam com sua rotina.</p>
          </div>

          <div className="step-card">
            <div className="step-icon bg-pink">
              <i className="fa-solid fa-book-open"></i>
            </div>
            <h3>2. Conheça a história</h3>
            <p>Acesse o perfil completo do animal para ler sua história, hábitos e necessidades especiais.</p>
          </div>

          <div className="step-card">
            <div className="step-icon bg-cream">
              <i className="fa-solid fa-hand-holding-heart"></i>
            </div>
            <h3>3. Demonstre interesse</h3>
            <p>Envie sua solicitação diretamente pelo perfil do pet para iniciar uma adoção responsável.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
