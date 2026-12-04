# Lofi-tify

Um site de música de uma página só, para ouvir lofi e breakcore enquanto você estuda ou trabalha.

Fizemos este site para o projeto final do 4º bimestre de **Autoria Web** (professora Priscilla Suene).

## Sobre o projeto

Nossa ideia foi fazer um player simples, sem muita coisa na tela. Separamos as músicas por gênero e deixamos os botões principais sempre na parte de baixo.

Pensamos o site para estudantes e para quem gosta de ter uma música de fundo para se concentrar.

**O que dá para fazer no site**
- Escolher as músicas em três abas: **Todas**, **Lofi** e **Breakcore**
- Ver a música que está tocando, com capa, título, artista e álbum
- Dar play e pause, voltar e passar para a próxima
- Clicar na barra de progresso para mudar o ponto da música e na barra de volume para ajustar o som (a porcentagem aparece quando o mouse passa por cima)
- Ligar o **shuffle** (modo aleatório)
- Usar o **loop** em três modos: desligado, repetir todas e repetir uma música
- Ver a duração de cada música na lista
- Ler uma saudação que muda conforme a hora (bom dia, boa tarde, boa noite)
- Escolher as músicas pelo teclado, com Tab e Enter

## Tecnologias

- **HTML**, com tags semânticas (`aside`, `main`, `section`, `footer`) e um `<template>` para os cards das músicas
- **CSS**, com Grid, Flexbox, variáveis e o efeito de vidro fosco (`backdrop-filter`)
- **JavaScript** puro, sem bibliotecas
- Fonte **Poppins**, do Google Fonts

## Pastas do projeto

```
Lofi-tify/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── Ui/               (logo e ícones)
│   └── Song Covers/
│       ├── Lo-fi/
│       └── Breakcore/
├── audio/
│   ├── Lo-fi/
│   └── Breakcore/
└── README.md
```

## Como usar

1. Abra o site e escolha uma aba (Todas, Lofi ou Breakcore).
2. Clique numa música da lista para tocar.
3. Use os botões da barra de baixo para pausar, voltar ou avançar. Dá para clicar nas barras para mudar o ponto da música ou o volume.
4. Na barra lateral, o botão de shuffle liga o modo aleatório, e o botão de loop troca entre desligado, repetir todas e repetir uma música.

Para adicionar uma música, é só colocar o áudio e a capa nas pastas e acrescentar uma linha no array `musicas`, no arquivo `js/script.js`.

## Links

- Site publicado: https://anno-yance.github.io/Lofi-tify/
- Repositório: https://github.com/Anno-yance/Lofi-tify

## Integrantes e créditos

**Integrantes:** Pedro Barbosa e Kaiky Bhernarddo

**Músicas e capas**, que pertencem aos artistas e estão aqui só para fins educacionais:

| Música | Artista | Álbum | Gênero |
|---|---|---|---|
| Call me | 90sFlav | — | Lofi |
| Mortified | L.Dre | — | Lofi |
| Steven Universe | L.Dre | — | Lofi |
| Sweetly | Lord Kael | — | Lofi |
| Anyone can find love (except you) | hkmori | Unrequited Love (2022) | Breakcore |
| Divine Intervention | Heaven Pierce Her | Ultrakill: Infinite Hyperdeath | Breakcore |
| The Death of God's Will | Heaven Pierce Her | ULTRAKILL: IMPERFECT HATRED | Breakcore |
| WAR | Heaven Pierce Her | ULTRAKILL: PANDEMONIUM/WAR | Breakcore |

**Fonte:** Poppins, via Google Fonts.

**Ícones e logo:** pasta `img/Ui`.
