
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;   
    this.idade = idade; 
  }
  apresentar() {  
    console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
     
}

const pessoa1 = new Pessoa("Ana", 28);
const pessoa2 = new Pessoa("Carlos", 35);

pessoa1.apresentar(); 
pessoa2.apresentar(); 
