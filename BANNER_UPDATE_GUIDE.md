# 📋 Guia de Atualização do Banner Promocional

## Como Atualizar o Banner Mensal

O banner promocional da página principal está localizado no arquivo `/src/app/pages/Home.tsx` e é atualizado mensalmente para exibir promoções e campanhas especiais.

### Passo 1: Preparar a Nova Imagem

1. Prepare a imagem do banner promocional (formato recomendado: PNG ou JPG)
2. Dimensões recomendadas: **1440px x 400-600px** (proporção 16:9 ou similar)
3. Certifique-se de que a imagem está otimizada para web (< 500KB)

### Passo 2: Substituir a Imagem

1. Abra o arquivo: `/src/app/pages/Home.tsx`

2. Localize a linha de importação do banner (linha ~17):
```typescript
import bannerImage from 'figma:asset/3289bf8d836c47d7146b8a7c0d06a6b0c86a399e.png';
```

3. Substitua o hash da imagem atual pelo hash da nova imagem:
```typescript
import bannerImage from 'figma:asset/SEU_NOVO_HASH_AQUI.png';
```

### Passo 3: Atualizar o Texto do Badge (Opcional)

Se desejar alterar o texto "Promoção do Mês", localize o seguinte código (aproximadamente linha ~123):

```typescript
<motion.div
  className="absolute top-4 right-4 bg-[#FFC400] text-[#0A3D91] px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg"
>
  <Sparkles className="w-4 h-4" />
  Promoção do Mês {/* ← Altere aqui */}
</motion.div>
```

### Exemplos de Textos para o Badge:
- "Promoção de Janeiro"
- "Super Oferta"
- "Campanha de Verão"
- "Black Friday"
- "Basicão da Construção"

### Passo 4: Verificar o Resultado

1. Salve o arquivo
2. Aguarde o hot-reload automático
3. Verifique se o banner está sendo exibido corretamente
4. Teste a responsividade em diferentes tamanhos de tela

## 🎨 Especificações Técnicas do Banner

### Características Visuais:
- **Bordas arredondadas**: 2xl (16px)
- **Sombra**: Extra grande (shadow-2xl)
- **Animação hover**: Escala de 1.02 (zoom suave)
- **Badge flutuante**: Canto superior direito com ícone Sparkles

### Cores Oficiais:
- **Azul Principal**: `#0A3D91`
- **Amarelo Destaque**: `#FFC400`
- **Branco**: `#FFFFFF`

### Responsividade:
- **Desktop (1440px+)**: Banner completo
- **Tablet (768px - 1439px)**: Banner ajustado proporcionalmente
- **Mobile (< 768px)**: Banner em largura total com altura ajustada

## 📝 Checklist de Atualização

- [ ] Nova imagem preparada e otimizada
- [ ] Dimensões corretas (1440px largura recomendada)
- [ ] Hash da imagem atualizado no código
- [ ] Texto do badge atualizado (se necessário)
- [ ] Arquivo salvo
- [ ] Verificação visual no navegador
- [ ] Teste de responsividade
- [ ] Verificação de performance (tempo de carregamento)

## 🚨 Importante

- **Sempre mantenha backup** da imagem anterior antes de substituir
- **Teste em diferentes navegadores** (Chrome, Firefox, Safari)
- **Verifique o tempo de carregamento** - imagens muito pesadas podem impactar a performance
- **Mantenha a consistência visual** com as cores da marca (azul #0A3D91 e amarelo #FFC400)

## 💡 Dicas de Design

1. **Contraste**: Certifique-se de que textos na imagem tenham bom contraste
2. **Call-to-Action**: Inclua elementos visuais que direcionem o olhar
3. **Marca**: Sempre inclua elementos visuais da Rede Construir
4. **Legibilidade**: Fontes grandes e claras para facilitar a leitura
5. **Mobile First**: Teste sempre em dispositivos móveis primeiro

## 📞 Suporte

Em caso de dúvidas ou problemas durante a atualização, entre em contato com a equipe de desenvolvimento.
