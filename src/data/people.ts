export type WorkerCategory =
  | 'todas'
  | 'rendeiras-labirinto'
  | 'artesanato'
  | 'pesca'
  | 'agricultura'
  | 'comercio';

export interface WorkerCategoryOption {
  id: WorkerCategory;
  label: string;
}

export const WORKER_CATEGORIES: WorkerCategoryOption[] = [
  { id: 'todas', label: 'Todos os segmentos' },
  { id: 'rendeiras-labirinto', label: 'Rendeiras & Labirinto' },
  { id: 'artesanato', label: 'Artesãos Locais' },
  { id: 'pesca', label: 'Pescadores & Marisqueiras' },
  { id: 'agricultura', label: 'Agricultura & Alimentos' },
  { id: 'comercio', label: 'Comércios & Empreendedores' },
];

export interface WorkerProfile {
  id: string;
  name: string;
  category: Exclude<WorkerCategory, 'todas'>;
  categoryLabel: string;
  community: string;
  address: string;
  addressVerified: boolean;
  summary: string;
  story: string;
  productsOrServices: string[];
  image: string;
  imageAlt: string;
  phoneDisplay: string;
  whatsappHref?: string;
  phoneSourceNote?: string;
  socialMedia: string;
  verificationNote: string;
  isCollectiveVerified: boolean;
}

export const WORKER_PROFILES: WorkerProfile[] = [
  {
    id: 'associacao-rendeiras-alcacuz',
    name: 'Associação Rendeiras de Alcaçuz',
    category: 'rendeiras-labirinto',
    categoryLabel: 'Rendeiras & Labirinto',
    community: 'Alcaçuz, Nísia Floresta/RN',
    address: 'Travessa das Rendeiras, Alcaçuz, Nísia Floresta/RN',
    addressVerified: true,
    summary:
      'Coletivo de artesãs que preserva a renda de bilro tradicional em Alcaçuz, transmitindo o saber manual entre gerações de mulheres da comunidade.',
    story:
      'Na comunidade de Alcaçuz, o som cadenciado dos bilros de madeira sobre a almofada marca o cotidiano de famílias que herdaram a renda de bilro de suas mães e avós. A Associação Rendeiras de Alcaçuz reúne artesãs dedicadas à confecção manual de peças delicadas em linha de algodão, fortalecendo o protagonismo feminino, a autonomia econômica local e a continuidade desse patrimônio cultural imaterial potiguar.',
    productsOrServices: [
      'Caminhos e toalhas de mesa em renda de bilro',
      'Peças decorativas e jogos americanos artesanais',
      'Barrados, golas e aplicações para vestuário',
      'Encomendas e atendimento presencial mediante contato prévio',
    ],
    image: '/src/assets/images/gente_rendeiras_alcacuz_1796643799475.jpg',
    imageAlt: 'Mãos de artesã tecendo renda de bilro com bilros de madeira sobre almofada tradicional em Alcaçuz',
    phoneDisplay: '(84) 99154-1159',
    whatsappHref: 'https://wa.me/5584991541159',
    phoneSourceNote: 'WhatsApp divulgado publicamente pela Rede Artesol',
    socialMedia: 'Pendente de apuração e autorização de divulgação',
    verificationNote: 'Dados de referência institucional verificados via Rede Artesol',
    isCollectiveVerified: true,
  },
  {
    id: 'labirinteiras-campo-de-santana',
    name: 'Labirinteiras de Campo de Santana',
    category: 'rendeiras-labirinto',
    categoryLabel: 'Rendeiras & Labirinto',
    community: 'Campo de Santana, Nísia Floresta/RN',
    address: 'Comunidade de Campo de Santana (endereço exato pendente de apuração)',
    addressVerified: false,
    summary:
      'Mulheres artesãs que preservam a técnica manual do bordado em labirinto, transformando tecido desfiado em rendados geométricos de rara precisão.',
    story:
      'O artesanato de labirinto é uma das expressões manuais mais minuciosas de Campo de Santana. Utilizando uma grade de madeira para manter o tecido esticado, as labirinteiras desfiam fios específicos da trama e entrelaçam novas linhas com agulha para formar desenhos geométricos e florais. Mais do que um ofício, a prática representa memória afetiva, encontro comunitário e valorização do trabalho das mulheres rurais do município.',
    productsOrServices: [
      'Toalhas de mesa e panos de bandeja em labirinto',
      'Jogos americanos, guardanapos e trilhos bordados à mão',
      'Peças decorativas para enxoval e cama/mesa',
      'Perfis individuais disponíveis mediante cadastro autorizado',
    ],
    image: '/src/assets/images/gente_labirinto_santana_1796643799991.jpg',
    imageAlt: 'Tecido esticado em grade de madeira com bordado artesanal em labirinto sendo trabalhado manualmente',
    phoneDisplay: 'Pendente de apuração e autorização individual',
    socialMedia: 'Pendente de apuração e autorização individual',
    verificationNote: 'Tradição comunitária confirmada · Contatos nominais aguardam autorização',
    isCollectiveVerified: false,
  },
  {
    id: 'artesaos-locais-nisia-floresta',
    name: 'Artesãos Locais (Madeira, Barro, Palha e Fibras)',
    category: 'artesanato',
    categoryLabel: 'Artesãos Locais',
    community: 'Centro, Papary e comunidades rurais',
    address: 'Ateliês e residências no município (endereços individuais pendentes de apuração)',
    addressVerified: false,
    summary:
      'Criadores que trabalham madeira, barro, palha, fibras naturais, pinturas e lembranças regionais inspiradas nas paisagens e na história potiguar.',
    story:
      'Em diferentes bairros e distritos de Nísia Floresta, artesãos autônomos transformam materiais simples e naturais em peças únicas de identidade regional. Entre entalhes em madeira, cerâmica em barro, trançados com palha e fibras naturais, pinturas decorativas e pequenas lembranças turísticas, cada criação traduz o olhar de quem vive o dia a dia entre as lagoas, o litoral e o centro histórico.',
    productsOrServices: [
      'Esculturas e utilitários em artesanato de madeira',
      'Peças decorativas e utilitárias de barro e cerâmica',
      'Cestaria, bolsas e trançados em palha e fibras naturais',
      'Pinturas, objetos decorativos e lembranças regionais',
    ],
    image: '/src/assets/images/gente_artesaos_locais_1796643800701.jpg',
    imageAlt: 'Oficina artesanal com peças de madeira torneada, potes de barro e cestos trançados em palha natural',
    phoneDisplay: 'Pendente de apuração e autorização individual',
    socialMedia: 'Pendente de apuração e autorização individual',
    verificationNote: 'Ofícios locais confirmados · Espaço aberto para cadastro de artesãos',
    isCollectiveVerified: false,
  },
  {
    id: 'pescadores-e-marisqueiras',
    name: 'Pescadores Artesanais e Marisqueiras',
    category: 'pesca',
    categoryLabel: 'Pescadores & Marisqueiras',
    community: 'Barreta, Camurupim, Pirangi do Sul e Lagoas',
    address: 'Orla costeira e margens lagunares (pontos individuais pendentes de apuração)',
    addressVerified: false,
    summary:
      'Trabalhadores do mar e das águas doces que mantêm a pesca de jangada e a coleta de mariscos, sustentando a gastronomia e a cultura caiçara.',
    story:
      'Desde o amanhecer nas praias de Barreta, Camurupim e Pirangi do Sul até as margens das lagoas do município, pescadores artesanais e marisqueiras desempenham papel essencial na economia alimentar e na cultura viva de Nísia Floresta. Seus conhecimentos sobre os ventos, as fases da lua e a movimentação das marés garantem pescados e mariscos frescos que abastecem famílias, feiras e cozinhas regionais.',
    productsOrServices: [
      'Pesca artesanal costeira de peixes e frutos do mar',
      'Coleta e beneficiamento tradicional de mariscos',
      'Abastecimento direto para gastronomia local e moradores',
      'Perfis individuais disponíveis mediante adesão voluntária',
    ],
    image: '/src/assets/images/gente_pescadores_marisqueiras_1796643802253.jpg',
    imageAlt: 'Jangada artesanal de madeira e redes de pesca na areia dourada ao amanhecer no litoral de Nísia Floresta',
    phoneDisplay: 'Pendente de apuração e autorização individual',
    socialMedia: 'Pendente de apuração e autorização individual',
    verificationNote: 'Atividade tradicional confirmada · Contatos sujeitos à autorização dos trabalhadores',
    isCollectiveVerified: false,
  },
  {
    id: 'agricultores-e-produtores-familiares',
    name: 'Agricultores Familiares e Produtores Caseiros',
    category: 'agricultura',
    categoryLabel: 'Agricultura & Alimentos',
    community: 'Zona Rural, Boa Água e Campo de Santana',
    address: 'Propriedades familiares rurais (endereços exatos pendentes de apuração)',
    addressVerified: false,
    summary:
      'Pequenos produtores de frutas, verduras, doces, bolos, queijos, tapiocas e alimentos caseiros que levam o sabor do campo à mesa da cidade.',
    story:
      'Nas áreas rurais e comunidades agrícolas de Nísia Floresta, famílias produtoras cultivam frutas tropicais, hortaliças e mandioca com dedicação diária, além de manter receitas tradicionais de doces caseiros, bolos regionais, queijos e tapiocas frescas. Esse trabalho fortalece a segurança alimentar, valoriza o campo potiguar e aproxima o consumidor diretamente de quem produz.',
    productsOrServices: [
      'Frutas regionais e verduras da agricultura familiar',
      'Doces caseiros em calda, compotas e bolos tradicionais',
      'Queijos artesanais e derivados de leite locais',
      'Goma fresca, beijus e tapiocas preparadas artesanalmente',
    ],
    image: '/src/assets/images/gente_agricultura_familiar_1796643803453.jpg',
    imageAlt: 'Mesa da agricultura familiar com mangas, cajus, cocos, queijo artesanal, bolo caseiro e doces em potes de vidro',
    phoneDisplay: 'Pendente de apuração e autorização individual',
    socialMedia: 'Pendente de apuração e autorização individual',
    verificationNote: 'Produção local confirmada · Cadastro aberto para produtores familiares',
    isCollectiveVerified: false,
  },
  {
    id: 'pequenos-comerciantes-empreendedores',
    name: 'Pequenos Comerciantes e Empreendedores Locais',
    category: 'comercio',
    categoryLabel: 'Comércios & Empreendedores',
    community: 'Centro, Búzios, Tabatinga, Camurupim e Barreta',
    address: 'Bairros comerciais e orla (estabelecimentos individuais mediante cadastro)',
    addressVerified: false,
    summary:
      'Mercadinhos, lojas familiares, feirantes, vendedores autônomos, pequenos restaurantes e barracas de praia que atendem moradores e turistas.',
    story:
      'O comércio de proximidade é o motor cotidiano dos bairros e praias de Nísia Floresta. Mercadinhos familiares, feirantes, lojas locais, vendedores autônomos, pequenos restaurantes e barracas de praia mantêm o atendimento acolhedor da cidade e geram oportunidades de trabalho para jovens e famílias da própria comunidade. Este espaço está aberto para divulgar gratuitamente esses negócios após autorização.',
    productsOrServices: [
      'Mercadinhos, mercearias e lojas de gestão familiar',
      'Barracas de praia, quiosques e pequenos restaurantes',
      'Feirantes e vendedores autônomos de produtos regionais',
      'Divulgação gratuita mediante envio e revisão cadastral',
    ],
    image: '/src/assets/images/gente_comercio_feiras_1796643802455.jpg',
    imageAlt: 'Barraca comunitária em feira livre sob árvores com artesanato, tecidos bordados e produtos regionais',
    phoneDisplay: 'Pendente de apuração e autorização comercial',
    socialMedia: 'Pendente de apuração e autorização comercial',
    verificationNote: 'Categoria aberta · Envie seu estabelecimento em "Quero divulgar meu trabalho"',
    isCollectiveVerified: false,
  },
];

export interface LocalInitiative {
  id: string;
  name: string;
  location: string;
  focus: string;
  description: string;
  statusNotice: string;
}

export const LOCAL_INITIATIVES: LocalInitiative[] = [
  {
    id: 'ecofeira-tabatinga',
    name: 'EcoFeira da Agricultura Familiar, Artesanatos e Pescados',
    location: 'Praia de Tabatinga · Nísia Floresta/RN',
    focus: 'Agricultura familiar, artesanato e pesca artesanal',
    description:
      'Iniciativa divulgada no município para aproximar pequenos produtores rurais, artesãos e trabalhadores da pesca diretamente de moradores e visitantes na orla de Tabatinga, incentivando a economia solidária e o consumo local.',
    statusNotice: 'Referência divulgada · Confirmação de datas e continuidade atual pendente de apuração',
  },
  {
    id: 'tardezinha-do-artesao',
    name: 'Tardezinha do Artesão',
    location: 'Praça da Fonte · Centro de Nísia Floresta/RN',
    focus: 'Artesanato local e convivência comunitária',
    description:
      'Ação cultural realizada na Praça da Fonte, no Centro, dedicada à exposição e comercialização de peças feitas por artesãos nísia-florestenses, fortalecendo o centro histórico como espaço de encontro e valorização do trabalho manual.',
    statusNotice: 'Referência divulgada · Programação e realização atual pendentes de confirmação oficial',
  },
  {
    id: 'feira-bodega-das-marias',
    name: 'Feira Bodega das Marias',
    location: 'Nísia Floresta/RN (local específico por edição pendente de apuração)',
    focus: 'Empreendedorismo feminino, artesanato, moda e gastronomia',
    description:
      'Iniciativa voltada ao fortalecimento do empreendedorismo feminino no município, reunindo expositoras locais nas áreas de artesanato, moda autoral e gastronomia caseira em um ambiente colaborativo.',
    statusNotice: 'Referência divulgada · Agenda de novas edições pendente de confirmação',
  },
];

export interface WorkSubmission {
  id: string;
  fullNameOrBusiness: string;
  community: string;
  activityType: string;
  description: string;
  phone: string;
  socialMedia: string;
  photos: { name: string; dataUrl: string }[];
  consentAuthorized: boolean;
  submittedAt: string;
  status: 'em_revisao';
}

export const NISIA_COMMUNITIES = [
  'Alcaçuz',
  'Campo de Santana',
  'Centro (Vila de Papary)',
  'Praia de Tabatinga',
  'Praia de Búzios',
  'Praia de Camurupim',
  'Praia de Barreta',
  'Pirangi do Sul',
  'Boa Água',
  'Bonfim',
  'Mazapas',
  'Porto',
  'Outra comunidade de Nísia Floresta',
];

export const ACTIVITY_TYPES = [
  'Rendeira / Labirinteira / Bordadeira',
  'Artesão Local (Madeira, Barro, Palha, Pintura)',
  'Pescador Artesanal / Marisqueira',
  'Agricultor Familiar / Alimentos Caseiros',
  'Pequeno Comerciante / Mercadinho / Loja Familiar',
  'Feirante / Vendedor Autônomo / Barraca de Praia',
  'Outro trabalho ou empreendimento local',
];
