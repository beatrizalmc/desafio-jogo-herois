# Escrevendo as classes de um Jogo de Herói

Este projeto simples em JavaScript resolve um desafio de lógica de programação focado no uso, principalmente, classes e objetos. O objetivo é determinar o tipo de ataque, dependendo do tipo de herói. 

---

**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções
- Classes e Objetos

## Objetivo:

Crie uma classe generica que represente um herói de uma aventura e que possua as seguintes propriedades:

- nome
- idade
- tipo (ex: guerreiro, mago, monge, ninja )

além disso, deve ter um método chamado atacar que deve atender os seguientes requisitos:

- exibir a mensagem: ("o {tipo} atacou usando {ataque}")
- aonde o {tipo} deve ser concatenando o tipo que está na propriedade da classe
- e no {ataque} deve seguir uma descrição diferente conforme o tipo, seguindo a tabela abaixo.

## 📋 Regras para determinar ataque

O tipo de ataque depende do tipo de herói:

| Tipo de Herói | Ataque |
| :---: | :---: |
| Mago | Magia |
| Guerreiro | Espada |
| Monge | Artes Marciais |
| Ninja| Shuriken |

## 🚀 Como Executar

Para rodar este código, você pode:
1.  Salvar o código em um arquivo chamado `script.js`.
2.  Executar via Node.js no seu terminal:
    ```bash
    node script.js
    ```
3.  Ou, colar o código no console de desenvolvimento de qualquer navegador.

## 💻 Código-Fonte (JavaScript)

```javascript
// Classe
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

// teste com cada um dos tipos
let heroiGuerreiro = new heroiAventura("Gariba", 50, "guerreiro")
let heroiMago = new heroiAventura("Anne", 36, "mago")
let heroiMonge = new heroiAventura("Paulo", 60, "monge")
let heroiNinja = new heroiAventura("Emerson", 22, "ninja")

heroiGuerreiro.atacar();
heroiMago.atacar();
heroiMonge.atacar();
heroiNinja.atacar();