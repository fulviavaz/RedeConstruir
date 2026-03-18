export interface Store {
  id: string;
  name: string;
  city: string;
  slug: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  services: string[];
  specialties: string[];
  social: {
    facebook?: string;
    instagram?: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const stores: Store[] = [
  {
    id: '1',
    name: 'Rede Construir Campinas',
    city: 'Campinas',
    slug: 'campinas',
    address: 'Av. José de Souza Campos, 1450 - Cambuí, Campinas - SP, 13025-320',
    phone: '(19) 3251-4000',
    whatsapp: '5519932514000',
    hours: 'Segunda a Sexta: 7h às 18h | Sábado: 7h às 13h',
    services: ['Entrega em domicílio', 'Orçamento online', 'Parcelamento facilitado', 'Consultoria técnica'],
    specialties: ['Materiais hidráulicos', 'Tintas e revestimentos', 'Ferramentas profissionais', 'Elétrica'],
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com'
    },
    coordinates: { lat: -22.9035, lng: -47.0616 }
  },
  {
    id: '2',
    name: 'Rede Construir Ribeirão Preto',
    city: 'Ribeirão Preto',
    slug: 'ribeirao-preto',
    address: 'Av. Presidente Vargas, 2121 - Jardim América, Ribeirão Preto - SP, 14020-260',
    phone: '(16) 3627-3000',
    whatsapp: '5516362730000',
    hours: 'Segunda a Sexta: 7h às 18h | Sábado: 7h às 14h',
    services: ['Entrega expressa', 'Projeto arquitetônico', 'Programa de fidelidade', 'Assistência técnica'],
    specialties: ['Pisos e porcelanatos', 'Materiais para piscina', 'Acabamentos premium', 'Iluminação'],
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com'
    },
    coordinates: { lat: -21.1775, lng: -47.8103 }
  },
  {
    id: '3',
    name: 'Rede Construir Sorocaba',
    city: 'Sorocaba',
    slug: 'sorocaba',
    address: 'Rua Comendador Oetterer, 850 - Jardim Paulistano, Sorocaba - SP, 18085-020',
    phone: '(15) 3231-8500',
    whatsapp: '5515323185000',
    hours: 'Segunda a Sexta: 7h30 às 18h | Sábado: 8h às 13h',
    services: ['Locação de equipamentos', 'Corte de materiais', 'Entrega programada', 'Central de atendimento'],
    specialties: ['Cimento e argamassa', 'Madeiras e MDF', 'Ferragens', 'Hidráulica industrial'],
    social: {
      instagram: 'https://instagram.com'
    },
    coordinates: { lat: -23.5015, lng: -47.4526 }
  },
  {
    id: '4',
    name: 'Rede Construir Santos',
    city: 'Santos',
    slug: 'santos',
    address: 'Av. Ana Costa, 555 - Gonzaga, Santos - SP, 11060-001',
    phone: '(13) 3284-7000',
    whatsapp: '5513328470000',
    hours: 'Segunda a Sexta: 8h às 18h | Sábado: 8h às 12h',
    services: ['Vendas corporativas', 'Delivery express', 'Cartão próprio', 'Suporte técnico'],
    specialties: ['Materiais náuticos', 'Impermeabilização', 'Esquadrias', 'Revestimentos externos'],
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com'
    },
    coordinates: { lat: -23.9618, lng: -46.3322 }
  },
  {
    id: '5',
    name: 'Rede Construir São José dos Campos',
    city: 'São José dos Campos',
    slug: 'sao-jose-dos-campos',
    address: 'Av. Nove de Julho, 3000 - Jardim Aquarius, São José dos Campos - SP, 12246-000',
    phone: '(12) 3923-1500',
    whatsapp: '5512392315000',
    hours: 'Segunda a Sexta: 7h às 18h | Sábado: 7h às 15h',
    services: ['Loja virtual integrada', 'Click & Retire', 'Parcelamento exclusivo', 'Treinamentos'],
    specialties: ['Automação residencial', 'Energia solar', 'Sistemas de segurança', 'Smart home'],
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com'
    },
    coordinates: { lat: -23.1790, lng: -45.8872 }
  },
  {
    id: '6',
    name: 'Rede Construir Piracicaba',
    city: 'Piracicaba',
    slug: 'piracicaba',
    address: 'Rua Governador Pedro de Toledo, 1800 - Centro, Piracicaba - SP, 13400-000',
    phone: '(19) 3433-2000',
    whatsapp: '5519343320000',
    hours: 'Segunda a Sexta: 7h às 18h | Sábado: 7h às 13h',
    services: ['Entrega agendada', 'Programa de pontos', 'Consultoria gratuita', 'Venda por atacado'],
    specialties: ['Materiais agrícolas', 'Irrigação', 'Construção rural', 'Ferramentas pesadas'],
    social: {
      instagram: 'https://instagram.com'
    },
    coordinates: { lat: -22.7253, lng: -47.6492 }
  }
];

export const regions = [
  { value: 'all', label: 'Todas as Regiões' },
  { value: 'capital', label: 'Grande São Paulo' },
  { value: 'interior', label: 'Interior' },
  { value: 'litoral', label: 'Litoral' }
];

export function getCitiesWithStoreCount() {
  const cityMap = new Map<string, { city: string; slug: string; count: number }>();
  
  stores.forEach(store => {
    const existing = cityMap.get(store.slug);
    if (existing) {
      existing.count += 1;
    } else {
      cityMap.set(store.slug, {
        city: store.city,
        slug: store.slug,
        count: 1
      });
    }
  });
  
  return Array.from(cityMap.values());
}

export function getStoreBySlug(citySlug: string): Store | undefined {
  return stores.find(store => store.slug === citySlug);
}
