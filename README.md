# 🏗️ Rede Construir - Site Institucional

Site institucional premium da Rede Construir, maior rede de lojas associadas de materiais de construção do Brasil.

## ✨ Características Premium

### 🎨 Design Moderno
- Interface corporativa e tecnológica
- Animações suaves e microinterações
- Efeitos de parallax e partículas flutuantes
- Cursor glow personalizado (desktop)
- Transições page premium

### 🎯 Funcionalidades

#### Página Principal (`/`)
- **Hero Section** com banner promocional atualizado mensalmente
- **Estatísticas Animadas** com contadores dinâmicos
- **Benefícios** com 6 cards interativos
- **Timeline "Como Funciona"** com 4 etapas
- **Depoimentos** em slider automático
- **CTA Final** com animações premium

#### Página de Lojas (`/lojas/sao-paulo`)
- Listagem de cidades com lojas associadas
- Busca em tempo real
- Filtro por região
- Grid responsivo 3x2x1
- Estado vazio customizado

#### Página Individual da Loja (`/lojas/sao-paulo/:cidade`)
- Informações completas da loja
- Mapa de localização
- Botões de ação (WhatsApp, Traçar Rota)
- Cards informativos (horário, serviços, especialidades)
- Redes sociais integradas

### 🎨 Sistema de Cores

```css
--azul-principal: #0A3D91
--amarelo-destaque: #FFC400
--branco: #FFFFFF
--cinza-claro: #F8FAFC
```

### 📱 Responsividade Completa

- **Desktop**: 1440px+ (layout completo)
- **Tablet**: 768px - 1439px (2 colunas)
- **Mobile**: < 768px (1 coluna, stack vertical)

### ⚡ Animações

- Fade-in + slide-up na entrada
- Hover effects com lift (elevação)
- Partículas flutuantes no hero
- Contadores numéricos animados
- Timeline progressiva
- Slider de depoimentos automático
- Scroll to top com bounce
- Cursor glow em desktop

### 🧩 Componentes Reutilizáveis

- `Button` - Botão com 2 variantes (primary/secondary)
- `BenefitCard` - Card de benefício com ícone
- `TestimonialCard` - Card de depoimento
- `TimelineStep` - Passo da timeline
- `AnimatedCounter` - Contador animado
- `StatCard` - Card de estatística
- `CityCard` - Card de cidade
- `StoreInfoCard` - Card de informação da loja
- `Breadcrumb` - Navegação contextual
- `SearchBar` - Barra de busca
- `ScrollToTop` - Botão voltar ao topo
- `CursorGlow` - Efeito de cursor premium

## 🚀 Tecnologias Utilizadas

- **React** - Framework JavaScript
- **TypeScript** - Tipagem estática
- **React Router** - Navegação entre páginas
- **Motion (Framer Motion)** - Animações premium
- **Tailwind CSS v4** - Estilização utilitária
- **React Slick** - Slider de depoimentos
- **Lucide React** - Ícones modernos

## 📦 Estrutura do Projeto

```
src/
├── app/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── BenefitCard.tsx
│   │   ├── TestimonialCard.tsx
│   │   ├── TimelineStep.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── StatCard.tsx
│   │   ├── CityCard.tsx
│   │   ├── StoreInfoCard.tsx
│   │   ├── Breadcrumb.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── CursorGlow.tsx
│   ├── pages/               # Páginas do site
│   │   ├── Home.tsx
│   │   ├── StoresListPage.tsx
│   │   └── StoreDetailPage.tsx
│   ├── data/                # Dados mock
│   │   └── stores.ts
│   ├── Layout.tsx           # Layout principal
│   ├── routes.tsx           # Configuração de rotas
│   └── App.tsx              # Componente raiz
├── styles/
│   ├── theme.css            # Estilos globais e tema
│   └── fonts.css            # Importação de fontes
└── imports/                 # Assets importados
```

## 🎯 Guias de Uso

### Como Atualizar o Banner Mensal

Consulte o arquivo `BANNER_UPDATE_GUIDE.md` para instruções detalhadas sobre como atualizar o banner promocional da página principal.

### Como Adicionar uma Nova Loja

1. Abra `/src/app/data/stores.ts`
2. Adicione um novo objeto ao array `stores`:

```typescript
{
  id: '7',
  name: 'Rede Construir Nova Cidade',
  city: 'Nova Cidade',
  slug: 'nova-cidade',
  address: 'Endereço completo',
  phone: '(XX) XXXX-XXXX',
  whatsapp: '55XXXXXXXXXXX',
  hours: 'Horário de funcionamento',
  services: ['Serviço 1', 'Serviço 2'],
  specialties: ['Especialidade 1', 'Especialidade 2'],
  social: {
    facebook: 'URL',
    instagram: 'URL'
  },
  coordinates: { lat: -00.0000, lng: -00.0000 }
}
```

### Como Alterar as Cores do Tema

Edite as variáveis CSS em `/src/styles/theme.css`:

```css
:root {
  --color-primary: #0A3D91;    /* Azul principal */
  --color-accent: #FFC400;      /* Amarelo destaque */
}
```

## 🔧 Customização

### Alterando Textos

Todos os textos estão diretamente nos componentes para facilitar a edição:
- Títulos e descrições: `/src/app/pages/Home.tsx`
- Informações de contato: `/src/app/components/Footer.tsx`
- Menu de navegação: `/src/app/components/Header.tsx`

### Ajustando Animações

As animações estão configuradas com Motion (Framer Motion):
- **Duração padrão**: 200-300ms
- **Easing**: ease-in-out / ease-out
- **Delays**: Sequenciais (index * 0.05 a 0.15)

Para ajustar, modifique os valores em `transition` nos componentes.

## 📊 Performance

- Lazy loading de imagens
- Animações otimizadas com GPU
- Scroll behavior: smooth
- Componentes modulares
- Code splitting por rota

## 🎨 Microinterações

- Hover lift em cards (elevação 6-12px)
- Scale effects (1.02-1.05)
- Rotate animations em ícones
- Gradient overlays
- Border transitions
- Glow effects
- Particle animations

## 📝 Boas Práticas

1. **Sempre mantenha backup** antes de fazer alterações
2. **Teste em múltiplos navegadores** (Chrome, Firefox, Safari, Edge)
3. **Verifique a responsividade** em diferentes dispositivos
4. **Otimize imagens** antes de fazer upload (< 500KB)
5. **Use as cores oficiais** da marca (#0A3D91 e #FFC400)
6. **Mantenha consistência** visual e de UX

## 🆘 Suporte

Para dúvidas ou problemas:
- Consulte a documentação inline nos componentes
- Verifique o arquivo `BANNER_UPDATE_GUIDE.md`
- Entre em contato com a equipe de desenvolvimento

## 📄 Licença

© 2026 Rede Construir. Todos os direitos reservados.
