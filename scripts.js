// ===============================
// MENU MOBILE
// ===============================

const navbar = document.querySelector('.navbar')

const menuBtn = document.createElement('div')

menuBtn.classList.add('menu-mobile')

menuBtn.innerHTML = '☰'

document.querySelector('.header section').appendChild(menuBtn)

menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active')
})


// ===============================
// FECHAR MENU AO CLICAR
// ===============================

document.querySelectorAll('.navbar a').forEach(link => {

    link.addEventListener('click', () => {
        navbar.classList.remove('active')
    })

})


// ===============================
// ANIMAÇÃO AO ROLAR
// ===============================

const elementos = document.querySelectorAll(
    '.content, .box, .sobre-texto, .container-imagem'
)

const mostrarElemento = () => {

    const alturaTela = window.innerHeight * 0.85

    elementos.forEach(elemento => {

        const topoElemento = elemento.getBoundingClientRect().top

        if (topoElemento < alturaTela) {
            elemento.classList.add('mostrar')
        }

    })

}

window.addEventListener('scroll', mostrarElemento)

mostrarElemento()


// ===============================
// EFEITO DIGITAÇÃO
// ===============================

const titulo = document.querySelector('.content h3')

const textoOriginal = titulo.innerHTML

titulo.innerHTML = ''

let index = 0

function escreverTexto() {

    if (index < textoOriginal.length) {

        titulo.innerHTML += textoOriginal.charAt(index)

        index++

        setTimeout(escreverTexto, 80)
    }

}

escreverTexto()


// ===============================
// BOTÃO VOLTAR AO TOPO
// ===============================

const botaoTopo = document.createElement('button')

botaoTopo.innerHTML = '↑'

botaoTopo.classList.add('topo-btn')

document.body.appendChild(botaoTopo)

window.addEventListener('scroll', () => {

    if (window.scrollY > 300) {
        botaoTopo.classList.add('mostrar-topo')
    } else {
        botaoTopo.classList.remove('mostrar-topo')
    }

})

botaoTopo.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })

})


// ===============================
// SOM NOS BOTÕES
// ===============================

const botoes = document.querySelectorAll('.btn')

botoes.forEach(botao => {

    botao.addEventListener('mouseenter', () => {

        botao.style.transform = 'scale(1.05)'

    })

    botao.addEventListener('mouseleave', () => {

        botao.style.transform = 'scale(1)'

    })

})


// ===============================
// EFEITO PARALLAX
// ===============================

window.addEventListener('scroll', () => {

    const scroll = window.scrollY

    document.querySelector('.caixa-video video').style.transform =
        `translateY(${scroll * 0.2}px)`

})