// ===== musicas =====
// pra adicionar musica nova e so colocar mais uma linha aqui (com id diferente)
const musicas = [
    { id: 1, titulo: "Call me", artista: "90sFlav", album: "", genero: "lofi", capa: "img/Song Covers/Lo-fi/90sFlav - Call me.png", audio: "audio/Lo-fi/90sFlavCallMe.mp3", duracao: 0 },
    { id: 2, titulo: "Mortified", artista: "L.Dre", album: "", genero: "lofi", capa: "img/Song Covers/Lo-fi/Mortified.png", audio: "audio/Lo-fi/Mortified.mp3", duracao: 0 },
    { id: 3, titulo: "Steven Universe", artista: "L.Dre", album: "", genero: "lofi", capa: "img/Song Covers/Lo-fi/Steven Universe.png", audio: "audio/Lo-fi/Steven Universe.mp3", duracao: 0 },
    { id: 4, titulo: "Sweetly", artista: "Lord Kael", album: "", genero: "lofi", capa: "img/Song Covers/Lo-fi/Sweetly.png", audio: "audio/Lo-fi/Sweetly.mp3", duracao: 0 },
    { id: 5, titulo: "Anyone can find love (except you)", artista: "hkmori", album: "Unrequited Love (2022)", genero: "breakcore", capa: "img/Song Covers/Breakcore/acfley.jpg", audio: "audio/Breakcore/ACFLEY.mp3", duracao: 0 },
    { id: 6, titulo: "Divine Intervention", artista: "Heaven Pierce Her", album: "Ultrakill: Infinite Hyperdeath", genero: "breakcore", capa: "img/Song Covers/Breakcore/Divine Intervention.png", audio: "audio/Breakcore/Divine Intervention.mp3", duracao: 0 },
    { id: 7, titulo: "The Death of God's Will", artista: "Heaven Pierce Her", album: "ULTRAKILL: IMPERFECT HATRED", genero: "breakcore", capa: "img/Song Covers/Breakcore/TDOGW.jpg", audio: "audio/Breakcore/TDOGW.mp3", duracao: 0 },
    { id: 8, titulo: "WAR", artista: "Heaven Pierce Her", album: "ULTRAKILL: PANDEMONIUM/WAR", genero: "breakcore", capa: "img/Song Covers/Breakcore/War.jpg", audio: "audio/Breakcore/War.mp3", duracao: 0 }
];

const imgPlay = "img/Ui/Play.png";
const imgPause = "img/Ui/Pause.png";
const imgsLoop = ["img/Ui/Loop.png", "img/Ui/LoopEverything.png", "img/Ui/LoopSong.png"];
const textosLoop = ["Repetir: desligado", "Repetir: todas as músicas", "Repetir: uma música"];

// ===== variaveis do programa =====
const audio = new Audio();
let abaAtual = "todas"; // aba que ta aparecendo
let abaFila = "todas"; // aba de onde a musica que ta tocando saiu
let ordem = { todas: [], lofi: [], breakcore: [] }; // ids de cada aba, na ordem da tela
let filaTocando = []; // ids na ordem que vai tocar
let posicao = 0; // posicao da musica atual na filaTocando
let musicaAtual = null;
let tocando = false;
let embaralhar = false;
let modoLoop = 0; // 0 desligado, 1 todas, 2 uma musica

// ===== funcoes pequenas =====
function pegarMusica(id) {
    for (let i = 0; i < musicas.length; i++) {
        if (musicas[i].id === id) {
            return musicas[i];
        }
    }
}

function formatarTempo(segundos) {
    const total = Math.floor(segundos || 0);
    const minutos = Math.floor(total / 60);
    const resto = total % 60;
    return minutos + ":" + (resto < 10 ? "0" : "") + resto;
}

// artista · album (se nao tiver album mostra so o artista, ficava um "·" sobrando)
function textoInfo(musica) {
    if (musica.album) {
        return musica.artista + " · " + musica.album;
    }
    return musica.artista;
}

// ===== ordem das listas =====
function montarOrdem() {
    const abas = ["todas", "lofi", "breakcore"];
    abas.forEach(function(aba) {
        const lista = [];
        musicas.forEach(function(m) {
            if (aba === "todas" || m.genero === aba) {
                lista.push(m.id);
            }
        });
        ordem[aba] = lista;
    });
}

function montarFila() {
    filaTocando = ordem[abaFila].slice();

    if (embaralhar) {
        // isso embaralha a lista, ate aqui eu entendi, o resto nao mexe pfv
        for (let i = filaTocando.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = filaTocando[i];
            filaTocando[i] = filaTocando[j];
            filaTocando[j] = temp;
        }
        // a musica atual fica em primeiro (senao ela some da fila, descobri depois de 1 hora)
        if (musicaAtual) {
            const indice = filaTocando.indexOf(musicaAtual.id);
            if (indice !== -1) {
                filaTocando.splice(indice, 1);
                filaTocando.unshift(musicaAtual.id);
            }
        }
    }

    posicao = 0;
    if (musicaAtual && filaTocando.indexOf(musicaAtual.id) !== -1) {
        posicao = filaTocando.indexOf(musicaAtual.id);
    }
}

// ===== lista na tela =====
function desenharLista() {
    const lista = document.querySelector(".containerMusicas");
    const modelo = document.getElementById("modeloMusica");
    const ids = ordem[abaAtual];
    lista.innerHTML = "";

    ids.forEach(function(id, i) {
        const musica = pegarMusica(id);
        const card = modelo.content.firstElementChild.cloneNode(true);

        card.dataset.id = musica.id;
        card.querySelector(".trackNumber").textContent = i + 1;
        card.querySelector(".cover").src = musica.capa;
        card.querySelector(".nomeMusica").textContent = musica.titulo;
        card.querySelector(".infoMusica").textContent = textoInfo(musica);
        card.querySelector(".duracaoMusica").textContent = formatarTempo(musica.duracao);

        card.addEventListener("click", function() {
            escolherMusica(musica.id);
        });
        card.addEventListener("keydown", function(e) {
            if (e.key === "Enter") {
                escolherMusica(musica.id);
            }
        });

        lista.appendChild(card);
    });

    marcarMusicaAtual();
}

function marcarMusicaAtual() {
    document.querySelectorAll(".cardMusica").forEach(function(card) {
        const eAtual = musicaAtual && Number(card.dataset.id) === musicaAtual.id;
        card.classList.toggle("selecionada", Boolean(eAtual));
    });
}

// ===== player =====
function carregarMusica(musica) {
    musicaAtual = musica;
    audio.src = musica.audio;

    document.getElementById("capaGrande").src = musica.capa;
    document.querySelectorAll(".nomeMusicaPlayer").forEach(function(el) {
        el.textContent = musica.titulo;
    });
    document.querySelectorAll(".infoMusicaPlayer").forEach(function(el) {
        el.textContent = textoInfo(musica);
    });
    document.getElementById("tempoTocado").textContent = "0:00";
    document.getElementById("tempoMusica").textContent = formatarTempo(musica.duracao);
    document.getElementById("progress").style.width = "0%";
    marcarMusicaAtual();
}

function atualizarBotaoPlay() {
    const botao = document.getElementById("playButton");
    botao.querySelector("img").src = tocando ? imgPause : imgPlay;
    botao.setAttribute("aria-label", tocando ? "Pausar" : "Tocar");
}

function tocar() {
    tocando = true;
    atualizarBotaoPlay();
    audio.play().catch(function(erro) {
        console.log("não deu pra tocar essa música:", erro);
        tocando = false;
        atualizarBotaoPlay();
    });
}

function pausar() {
    tocando = false;
    audio.pause();
    atualizarBotaoPlay();
}

function escolherMusica(id) {
    abaFila = abaAtual;
    carregarMusica(pegarMusica(id));
    montarFila();
    tocar();
}

function irParaPosicao(nova) {
    posicao = nova;
    carregarMusica(pegarMusica(filaTocando[posicao]));
    tocar();
}

function proxima() {
    if (filaTocando.length === 0) {
        return;
    }
    let nova = posicao + 1;
    if (nova >= filaTocando.length) {
        nova = 0;
    }
    irParaPosicao(nova);
}

function anterior() {
    if (filaTocando.length === 0) {
        return;
    }
    // se ja tocou um pouco volta pro comeco da mesma musica
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    let nova = posicao - 1;
    if (nova < 0) {
        nova = filaTocando.length - 1;
    }
    irParaPosicao(nova);
}

function mudarVolume(valor) {
    if (valor < 0) {
        valor = 0;
    }
    if (valor > 1) {
        valor = 1;
    }
    audio.volume = valor;
    document.getElementById("audioLevel").style.width = valor * 100 + "%";
    document.getElementById("audioPercentage").textContent = Math.round(valor * 100);
}

// pega a duracao de cada musica sem precisar tocar (demorei MUITO pra achar isso)
function carregarDuracoes() {
    musicas.forEach(function(musica) {
        const teste = new Audio();
        teste.preload = "metadata";
        teste.src = musica.audio;
        teste.addEventListener("loadedmetadata", function() {
            musica.duracao = teste.duration;
            const el = document.querySelector('.cardMusica[data-id="' + musica.id + '"] .duracaoMusica');
            if (el) {
                el.textContent = formatarTempo(teste.duration);
            }
            if (musicaAtual && musicaAtual.id === musica.id) {
                document.getElementById("tempoMusica").textContent = formatarTempo(teste.duration);
            }
        });
    });
}

// ===== eventos do audio =====
audio.addEventListener("timeupdate", function() {
    document.getElementById("tempoTocado").textContent = formatarTempo(audio.currentTime);
    if (audio.duration) {
        document.getElementById("progress").style.width = (audio.currentTime / audio.duration) * 100 + "%";
    }
});

audio.addEventListener("loadedmetadata", function() {
    document.getElementById("tempoMusica").textContent = formatarTempo(audio.duration);
});

audio.addEventListener("ended", function() {
    // ultima da fila e loop desligado: para
    if (posicao === filaTocando.length - 1 && modoLoop === 0) {
        pausar();
        audio.currentTime = 0;
        return;
    }
    proxima();
});

// ===== botoes =====
document.getElementById("playButton").addEventListener("click", function() {
    if (tocando) {
        pausar();
    } else {
        tocar();
    }
});
document.getElementById("nextSongUp").addEventListener("click", proxima);
document.getElementById("lastSongPlayed").addEventListener("click", anterior);

document.getElementById("shuffle").addEventListener("click", function() {
    embaralhar = !embaralhar;
    this.setAttribute("aria-pressed", embaralhar);
    this.querySelector("img").src = embaralhar ? "img/Ui/ShuffleOn.png" : "img/Ui/Shuffle.png";
    montarFila();
});

document.getElementById("loop").addEventListener("click", function() {
    modoLoop = (modoLoop + 1) % 3;
    this.querySelector("img").src = imgsLoop[modoLoop];
    this.setAttribute("aria-label", textosLoop[modoLoop]);
    audio.loop = (modoLoop === 2);
});

document.getElementById("progressBar").addEventListener("click", function(e) {
    if (!audio.duration) {
        return;
    }
    const caixa = this.getBoundingClientRect();
    audio.currentTime = ((e.clientX - caixa.left) / caixa.width) * audio.duration;
});

document.getElementById("audioBar").addEventListener("click", function(e) {
    const caixa = this.getBoundingClientRect();
    mudarVolume((e.clientX - caixa.left) / caixa.width);
});

// ===== abas =====
const botoesAbas = document.querySelectorAll(".aba");
botoesAbas.forEach(function(botao) {
    botao.addEventListener("click", function() {
        abaAtual = botao.dataset.genero;
        botoesAbas.forEach(function(outro) {
            outro.classList.toggle("ativa", outro === botao);
            outro.setAttribute("aria-pressed", outro === botao);
        });
        desenharLista();
    });
});

// ===== comeco =====
const hora = new Date().getHours();
let saudacao = "Bom dia.";
if (hora >= 18) {
    saudacao = "Boa noite.";
} else if (hora >= 12) {
    saudacao = "Boa tarde.";
}
document.querySelector("#welcomeText h1").textContent = saudacao;

montarOrdem();
desenharLista();
carregarMusica(pegarMusica(ordem.todas[0]));
montarFila();
mudarVolume(1);
carregarDuracoes();