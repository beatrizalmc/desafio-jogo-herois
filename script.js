class heroiAventura {
    constructor (nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        } else {
            ataque = "um ataque desconhecido"
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}

let heroiGuerreiro = new heroiAventura("Gariba", 50, "guerreiro")
let heroiMago = new heroiAventura("Anne", 36, "mago")
let heroiMonge = new heroiAventura("Paulo", 60, "monge")
let heroiNinja = new heroiAventura("Emerson", 22, "ninja")

heroiGuerreiro.atacar();
heroiMago.atacar();
heroiMonge.atacar();
heroiNinja.atacar();