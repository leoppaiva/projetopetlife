import { useEffect } from 'react';

import '../styles/Sobre.css';

const PawIcon = ({ className = 'about-icon-svg' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 13.5c-2.33 0-4.5 1.38-5.22 3.44-.53 1.52.66 3.06 2.27 3.06h5.9c1.61 0 2.8-1.54 2.27-3.06-.72-2.06-2.89-3.44-5.22-3.44zM6.5 11.5c1.1 0 2-1.12 2-2.5s-.9-2.5-2-2.5-2 1.12-2 2.5.9 2.5 2 2.5zm3.5-3c1.1 0 2-1.12 2-2.5S11.1 3.5 10 3.5 8 4.62 8 6s.9 2.5 2 2.5zm4 0c1.1 0 2-1.12 2-2.5s-.9-2.5-2-2.5-2 1.12-2 2.5.9 2.5 2 2.5zm3.5 3c1.1 0 2-1.12 2-2.5s-.9-2.5-2-2.5-2 1.12-2 2.5.9 2.5 2 2.5z" />
  </svg>);

const HeartIcon = ({ className = 'about-icon-svg' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>);

const HandshakeIcon = ({ className = 'about-icon-svg-lg' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.5 5c-1.54 0-3.04.99-3.56 2.36h-1.87C10.54 5.99 9.04 5 7.5 5 4.42 5 2 7.42 2 10.5c0 3.78 3.4 6.86 8.55 11.54L12 23.35l1.45-1.32C18.6 17.36 22 14.28 22 10.5 22 7.42 19.58 5 16.5 5z" />
  </svg>);

const HomeIcon = ({ className = 'about-icon-svg-lg' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
  </svg>);

const PlayfulIcon = ({ className = 'about-icon-svg-md' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M6.5 7.5c2.5 2.5 2.5 6.5 0 9M17.5 7.5c-2.5 2.5-2.5 6.5 0 9" />
  </svg>);

const CalmIcon = ({ className = 'about-icon-svg-md' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9 5h6v1.5L11 11h4v1.5H9V11l4-4.5H9V5zm6 8h5v1.3l-3 3.2h3V19h-5v-1.3l3-3.2h-3V13z" />
  </svg>);

export default function About() {
  useEffect(() => {
    document.title = 'Sobre • PetLife'; }, []);

  return (
    <div className="about-page">
      <section className="about-hero container">
        <div className="about-hero-text">
          <span className="about-badge">
            <PawIcon /> Conheça o PetLife
          </span>
          <h1>Muito mais que uma adoção.{' '}
            <span className="about-highlight-blue">Uma nova história.</span></h1>
          
          <p> O PetLife existe para conectar animais que precisam de um lar com
            pessoas que desejam fazer a diferença. </p>          
         
        </div>

        <div className="about-hero-visual">
          <div className="about-blob about-blob-hero">
            <img src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80"/>
        </div>
        </div>
      </section>


      <section id="nossa-historia" className="about-history container">
        <div className="about-history-visual">
          <div className="about-blob about-blob-history">
            <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80"/>
          </div>
          
          <span className="about-floating-paw">
          <PawIcon className="about-icon-svg-lg" />
          </span>
        </div>

        <div className="about-history-text">
          <span className="about-badge">
            <PawIcon /> Nossa história
          </span>
          <h2>Como nasceu o PetLife?</h2>
          <p>O PetLife nasceu com o propósito de aproximar animais que precisam de um lar de pessoas que desejam encontrar um novo companheiro.</p>
          
          <p> Acreditamos que cada animal tem uma personalidade única e merece a oportunidade de construir uma história feliz.</p>

          <div className="about-quote-pill">
            <HeartIcon />
            <strong>Todo pet merece uma chance de encontrar seu lugar no mundo.</strong>
          </div>
        </div>

      </section>

    
      <section className="about-purpose-band">
        <div className="container">
        <div className="about-purpose-header">
        <span className="about-badge"> <PawIcon /> Nosso propósito </span>
            <h2>O que nos move?</h2>
          </div>

          <div className="about-purpose-grid">
            <article className="about-purpose-card">
              <div className="about-purpose-icon">
                <HandshakeIcon />
              </div>
              <div>
               
               <h3>Conectar</h3>
                <p>Aproximar animais e pessoas que procuram uma amizade verdadeira.</p>
              </div>
            </article>

            <article className="about-purpose-card">
              <div className="about-purpose-icon">
                <PawIcon className="about-icon-svg-lg" />
              </div>
              
              <div>
                <h3>Valorizar</h3>
                <p>Reconhecer a personalidade e as necessidades de cada animal.</p>
              </div>
            </article>

            <article className="about-purpose-card">
              <div className="about-purpose-icon">
                <HomeIcon />
              </div>
              <div>
                <h3>Transformar</h3>
                <p>Incentivar a adoção responsável e a construção de novos lares.</p>
          </div>
         </article>
        </div>
        </div>
      
      </section>

      
      <section className="about-differential container">
        <div className="about-differential-text">
          <span className="about-badge">
          <PawIcon /> O diferencial do PetLife
          </span>
          
          <h2>Cada personalidade merece uma conexão especial.</h2>
          <p className="about-differential-subtitle"> Aqui, você encontra pets que combinam com o seu estilo de vida e
            personalidade.</p>

          <div className="about-traits-grid">
            <div className="about-trait-item">
              <span className="about-trait-icon">
                <PlayfulIcon />
              </span>
              <h3>Brincalhão</h3>
              <p>para quem ama diversão e energia.</p>
            </div>

            <div className="about-trait-item">
              <span className="about-trait-icon">
               <CalmIcon />
              </span>
              <h3>Tranquilo</h3>
              <p>para quem procura uma companhia mais sossegada.</p>
            </div>

            <div className="about-trait-item">
              <span className="about-trait-icon">
                <HeartIcon className="about-icon-svg-md" />
              </span>
             
              <h3>Carinhoso</h3>
              
              <p>para quem valoriza momentos de afeto.</p>
            </div>
          </div>
        </div>

        <div className="about-differential-visual">
          <div className="about-blob about-blob-differential">
            <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80"/>
          </div>
        </div>
     
      </section>
    </div>);}
