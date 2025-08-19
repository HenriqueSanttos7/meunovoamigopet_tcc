// ==========================================================
// 2. FUNCIONALIDADE DO MENU HAMBÚRGUER
// ==========================================================

const navSlide = () => {
const hamburguer = document.querySelector('.hamburguer');
const nav = document.querySelector('.menu');
const navLinks = document.querySelectorAll('.menu a');

// Abre e fecha o menu ao clicar no hambúrguer
hamburguer.addEventListener('click', () => {
    nav.classList.toggle('ativo');

    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 1s ease forwards ${index / 7 + 0.1}s`;
        }
    });

    hamburguer.classList.toggle('toggle');
});

// Fecha o menu quando um link é clicado
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('ativo');
        hamburguer.classList.remove('toggle');
        navLinks.forEach(item => {
            item.style.animation = '';
        });
    });
});
}
navSlide();

// ==========================================================
// 3. ANIMAÇÃO DE APARECER AO ROLAR A PÁGINA
// ==========================================================

function verificarVisibilidade() {
const elementos = document.querySelectorAll('.aparecer');
elementos.forEach(elemento => {
const posicaoElemento = elemento.getBoundingClientRect().top;
const alturaTela = window.innerHeight;

if (posicaoElemento < alturaTela - 50) {
    elemento.classList.add('visible');
}
});
}

document.addEventListener('DOMContentLoaded', verificarVisibilidade);
window.addEventListener('scroll', verificarVisibilidade);


    