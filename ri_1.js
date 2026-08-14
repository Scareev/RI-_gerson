class Personagem{
    constructor(nome, codinome, armaPrincipal, armaSecundaria, velocidade, forca, resistencia){
        this.nome = nome;
        this.codinome = codinome;
        this.armaPrincipal = armaPrincipal;
        this.armaSecundaria = armaSecundaria;
        this.velocidade = velocidade;
        this.forca = forca;
        this.resistencia = resistencia;
    }

        descricao(){
            return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: "  + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Velocidade: " + this.velocidade + "\n"
            + "Força: " + this.forca + "\n"
            + "Resistencia: " + this.resistencia
        }
}

// limite de cada atributo: de 0 a 100

const personagem_1 = new Personagem("Peter Parker", "Homem Aranha", "Teia", "", 90, 40, 30);
const personagem_2 = new Personagem("Tony Stark", "Homem de Ferro", "Raio Laser", "", 70, 70, 70);
const personagem_3 = new Personagem("Bruce Banner", "Hulk", "Socão", "", 30, 90, 70);
const personagem_4 = new Personagem("THANOS", "", "Manopla do INFINITO", "", 70, 100, 70);
// const personagem_5 = new Personagem("Tungsênio Garcia", "", "", "", 100, 100, 100);


const personagens = [personagem_1, personagem_2, personagem_3, personagem_4];

for(let i = 0; i < personagens.length; i++){
    for(let j = i+1; j < personagens.length; j++){    

        // descrições

        console.log("-------DESCRIÇÃO-------" + "\n");
        console.log(personagens[i].descricao() + "\n");
        console.log(personagens[j].descricao() + "\n");

        console.log("-------COMPARAÇÃO-------" + "\n");

        // velocidade

        if (personagens[j].velocidade > personagens[i].velocidade) {
            console.log(personagens[j].nome + " é mais veloz que: " + personagens[i].nome);
        } else if (personagens[i].velocidade > personagens[j].velocidade){
            console.log(personagens[i].nome + " é mais veloz que: " + personagens[j].nome);
        } else{
            console.log(personagens[i].nome + " e " + personagens[j].nome + " são igualmente veloz.");
        }

        // força

        if (personagens[j].forca > personagens[i].forca) {
            console.log(personagens[j].nome + " é mais forte que: " + personagens[i].nome);
        } else if (personagens[i].forca > personagens[j].forca){ 
            console.log(personagens[i].nome + " é mais forte que: " + personagens[j].nome);
        } else{
            console.log(personagens[i].nome + " e " + personagens[j].nome + " são igualmente fortes.");
        }

        // resistencia 

        if (personagens[j].resistencia > personagens[i].resistencia) {
            console.log(personagens[j].nome + " é mais resistente que: " + personagens[i].nome);
        } else if (personagens[i].resistencia > personagens[j].resistencia){
            console.log(personagens[i].nome + " é mais resistente que: " + personagens[j].nome);
        } else{
            console.log(personagens[i].nome + " e " + personagens[j].nome + " são igualmente resistentes.");
        }
    }
}
