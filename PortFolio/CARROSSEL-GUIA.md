# 🎠 CARROSSEL DE IMAGENS - GUIA COMPLETO

## ✨ O Que Foi Implementado

Cada card do portfólio agora tem um **carrossel interativo de imagens** com as seguintes funcionalidades:

### ✅ Funcionalidades

1. **Navegação Manual**
   - ❮ Botão anterior
   - ❯ Botão próximo
   - Pontos indicadores clicáveis na base

2. **Auto-play**
   - Ao passar o mouse, inicia o auto-play
   - Muda de imagem a cada **4 segundos**
   - Pára quando sair do mouse

3. **Indicadores Visuais**
   - Contador "1/2" indicando qual slide está visível
   - Pontos (bullets) para selecionar slides
   - Transição suave entre imagens

4. **Responsividade**
   - Desktop: Botões aparecem no hover
   - Mobile: Botões sempre visíveis
   - Imagens adaptam automaticamente

---

## 📁 Arquivos Novos/Modificados

### Criados:
```
✅ styles/carousel.css        - Estilos do carrossel
✅ js/carousel.js             - Lógica JavaScript
```

### Modificados:
```
✅ index.html                 - Estrutura dos carrosséis + script
✅ styles/portfolio.css       - Removida classe .portfolio-image
```

---

## 🎨 Como Funciona Visualmente

```
┌─────────────────────────────────────┐
│                                     │
│     ❮  [IMAGEM COM ZOOM]  ❯         │
│                                     │
│         ● ● (Indicadores)           │
│              1/2 (Contador)         │
│                                     │
└─────────────────────────────────────┘
Título do Projeto
Descrição...
```

---

## 🖼️ Estrutura HTML do Carrossel

```html
<div class="pcard">
  <!-- CARROSSEL -->
  <div class="portfolio-carousel">
    <!-- Container das imagens -->
    <div class="carousel-container">
      <!-- Slide 1 (ativo por padrão) -->
      <div class="carousel-slide active">
        <img src="assets/images/portfolio/cliente/img1.png" alt="...">
      </div>
      <!-- Slide 2 -->
      <div class="carousel-slide">
        <img src="assets/images/portfolio/cliente/img2.png" alt="...">
      </div>
    </div>

    <!-- Botões de navegação -->
    <button class="carousel-btn carousel-prev" onclick="moveSlide(this, -1)">❮</button>
    <button class="carousel-btn carousel-next" onclick="moveSlide(this, 1)">❯</button>

    <!-- Indicadores de slide -->
    <div class="carousel-indicators">
      <span class="indicator active" onclick="currentSlide(this, 0)"></span>
      <span class="indicator" onclick="currentSlide(this, 1)"></span>
    </div>

    <!-- Contador -->
    <div class="carousel-counter">
      <span>1</span>/<span>2</span>
    </div>
  </div>

  <!-- CONTEÚDO DO CARD -->
  <div class="pcard-tag">Categoria · Tipo</div>
  <h3>Nome do Cliente</h3>
  <p>Descrição...</p>
  <div class="pcard-footer">Segmento: <span>Categoria</span></div>
</div>
```

---

## 🎯 Funções JavaScript

### `moveSlide(button, direction)`
Navega entre slides ao clicar nos botões.
```javascript
// Vai para o slide anterior
moveSlide(button, -1)

// Vai para o slide próximo
moveSlide(button, 1)
```

### `currentSlide(indicator, index)`
Vai diretamente para um slide específico ao clicar em um ponto.
```javascript
// Vai para o slide 0
currentSlide(indicator, 0)

// Vai para o slide 1
currentSlide(indicator, 1)
```

### `showSlide(carousel, index)`
Mostra um slide específico e atualiza indicadores.

### `startAutoPlay(carousel)`
Inicia o auto-play quando o mouse entra.

### `stopAutoPlay(carousel)`
Para o auto-play quando o mouse sai.

---

## 💻 Mapeamento de Imagens por Cliente

| Cliente | Slide 1 | Slide 2 |
|---------|---------|---------|
| Dra. Marina | Container.png | Container-1.png |
| Arte no Cuidar | Container.png | Container-1.png |
| Dra. Sandra Helena | Container.png | Container-1.png |
| SOS Energia Solar | Mask Group.png | 0e607214bd6c... |
| Tile Pro Services | Container.png | Container-1.png |
| Fios.com | Container.png | Container-1.png |
| Massarioli Veículos | (Tile Pro) Container.png | (Tile Pro) Container-1.png |
| Beatriz Soares | (Dra. Marina) Container-1.png | (Dra. Marina) 3d890f73b... |
| Dra. Sandra ID Visual | (Sandra) Container-1.png | (Sandra) Container.png |

---

## 🔧 Como Adicionar Mais Imagens ao Carrossel

### Passo 1: Identificar o slide a modificar
Abra `index.html` e procure pelo card do cliente.

### Passo 2: Adicionar novo slide
```html
<!-- Existente: 2 slides -->
<div class="carousel-slide active">
  <img src="assets/images/portfolio/cliente/img1.png" alt="...">
</div>
<div class="carousel-slide">
  <img src="assets/images/portfolio/cliente/img2.png" alt="...">
</div>

<!-- Novo: Adicione um 3º slide -->
<div class="carousel-slide">
  <img src="assets/images/portfolio/cliente/img3.png" alt="...">
</div>
```

### Passo 3: Adicionar indicador
```html
<!-- Existente -->
<div class="carousel-indicators">
  <span class="indicator active" onclick="currentSlide(this, 0)"></span>
  <span class="indicator" onclick="currentSlide(this, 1)"></span>
  <!-- Novo: Adicione para o 3º slide -->
  <span class="indicator" onclick="currentSlide(this, 2)"></span>
</div>
```

### Passo 4: Atualizar contador
```html
<!-- Mude de 2 para 3 -->
<div class="carousel-counter"><span>1</span>/<span>3</span></div>
```

---

## 🎨 Customização CSS

### Velocidade do Auto-play
Em `js/carousel.js`, linha ~76:
```javascript
setInterval(() => {
  // ...
}, 4000); // ← Mude este número (em milissegundos)
// 4000 = 4 segundos
// 3000 = 3 segundos
// 5000 = 5 segundos
```

### Duração da Transição
Em `styles/carousel.css`, linha ~35:
```css
.carousel-slide {
  transition: opacity 0.6s ease-in-out; /* ← Mude aqui */
}
```

### Cor dos Botões
Em `styles/carousel.css`, linha ~62:
```css
.carousel-btn {
  background: rgba(201, 169, 122, 0.8); /* ← Cor de fundo */
  color: #0e0c10; /* ← Cor do ícone */
}
```

---

## 📱 Comportamento por Dispositivo

### Desktop
- Botões ficam ocultos, aparecem no hover
- Auto-play ao passar mouse
- Indicadores ocultos, aparecem no hover
- Contador oculto, aparece no hover

### Tablet
- Similar ao desktop, mas mais espaçado
- Botões menores (32px)

### Mobile
- Botões **sempre visíveis** (28px)
- Contador **sempre visível**
- Mais fácil de usar com toque

---

## 🚀 Melhorias Futuras Sugeridas

- [ ] Suportar touch swipe (deslizar com dedo)
- [ ] Teclado: Setas esquerda/direita para navegar
- [ ] Modal/Lightbox ao clicar na imagem
- [ ] Lazy loading das imagens
- [ ] Contador com miniaturas
- [ ] Diferentes velocidades por cliente
- [ ] Pausa do auto-play ao clicar

---

## 📞 Dúvidas Frequentes

**P: As imagens não aparecem?**  
R: Verifique se o caminho da imagem em `src=` está correto e se o arquivo existe.

**P: O carrossel não funciona?**  
R: Verifique se `js/carousel.js` está sendo carregado. Abra F12 > Console para ver erros.

**P: Como adiciono mais de 2 imagens?**  
R: Siga o passo "Como Adicionar Mais Imagens ao Carrossel" acima.

**P: Posso mudar a velocidade do auto-play?**  
R: Sim! Edite o `setInterval` em `js/carousel.js` - mude o valor em ms.

---

## ✅ Checklist de Verificação

- [x] CSS do carrossel criado
- [x] JavaScript do carrossel criado
- [x] Todos os 9 cards com carrossel
- [x] Auto-play funcionando
- [x] Indicadores clicáveis
- [x] Contador de slides
- [x] Responsividade testada
- [x] Documentação completa

---

**🎉 Seu portfólio agora tem carrosseis profissionais!**

*Última atualização: 01/06/2026*
