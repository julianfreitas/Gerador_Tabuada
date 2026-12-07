const canvas = document.getElementById('gamecanvas');
const ctx = canvas.getContext('2d');

let player = new Image();
player.src = 'imagens/player1/jogador.png';
let run = new Image();
run.src = 'imagens/player1/run.png';
let run2 = new Image();
run2.src = 'imagens/player1/run2.png';
let magia = new Image();
magia.src = 'imagens/player1/magia.png';
let magia2 = new Image();
magia2.src = 'imagens/player1/magia2.png';
let jump = new Image();
jump.src = 'imagens/player1/jump.png';


//imagem e musica de fundo
let fundo = new Image();
fundo.src = 'imagens/background.png';
const music = new Audio('Sons/musicBack.mp3');

 music.loop = true;
 music.play();
 music.volume = 0.2;
window.addEventListener('keydown', function(event) {
    if(event.key === '9') {
        music.play();
    }if(event.key === '0') {
        music.pause();
    }
});

function desenharFundo() {
    ctx.drawImage(
        fundo,
        0,
        0,
        canvas.width,
        canvas.height
    );
}

let alturaSpriteMagia = 230;
let larguraSpriteMagia = 198;

let alturaSpriteRun = 280;
let larguraSpriteRun = 192;

let alturaSpriteJump = 280;
let larguraSpriteJump = 200;

let posinicial = 0;
const alturaSprite = 280;
const larguraSprite = 192;
let posX = 50;
let posY = 150;
let velocidade = 6;
const totalFrames = 8;       
const totalFramesMagia = 8;   
let frame = 0;

let estado = 'parado';
let lancandoMagia = false;

function mudarEstado(novoEstado) {
    if (estado !== novoEstado) {
        estado = novoEstado;
        frame = 0;
    }
}

let anima = setInterval(function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    desenharFundo();
   
    if (estado === 'parado')   jogador();
    if (estado === 'direita')  runPlayer();
    if (estado === 'esquerda') run2Player();
    if (estado === 'magia1')   magiaPlayer();
    if (estado === 'magia2')   magia2Player();
    if (estado === 'jump')     jumpPlayer();
    

    frame++;

    if (lancandoMagia) {
        // magia: termina no último frame DA MAGIA
        if (frame >= totalFramesMagia) {
            frame = 0;
            lancandoMagia = false;
            estado = 'parado';
        }
    } else {
        if (frame >= totalFrames) {
            frame = 0;
        }
    }
}, 200);

function jogador() {
    posinicial = frame * larguraSprite;
    ctx.drawImage(player, posinicial, 0, larguraSprite, alturaSprite, posX, posY, larguraSprite, alturaSprite);
   
}
function runPlayer() {
    posinicial = frame * larguraSpriteRun;
    ctx.drawImage(run, posinicial, 0, larguraSpriteRun, alturaSpriteRun, posX, posY+55, larguraSpriteRun, alturaSpriteRun);
}
function magiaPlayer() {
    posinicial = frame * larguraSpriteMagia;
    ctx.drawImage(magia, posinicial, 0, larguraSpriteMagia, alturaSpriteMagia, posX, posY, larguraSpriteMagia, alturaSpriteMagia);
}
function run2Player() {
    posinicial = frame * larguraSpriteRun;
    ctx.drawImage(run2, posinicial, 0, larguraSpriteRun, alturaSpriteRun, posX, posY+55, larguraSpriteRun, alturaSpriteRun);
}
function magia2Player() {
    posinicial = frame * larguraSpriteMagia;
    ctx.drawImage(magia2, posinicial, 0, larguraSpriteMagia, alturaSpriteMagia, posX, posY, larguraSpriteMagia, alturaSpriteMagia);
}
function jumpPlayer() {
    posinicial = frame * larguraSpriteJump;
    ctx.drawImage(jump, posinicial, 0, larguraSpriteJump, alturaSpriteJump, posX, posY, larguraSpriteJump, alturaSpriteJump);
}   



window.addEventListener('keydown', function (event) {
    if (lancandoMagia) return;          // durante a magia, ignora tudo

    if (event.key === '1' || event.key === '2') {
        if (event.repeat) return;       // segurar a tecla não dispara de novo
        lancandoMagia = true;
        mudarEstado(event.key === '1' ? 'magia1' : 'magia2');
        console.log('magia iniciada', estado); // para depurar
        return;
    }

    if (event.key === 'ArrowLeft') {
        mudarEstado('esquerda');
        posX -= velocidade;
        
        
    }
    if (event.key === 'ArrowRight') {
        mudarEstado('direita');
        posX += velocidade;
    }
    if (event.key === 'ArrowUp') {
        mudarEstado('jump');
        posX += velocidade;
    }
    if (event.key === 'ArrowDown') {
        posY += velocidade;
    }

    if (posX < 0) posX = 0;
    if (posY < 0) posY = 0;
    if (posX > canvas.width - larguraSprite) posX = canvas.width - larguraSprite;
    if (posY > canvas.height - alturaSprite) posY = canvas.height - alturaSprite;
});

window.addEventListener('keyup', function (event) {
    if (lancandoMagia) return;          // soltar a tecla não corta a magia

    const teclasDoJogo = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
    if (teclasDoJogo.includes(event.key)) {
        mudarEstado('parado');
    }
});