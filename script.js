const formulario = document.querySelector("#formulario")
const nome = document.querySelector("#nome")
const especie = document.querySelector("#especie")
const genero = document.querySelector("#genero")
const status = document.querySelector("#status")
const resultado = document.querySelector("#resultado")
const botoes = document.querySelector("#botoes")
const ante = document.querySelector("#ante")
const prox = document.querySelector("#prox")
const numPagina = document.querySelector("#numPagina")

let pagina = 1

async function buscar(){
    const resposta = await fetch (`https://rickandmortyapi.com/api/character`)
}

async function carregarPersonagens(){
    const resposta = await fetch(`https://rickandmortyapi.com/api/character/?page=${pagina}&name=${nome.value}&species=${especie.value}&gender=${genero.value}&status=${status.value}`)
    const dados = await resposta.json()
    const listaPersonagens = dados.results

    resultado.innerHTML = ""
    listaPersonagens.forEach(element => {
        const novoItem = document.createElement("div")
        novoItem.className = "card"

        const novaImagem = document.createElement("img")
        novaImagem.src = element.image
        novaImagem.alt = `Foto do ${element.name}`

        const novasInfos = document.createElement("div")
        novasInfos.className = "infos"

        const novoNome = document.createElement("h2")
        novoNome.textContent = element.name

        const novoStatus = document.createElement("p");

        novoStatus.textContent = "Status: ";

        const status = document.createElement("span");
        status.textContent = element.status;

        if (element.status === "Dead") {
            status.style.color = "red";
        } else if (element.status === "Alive") {
            status.style.color = "green";
        } else {
            status.style.color = "gray";
        }

        novoStatus.appendChild(status);

        const novaEspecie = document.createElement("p")
        novaEspecie.textContent = `Espécie: ${element.species}`

        const novaLoc = document.createElement("p")
        novaLoc.textContent = `Localização: ${element.location.name}`

        novasInfos.append(novoNome, novoStatus, novaEspecie, novaLoc)
        novoItem.append(novaImagem, novasInfos)
        resultado.appendChild(novoItem)
    })
}

nome.addEventListener("input", ()=>{
    pagina = 1;
    numPagina.textContent = pagina
    carregarPersonagens()
})

ante.addEventListener("click", () => {

    if (pagina > 1) {
        pagina--;
        numPagina.textContent = pagina
        carregarPersonagens()
    }
});

prox.addEventListener("click", ()=>{
    pagina++
    numPagina.textContent = pagina
    carregarPersonagens()
} )

especie.addEventListener("change", ()=>{
    carregarPersonagens()
})

genero.addEventListener("change", ()=>{
    carregarPersonagens()
})

status.addEventListener("change", ()=>{
    carregarPersonagens()
})

carregarPersonagens()
