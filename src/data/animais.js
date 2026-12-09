// Lista de personalidades para os filtros e tags
export const PERSONALIDADES = [
  { id: 'brincalhao', masculino: 'Brincalhão', feminino: 'Brincalhona', icone: 'fa-solid fa-dog' },
  { id: 'carinhoso', masculino: 'Carinhoso', feminino: 'Carinhosa', icone: 'fa-solid fa-heart' },
  { id: 'tranquilo', masculino: 'Tranquilo', feminino: 'Tranquila', icone: 'fa-solid fa-spa' },
  { id: 'curioso', masculino: 'Curioso', feminino: 'Curiosa', icone: 'fa-solid fa-magnifying-glass' },
  { id: 'independente', masculino: 'Independente', feminino: 'Independente', icone: 'fa-regular fa-star' },
];

export const PORTES = ['Pequeno', 'Médio', 'Grande'];

export const ESTADOS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
  'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

export const FAIXAS = [
  { id: 'filhote', label: 'Filhote (até 1 ano)' },
  { id: 'jovem', label: 'Jovem (1 a 3 anos)' },
  { id: 'adulto', label: 'Adulto (3 a 7 anos)' },
  { id: 'idoso', label: 'Idoso (7 anos ou mais)' },
];

const foto = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;

// Pets iniciais do sistema
export const initialPets = [
  {
    id: 'luna',
    nome: 'Luna',
    genero: 'F',
    especie: 'Gato',
    idadeMeses: 12,
    cidade: 'São Paulo',
    uf: 'SP',
    porte: 'Pequeno',
    personalidades: ['curioso', 'carinhoso', 'tranquilo'],
    vacinado: true,
    castrado: true,
    vermifugado: true,
    historia: 'Luna foi encontrada ainda filhote perto de uma padaria e cresceu cercada de cuidado. Ela adora observar a janela, cochilar no sol e ronronar no colo de quem ela confia. Se adapta bem a apartamentos.',
    foto: foto('photo-1514888286974-6c03e2ca1dba'),
    criadoEm: '2026-08-01T10:00:00.000Z',
  },
  {
    id: 'thor',
    nome: 'Thor',
    genero: 'M',
    especie: 'Cachorro',
    idadeMeses: 24,
    cidade: 'São Paulo',
    uf: 'SP',
    porte: 'Médio',
    personalidades: ['brincalhao', 'carinhoso'],
    vacinado: true,
    castrado: true,
    vermifugado: true,
    historia: 'Thor tem energia de sobra e um rabo que não para de abanar. Ele ama correr atrás de bolinha e aprende comandos rápido. Procura uma família que goste de passeios e brincadeiras.',
    foto: foto('photo-1552053831-71594a27632d'),
    criadoEm: '2026-08-02T10:00:00.000Z',
  },
  {
    id: 'max',
    nome: 'Max',
    genero: 'M',
    especie: 'Cachorro',
    idadeMeses: 36,
    cidade: 'Campinas',
    uf: 'SP',
    porte: 'Grande',
    personalidades: ['tranquilo', 'carinhoso', 'independente'],
    vacinado: true,
    castrado: true,
    vermifugado: false,
    historia: 'Max é um cão calmo, que gosta de companhia sem exigir atenção o tempo todo. Caminha bem na guia e se dá bem com visitas. Perfeito para quem busca um amigo sereno para a rotina.',
    foto: foto('photo-1537151608828-ea2b11777ee8'),
    criadoEm: '2026-08-03T10:00:00.000Z',
  },
  {
    id: 'mel',
    nome: 'Mel',
    genero: 'F',
    especie: 'Cachorro',
    idadeMeses: 48,
    cidade: 'Santos',
    uf: 'SP',
    porte: 'Médio',
    personalidades: ['carinhoso', 'tranquilo'],
    vacinado: true,
    castrado: true,
    vermifugado: true,
    historia: 'Mel foi resgatada de uma situação de abandono e hoje confia em quem a trata com gentileza. Gosta de deitar perto das pessoas e de passeios curtos ao fim da tarde.',
    foto: foto('photo-1583511655857-d19b40a7a54e'),
    criadoEm: '2026-08-04T10:00:00.000Z',
  },
  {
    id: 'simba',
    nome: 'Simba',
    genero: 'M',
    especie: 'Gato',
    idadeMeses: 26,
    cidade: 'São Paulo',
    uf: 'SP',
    porte: 'Médio',
    personalidades: ['brincalhao', 'curioso'],
    vacinado: true,
    castrado: false,
    vermifugado: true,
    historia: 'Simba é um explorador: abre portas de armário, persegue pontinhos de luz e inventa brinquedo com qualquer coisa. Precisa de um lar com arranhadores, nichos e muita brincadeira.',
    foto: foto('photo-1574158622682-e40e69881006'),
    criadoEm: '2026-08-05T10:00:00.000Z',
  },
  {
    id: 'nina',
    nome: 'Nina',
    genero: 'F',
    especie: 'Gato',
    idadeMeses: 60,
    cidade: 'Guarulhos',
    uf: 'SP',
    porte: 'Pequeno',
    personalidades: ['independente', 'tranquilo'],
    vacinado: true,
    castrado: true,
    vermifugado: true,
    historia: 'Nina tem personalidade forte e escolhe com quem quer ficar. Depois que conquista a confiança, mostra o lado carinhoso. Combina com quem tem rotina fora de casa e valoriza um bichano independente.',
    foto: foto('photo-1495360010541-f48722b34f7d'),
    criadoEm: '2026-08-06T10:00:00.000Z',
  },
  {
    id: 'bob',
    nome: 'Bob',
    genero: 'M',
    especie: 'Cachorro',
    idadeMeses: 8,
    cidade: 'Osasco',
    uf: 'SP',
    porte: 'Pequeno',
    personalidades: ['brincalhao', 'curioso'],
    vacinado: true,
    castrado: false,
    vermifugado: true,
    historia: 'Bob é um filhote cheio de curiosidade que ainda está aprendendo as regras da casa. Precisa de paciência, treino com reforço positivo e muito carinho para crescer seguro.',
    foto: foto('photo-1517849845537-4d257902454a'),
    criadoEm: '2026-08-07T10:00:00.000Z',
  },
  {
    id: 'mia',
    nome: 'Mia',
    genero: 'F',
    especie: 'Gato',
    idadeMeses: 36,
    cidade: 'São Bernardo do Campo',
    uf: 'SP',
    porte: 'Pequeno',
    personalidades: ['carinhoso', 'curioso'],
    vacinado: true,
    castrado: true,
    vermifugado: true,
    historia: 'Mia segue as pessoas pela casa e responde quando é chamada. Gosta de colo, de caixas de papelão e de acompanhar o que acontece na cozinha.',
    foto: foto('photo-1573865526739-10659fec78a5'),
    criadoEm: '2026-08-08T10:00:00.000Z',
  },
  {
    id: 'rex',
    nome: 'Rex',
    genero: 'M',
    especie: 'Cachorro',
    idadeMeses: 84,
    cidade: 'Campinas',
    uf: 'SP',
    porte: 'Grande',
    personalidades: ['independente', 'tranquilo'],
    vacinado: true,
    castrado: true,
    vermifugado: true,
    historia: 'Rex já viveu muita coisa e agora quer sossego. É um senhor tranquilo, que gosta de passeios leves e de um cantinho confortável. Ideal para quem busca um companheiro experiente.',
    foto: foto('photo-1587300003388-59208cc962cb'),
    criadoEm: '2026-08-09T10:00:00.000Z',
  },
];

// Funções simples de apoio
export function formatarIdade(meses) {
  if (meses < 12) return meses === 1 ? '1 mês' : `${meses} meses`;
  const anos = Math.floor(meses / 12);
  return anos === 1 ? '1 ano' : `${anos} anos`;
}

export function faixaEtaria(meses) {
  if (meses < 12) return 'filhote';
  if (meses < 36) return 'jovem';
  if (meses < 84) return 'adulto';
  return 'idoso';
}

export function normalizar(texto = '') {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
