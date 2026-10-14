export interface Store {
  id: string;
  name: string;
  city: string;
  neighborhood?: string;
  slug: string;
  storeSlug: string;
  label: string;
  address: string;
  phone: string;
  whatsapp: string;
  whatsappExtra?: string[];
  hours: string;
  services: string[];
  specialties: string[];
  social: { facebook?: string; instagram?: string };
  coordinates: { lat: number; lng: number };
  comingSoon?: boolean;
}

const defaultServices = ['Entrega', 'Orçamento', 'Parcelamento', 'Consultoria técnica'];
const defaultSpecialties = ['Materiais de construção', 'Ferramentas', 'Hidráulica', 'Elétrica'];
const defaultHours = 'Segunda a Sexta: 7h às 18h | Sábado: 7h às 13h';

export const stores: Store[] = [

  // ── ARUJÁ (3 lojas) ───────────────────────────────────────────────────────
  {
    id: 'aruja-1',
    name: 'Rede Construir Arujá', city: 'Arujá', neighborhood: 'Centro',
    slug: 'aruja', storeSlug: 'armando-colangelo', label: 'Av. Armando Colangelo',
    address: 'Av. Armando Colangelo, 260, Centro, Arujá - SP, 07401-075',
    phone: '', whatsapp: '5511973889043',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.3963, lng: -46.3210 }
  },
  {
    id: 'aruja-2',
    name: 'Rede Construir Arujá', city: 'Arujá', neighborhood: 'Centro',
    slug: 'aruja', storeSlug: 'pl-brasil', label: 'Av. P.L. do Brasil',
    address: 'Av. P.L. do Brasil, 350, Centro, Arujá - SP, 07400-630',
    phone: '(11)97261-7845', whatsapp: '5511972617845',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.3970, lng: -46.3200 }
  },
  {
    id: 'aruja-3',
    name: 'Rede Construir Arujá', city: 'Arujá', neighborhood: 'Centro',
    slug: 'aruja', storeSlug: 'joao-manoel', label: 'Av. João Manoel',
    address: 'Av. João Manoel, 542, Centro, Arujá - SP, 07400-610',
    phone: '(11)97581-3241', whatsapp: '5511975813241',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.3975, lng: -46.3195 }
  },


  // ── BAURU ─────────────────────────────────────────────────────────────────
  {
    id: 'bauru-1',
    name: 'Rede Construir Bauru', city: 'Bauru',
    slug: 'bauru', storeSlug: 'pinheiro-machado', label: 'Bauru',
    address: 'Av. Pinheiro Machado Quadra, 2-40, Jardim Gerson França, Bauru - SP, 17060-810',
    phone: '(14)3222-6685', whatsapp: '5514991617196',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -22.3246, lng: -49.0709 }
  },

  // ── BERTIOGA ──────────────────────────────────────────────────────────────
  {
    id: 'bertioga-1',
    name: 'Rede Construir Bertioga', city: 'Bertioga',
    slug: 'bertioga', storeSlug: 'benedito-leite', label: 'Bertioga',
    address: 'Rua Benedito Leite da Silva, 133, Rio da Praia, Bertioga - SP, 11256-160',
    phone: '(13)98160-2112', whatsapp: '5513981602112',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.8543, lng: -46.1388 }
  },

  // ── CERQUEIRA CESAR ───────────────────────────────────────────────────────
  {
    id: 'cerqueira-1',
    name: 'Rede Construir Cerqueira Cesar', city: 'Cerqueira Cesar',
    slug: 'cerqueira-cesar', storeSlug: 'riachuelo', label: 'Cerqueira Cesar',
    address: 'R. Riachuelo, 376, Centro, Cerqueira Cesar - SP, 18760-049',
    phone: '', whatsapp: '5514997744439',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.0353, lng: -49.1658 }
  },

  // ── CESÁRIO LANGE ─────────────────────────────────────────────────────────
  {
    id: 'cezario-1',
    name: 'Rede Construir Cesário Lange', city: 'Cesário Lange',
    slug: 'cezario-lange', storeSlug: 'rafael-garcia', label: 'Cesário Lange',
    address: 'Rua Rafael Garcia de Campos, 503, Jardim Europa, Cesário Lange - SP',
    phone: '(15)3246-8500', whatsapp: '551532468500',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.2276, lng: -47.9490 }
  },

  // ── CRUZEIRO ──────────────────────────────────────────────────────────────
  {
    id: 'cruzeiro-1',
    name: 'Rede Construir Cruzeiro', city: 'Cruzeiro',
    slug: 'cruzeiro', storeSlug: 'reinaldo-elisei', label: 'Cruzeiro',
    address: 'Avenida Reinaldo Elisei, 1720, Cruzeiro - SP',
    phone: '(12)3145-3085', whatsapp: '5512974055463',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -22.5753, lng: -44.9636 }
  },

  // ── GUARAREMA ─────────────────────────────────────────────────────────────
  {
    id: 'guararema-1',
    name: 'Rede Construir Guararema', city: 'Guararema',
    slug: 'guararema', storeSlug: 'joao-barbosa', label: 'Guararema',
    address: 'Av. João Barbosa de Oliveira, 2626, Freguesia das Escadas, Guararema - SP, 08900-000',
    phone: '11 4040-9247', whatsapp: '5511917012529',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.4145, lng: -45.9572 }
  },

  // ── GUARULHOS ─────────────────────────────────────────────────────────────
  {
    id: 'guarulhos-1',
    name: 'Rede Construir Guarulhos', city: 'Guarulhos',
    slug: 'guarulhos', storeSlug: 'transguarulhense', label: 'Guarulhos',
    address: 'Av. Transguarulhense, 89, Jd. Teresópolis, Guarulhos - SP, 07082-055',
    phone: '', whatsapp: '5511992493511',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.4543, lng: -46.5333 }
  },

  // ── ITAPEVA ───────────────────────────────────────────────────────────────
  {
    id: 'itapeva-1',
    name: 'Rede Construir Itapeva', city: 'Itapeva',
    slug: 'itapeva', storeSlug: 'epaminondas', label: 'Itapeva',
    address: 'R. Epaminondas Ferreira Lobo, 307, Centro, Itapeva - SP, 18400-250',
    phone: '', whatsapp: '5515996219512',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.9826, lng: -48.8756 }
  },

  // ── ITATINGA ──────────────────────────────────────────────────────────────
  {
    id: 'itatinga-1',
    name: 'Rede Construir Itatinga', city: 'Itatinga',
    slug: 'itatinga', storeSlug: 'benedito-dias', label: 'Itatinga',
    address: 'R. Benedito Dias Almeida, 276, Centro, Itatinga - SP, 18690-000',
    phone: '(14)3848-9300', whatsapp: '5514998245511',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.1060, lng: -48.6131 }
  },

  // ── JACAREÍ ───────────────────────────────────────────────────────────────
  {
    id: 'jacarei-1',
    name: 'Rede Construir Jacareí', city: 'Jacareí',
    slug: 'jacarei', storeSlug: 'getulio-vargas', label: 'Jacareí',
    address: 'Avenida Getúlio Vargas, 1291, Pedregulho, Jacareí - SP, 12305-000',
    phone: '(12)3953-4088', whatsapp: '551239534088',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.2983, lng: -45.9657 }
  },

  // ── JOSÉ BONIFÁCIO ────────────────────────────────────────────────────────
  {
    id: 'josebonifacio-1',
    name: 'Rede Construir José Bonifácio', city: 'José Bonifácio',
    slug: 'jose-bonifacio', storeSlug: 'nove-de-julho', label: 'José Bonifácio',
    address: 'Av. Nove de Julho, 1151, Centro, José Bonifácio - SP, 15200-000',
    phone: '(17)3265-9340', whatsapp: '5517996474892',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -21.0535, lng: -49.6886 }
  },

  // ── LEME ──────────────────────────────────────────────────────────────────
  {
    id: 'leme-1',
    name: 'Depósito Nosso Lar Leme', city: 'Leme',
    slug: 'leme', storeSlug: 'jardim-juana', label: 'Leme',
    address: 'Av. João Arrais Seródio Filho, 960, Jardim Juana, Leme - SP, 13617-372',
    phone: '(19)3555-2471', whatsapp: '551935552471',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -22.1861, lng: -47.3906 }
  },

  // ── LIMEIRA ───────────────────────────────────────────────────────────────
  {
    id: 'limeira-1',
    name: 'Rede Construir Limeira', city: 'Limeira',
    slug: 'limeira', storeSlug: 'trajano-barros', label: 'Limeira',
    address: 'Rua Dr. Trajano de Barros Camargo, 394, Centro, Limeira - SP, 13480-200',
    phone: '(19)3495-1195', whatsapp: '5519998860158',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -22.5646, lng: -47.4014 }
  },

  // ── PARAIBUNA ─────────────────────────────────────────────────────────────
  {
    id: 'paraibuna-1',
    name: 'Depósito Fonseca Paraibuna', city: 'Paraibuna',
    slug: 'paraibuna', storeSlug: 'centro', label: 'Paraibuna',
    address: 'Avenida Cel. Nabor N. Santos, 291, Centro, Paraibuna - SP, 12260-000',
    phone: '(12)3974-1051', whatsapp: '5512996688805', whatsappExtra: ['5512996331105', '5512996650130'],
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.3886, lng: -45.6625 }
  },

  // ── PINDAMONHANGABA ───────────────────────────────────────────────────────
  {
    id: 'pindamonhangaba-1',
    name: 'Rede Construir Pindamonhangaba', city: 'Pindamonhangaba',
    slug: 'pindamonhangaba', storeSlug: 'bosque-da-princesa', label: 'Pindamonhangaba',
    address: 'Rua Dr. Monteiro de Godoy, 244, Térreo, Bosque da Princesa, Pindamonhangaba - SP',
    phone: '(12)3527-5245 / 3527-5247', whatsapp: '5512991067535',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -22.9236, lng: -45.4619 }
  },

  // ── REGISTRO ──────────────────────────────────────────────────────────────
  {
    id: 'registro-1',
    name: 'Rede Construir Registro', city: 'Registro',
    slug: 'registro', storeSlug: 'franco-montoro', label: 'Registro',
    address: 'Avenida Governador Franco Montoro, 1414, Jd. São Paulo, Registro - SP, 11900-000',
    phone: '(13)3821-9023', whatsapp: '5513996381069',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -24.4916, lng: -47.8431 }
  },

  // ── SANTO ANDRÉ (2 lojas) ─────────────────────────────────────────────────
  {
    id: 'santoandre-1',
    name: 'Rede Construir Santo André', city: 'Santo André', neighborhood: 'Jd. Alzira Franco',
    slug: 'santo-andre', storeSlug: 'alzira-franco', label: 'Jd. Alzira Franco',
    address: 'Rua Bertioga, 664, Jardim Alzira Franco, Santo André - SP, 09290-330',
    phone: '(11)4472-8739', whatsapp: '5511974891920',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.6680, lng: -46.5310 }
  },
  {
    id: 'santoandre-2',
    name: 'Rede Construir Santo André', city: 'Santo André', neighborhood: 'Santa Terezinha',
    slug: 'santo-andre', storeSlug: 'santa-terezinha', label: 'Santa Terezinha',
    address: 'Av. Utinga, 17, Santa Terezinha, Santo André - SP, 09220-610',
    phone: '(11)4997-5399', whatsapp: '551149975399',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.6610, lng: -46.5400 }
  },

  // ── SÃO PAULO — por bairro (ordem alfabética) ─────────────────────────────
  {
    id: 'sp-cidade-carvalho',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Cidade de Carvalho',
    slug: 'sao-paulo', storeSlug: 'cidade-de-carvalho', label: 'Cidade de Carvalho',
    address: 'Rua Goiti, 60, Cidade de Carvalho, São Paulo - SP, 08220-280',
    phone: '(11)2041-4884', whatsapp: '5511981933854',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5380, lng: -46.4430 }
  },
  {
    id: 'sp-itaquera',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Itaquera',
    slug: 'sao-paulo', storeSlug: 'itaquera', label: 'Itaquera',
    address: 'Rua Dr. Aureliano Barreiros, 402, Itaquera, São Paulo - SP, 08210-450',
    phone: '(11)2205-5084 / (11)2205-7251', whatsapp: '5511940136885',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5430, lng: -46.4560 }
  },
  {
    id: 'sp-jacana',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Jaçanã',
    slug: 'sao-paulo', storeSlug: 'jacana', label: 'Jaçanã',
    address: 'Av. Antonelo da Messina, 712, Jaçanã, São Paulo - SP, 02318-000',
    phone: '(11)2243-4438', whatsapp: '5511942494562',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.4660, lng: -46.5970 }
  },
  {
    id: 'sp-jardim-camargo-novo',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Jardim Camargo Novo',
    slug: 'sao-paulo', storeSlug: 'jardim-camargo-novo', label: 'Jardim Camargo Novo',
    address: 'Rua Louro-Rosa, 47, Jardim Camargo Novo, São Paulo - SP, 08141-670',
    phone: '(11)2568-4000', whatsapp: '5511964155943',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5020, lng: -46.4150 }
  },
  {
    id: 'sp-jardim-olga',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Jardim Olga',
    slug: 'sao-paulo', storeSlug: 'jardim-olga', label: 'Jardim Olga',
    address: 'Estrada Dom João Nery, 1300, Jardim Olga, São Paulo - SP, 08110-000',
    phone: '(11)2568-4000', whatsapp: '5511983080596',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5060, lng: -46.4300 }
  },
  {
    id: 'sp-parque-morumbi',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Parque do Morumbi',
    slug: 'sao-paulo', storeSlug: 'parque-do-morumbi', label: 'Parque do Morumbi',
    address: 'Rua Itapaiuna, 271/278, Parque do Morumbi, São Paulo - SP, 05707-000',
    phone: '', whatsapp: '5511973101207',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.6150, lng: -46.7300 }
  },
  {
    id: 'sp-santa-efigenia-1',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Santa Efigênia',
    slug: 'sao-paulo', storeSlug: 'santa-efigenia-1', label: 'Santa Efigênia (Loja 1)',
    address: 'Rua do Triunfo, 120, Santa Efigênia, São Paulo - SP, 01212-010',
    phone: '(11)3361-3933', whatsapp: '5511953697127',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5380, lng: -46.6380 }
  },
  {
    id: 'sp-santa-efigenia-2',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Santa Efigênia',
    slug: 'sao-paulo', storeSlug: 'santa-efigenia-2', label: 'Santa Efigênia (Loja 2)',
    address: 'Av. Casper Libero, 363, Santa Efigênia, São Paulo - SP, 01033-903',
    phone: '', whatsapp: '5511953697127',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5350, lng: -46.6360 }
  },
  {
    id: 'sp-vila-maria-1',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Vila Maria',
    slug: 'sao-paulo', storeSlug: 'vila-maria-1', label: 'Vila Maria (Loja 1)',
    address: 'Av. das Cerejeiras, 2397, Vila Maria, São Paulo - SP, 02124-002',
    phone: '', whatsapp: '5511945172934',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5010, lng: -46.5870 }
  },
  {
    id: 'sp-vila-maria-2',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Vila Maria',
    slug: 'sao-paulo', storeSlug: 'vila-maria-2', label: 'Vila Maria (Loja 2)',
    address: 'Av. Alberto Byington, 2600, Vila Maria, São Paulo - SP, 02127-002',
    phone: '(11)2983-1316', whatsapp: '5511976799551',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5020, lng: -46.5900 }
  },
  {
    id: 'sp-vila-olimpia',
    name: 'Rede Construir São Paulo', city: 'São Paulo', neighborhood: 'Vila Olímpia',
    slug: 'sao-paulo', storeSlug: 'vila-olimpia', label: 'Vila Olímpia',
    address: 'Rua Ramos Batista, 193, Vila Olímpia, São Paulo - SP, 04552-020',
    phone: '(11)3849-1222', whatsapp: '5511961696075',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5970, lng: -46.6860 }
  },

  // ── SÃO ROQUE ─────────────────────────────────────────────────────────────
  {
    id: 'saoroque-1',
    name: 'Rede Construir São Roque', city: 'São Roque',
    slug: 'sao-roque', storeSlug: 'sao-luiz', label: 'São Roque',
    address: 'Av. São Luiz, 680, Taboão, São Roque - SP, 18135-150',
    phone: '(11)4784-7171', whatsapp: '5511965962118',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.5269, lng: -47.1359 }
  },

  // ── SÃO SEBASTIÃO (nova cidade) ───────────────────────────────────────────
  {
    id: 'saosebastiao-1',
    name: 'Rede Construir São Sebastião', city: 'São Sebastião',
    slug: 'sao-sebastiao', storeSlug: 'boicucanga', label: 'São Sebastião',
    address: 'Estrada do Cascalho, 1427, Boiçucanga, São Sebastião - SP, 11618-342',
    phone: '12-3865-1491', whatsapp: '5512992488014',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.7860, lng: -45.6320 }
  },

  // ── SERTÃOZINHO (2 lojas) ─────────────────────────────────────────────────
  {
    id: 'sertaozinho-1',
    name: 'Rede Construir Sertãozinho', city: 'Sertãozinho', neighborhood: 'Jardim Diamante',
    slug: 'sertaozinho', storeSlug: 'egisto-sicchieri', label: 'Jardim Diamante',
    address: 'Avenida Egisto Sicchieri, 909, Jardim Diamante, Sertãozinho - SP, 14177-100',
    phone: '', whatsapp: '5516991872142',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -21.1378, lng: -47.9903 }
  },
  {
    id: 'sertaozinho-2',
    name: 'Rede Construir Sertãozinho', city: 'Sertãozinho', neighborhood: 'Jardim Imperial',
    slug: 'sertaozinho', storeSlug: 'amancio-lopes', label: 'Jardim Imperial',
    address: 'Marginal Amâncio Lopes, 363, Jardim Imperial, Sertãozinho - SP, 14164-120',
    phone: '', whatsapp: '5516991872142',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -21.1410, lng: -47.9850 }
  },

  // ── TATUÍ ─────────────────────────────────────────────────────────────────
  {
    id: 'tatui-1',
    name: 'Rede Construir Tatuí', city: 'Tatuí',
    slug: 'tatui', storeSlug: 'sete-de-setembro', label: 'Tatuí',
    address: 'Rua Sete de Setembro, 123, Dr. Laurindo, Tatuí - SP, 18271-590',
    phone: '(15)3246-8500 / (15)3322-3200', whatsapp: '551532468500',
    hours: defaultHours, services: defaultServices, specialties: defaultSpecialties,
    social: {}, coordinates: { lat: -23.3564, lng: -47.8542 }
  },

];

export const regions = [
  { value: 'all', label: 'Todas as Cidades' },
  { value: 'capital', label: 'Capital' },
  { value: 'grande-sao-paulo', label: 'Grande São Paulo' },
  { value: 'interior', label: 'Interior' },
  { value: 'litoral', label: 'Litoral' }
];

export function getCitiesWithStoreCount() {
  const cityMap = new Map<string, { city: string; slug: string; count: number }>();
  stores.forEach(store => {
    if (store.comingSoon) return;
    const existing = cityMap.get(store.slug);
    if (existing) {
      existing.count += 1;
    } else {
      cityMap.set(store.slug, { city: store.city, slug: store.slug, count: 1 });
    }
  });
  return Array.from(cityMap.values()).sort((a, b) => a.city.localeCompare(b.city, 'pt-BR'));
}

export function getStoresBySlug(citySlug: string): Store[] {
  return stores
    .filter(s => s.slug === citySlug && !s.comingSoon)
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));
}

export function getStoreByStoreSlug(citySlug: string, storeSlug: string): Store | undefined {
  return stores.find(s => s.slug === citySlug && s.storeSlug === storeSlug);
}

export function isMultiStore(citySlug: string): boolean {
  return getStoresBySlug(citySlug).length > 1;
}
