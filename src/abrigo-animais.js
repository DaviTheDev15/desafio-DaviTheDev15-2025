class AbrigoAnimais {
  constructor() {
    this.abrigo = {
      animais: [
        { nome: "Rex", favToys: ["RATO", "BOLA"], tipo: "cão" },
        { nome: "Mimi", favToys: ["BOLA", "LASER"], tipo: "gato" },
        { nome: "Fofo", favToys: ["BOLA", "RATO", "LASER"], tipo: "gato" },
        { nome: "Zero", favToys: ["RATO", "BOLA"], tipo: "gato" },
        { nome: "Bola", favToys: ["CAIXA", "NOVELO"], tipo: "cão" },
        { nome: "Bebe", favToys: ["LASER", "RATO", "BOLA"], tipo: "cão" },
        { nome: "Loco", favToys: ["SKATE", "RATO"], tipo: "jabuti" },
      ],
    };

    this.gato1 = new Set();
    this.gato2 = new Set();

    this.p1 = 0;
    this.p2 = 0;
  }

  get getAbrigo() {
    return this.abrigo;
  }

  verificaNome(nome) {
    let existe = this.abrigo.animais.some((a) => a.nome === nome);
    if (existe) {
      return true;
    } else {
      return false;
    }
  }

  verificaToys(nome, toys) {
    let animal = this.abrigo.animais.find((a) => a.nome === nome);
    let favs = animal.favToys;
    let i = 0;
    for (let t of toys) {
      if (t.toUpperCase() === favs[i].toUpperCase()) {
        i++;
      }
      if (i === favs.length) {
        return true;
      }
    }

    return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let lista = [];
    let toysP1 = brinquedosPessoa1.replace(/\s+/g, "").split(",");
    let toysP2 = brinquedosPessoa2.replace(/\s+/g, "").split(",");
    let aniOrder = ordemAnimais.replace(/\s+/g, "").split(",").sort();

    for (const element of aniOrder) {
      if (!this.verificaNome(element)) {
        return { erro: "Animal inválido", lista: null };
      }

      let animal = this.abrigo.animais.find((a) => a.nome === element);

      if (animal.nome === "Loco") {
        let p1Pode =
          this.p1 < 3 &&
          animal.favToys.every((fav) => toysP1.includes(fav.toUpperCase()));

        let p2Pode =
          this.p2 < 3 &&
          animal.favToys.every((fav) => toysP2.includes(fav.toUpperCase()));

        let p1Companhia = this.p1 > 0;
        let p2Companhia = this.p2 > 0;

        if (p1Pode && p1Companhia && !p2Pode) {
          this.p1++;
          lista.push(element + " - pessoa 1");
          continue;
        }

        if (p2Pode && p2Companhia && !p1Pode) {
          this.p2++;
          lista.push(element + " - pessoa 2");
          continue;
        }

        lista.push(element + " - abrigo");
        continue;
      }

      let p1Pode = this.p1 < 3 && this.verificaToys(element, toysP1);
      let p2Pode = this.p2 < 3 && this.verificaToys(element, toysP2);

      if (!p1Pode && !p2Pode) {
        lista.push(element + " - abrigo");
        continue;
      }

      if (p1Pode && p2Pode) {
        lista.push(element + " - abrigo");
        continue;
      }

      if (p1Pode) {
        if (
          animal.tipo === "gato" &&
          animal.favToys.some((t) => this.gato1.has(t) || this.gato2.has(t))
        ) {
          lista.push(element + " - abrigo");
        } else {
          this.p1++;
          lista.push(element + " - pessoa 1");
          if (animal.tipo === "gato") {
            animal.favToys.forEach((t) => this.gato1.add(t));
          }
        }
        continue;
      }

      if (p2Pode) {
        if (
          animal.tipo === "gato" &&
          animal.favToys.some((t) => this.gato2.has(t) || this.gato1.has(t))
        ) {
          lista.push(element + " - abrigo");
        } else {
          this.p2++;
          lista.push(element + " - pessoa 2");
          if (animal.tipo === "gato") {
            animal.favToys.forEach((t) => this.gato2.add(t));
          }
        }
        continue;
      }

      lista.push(element + " - abrigo");
    }

    return { erro: null, lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
