//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let lista = window.document.getElementById("listaAmigos");

const prompt = document.getElementById("amigo");
let amigos = [];

let sortear = window.document.getElementById("button-draw");

function adicionarAmigo(){
   


    const nome = prompt.value;
    if (nome === ""){
        alert("Por favor, digite um nome válido.");
    }
    else if (nome.length < 3 ) {
        alert("O nome deve ter pelo menos 3 caracteres.");
    } 
   
    else {
        amigos.push (nome);
        prompt.value = "";
        alert("Amigo adicionado!");
    }

    listaAmigos(nome);

    console.log(amigos);
}

function listaAmigos(nome){
   
    const li = document.createElement("li");

    li.textContent = nome;
    lista.appendChild(li);
    
}

function sortearAmigo() {
    
    if (amigos.length < 2) {
        alert("Adicione pelo menos dois amigos para sortear.");
        return;
    }
    else {
        amigos.sort(() => Math.random() - 0.5);
        let indiceSorteado = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos[indiceSorteado];

        window.document.getElementById("resultado").textContent = "Amigo sorteado: " + amigoSorteado;
      lista.innerHTML = ""; // Limpa a lista antes de exibir os amigos sorteados

    }
}