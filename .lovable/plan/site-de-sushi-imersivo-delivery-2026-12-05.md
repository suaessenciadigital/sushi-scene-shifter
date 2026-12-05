# Site de Sushi Imersivo + Delivery

## Visão geral
Site com uma abertura cinematográfica em tela cheia e, abaixo, um sistema de delivery de sushi comum (cardápio, carrinho e finalização do pedido).

## Abertura (hero) imersiva
- Tela cheia com fundo em gradiente animado, luz suave e leve granulado de filme.
- Peças de sushi e condimentos (hashi, wasabi, gengibre, shoyu, gergelim, folhas de nori, gotas) flutuando em camadas de profundidade, girando devagar e reagindo ao movimento do mouse (efeito parallax).
- 4 combos selecionáveis por botões/miniaturas:
  1. Combo Salmão — tons laranja/coral
  2. Combo Atum Imperial — vermelho profundo/vinho
  3. Combo Vegetariano — verde/pepino/abacate
  4. Combo Premium Dourado — preto e dourado
- Ao clicar num combo, tudo muda com transição suave: cores do fundo, cor dos textos, título e descrição, preço, imagem central do combo e o conjunto de peças e condimentos flutuantes.
- Botão "Pedir este combo" que adiciona ao carrinho.

## Restante do site (delivery convencional)
- Cabeçalho fixo com logo, links e ícone do carrinho com contador.
- Cardápio com categorias (Combos, Sashimi, Nigiri, Uramaki, Temaki, Hot Rolls, Bebidas, Sobremesas) em abas.
- Cartões de produto com foto, descrição, preço e botão adicionar.
- Carrinho lateral: alterar quantidade, remover, subtotal, taxa de entrega, total.
- Finalização: nome, telefone, endereço, forma de pagamento (Pix, cartão na entrega, dinheiro) e confirmação do pedido.
- Seções: como funciona, área de entrega/horários, depoimentos e rodapé.

## Conteúdo
Nome do restaurante, preços e textos serão fictícios (ex.: "Kaizen Sushi") até você enviar os reais. Imagens das peças e combos serão geradas.

## Detalhes técnicos
- TanStack Start; rota `/` com hero + seções; carrinho em estado do cliente (contexto React) persistido no navegador.
- Animações com framer-motion: `AnimatePresence` para troca de combo, camadas flutuantes com keyframes e parallax pelo mouse.
- Cada combo define um tema (tokens oklch) aplicado via variáveis CSS no container do hero.
- Imagens PNG com fundo transparente geradas para peças, condimentos e combos.
- Pedido nesta primeira versão é confirmado na tela (sem salvar em banco).

## Ideias opcionais
- Salvar pedidos no Lovable Cloud com painel do restaurante.
- Envio do pedido pelo WhatsApp.
