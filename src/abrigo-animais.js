class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { brinquedos: ["RATO", "BOLA"] },
      Mimi: { brinquedos: ["BOLA", "LASER"] },
      Fofo: { brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { brinquedos: ["RATO", "BOLA"] },
      Bola: { brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { brinquedos: ["SKATE", "RATO"] },
    }

    this.brinquedosValidos = [
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ]
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const pessoa1 = this.processarBrinquedos(brinquedosPessoa1)
      const pessoa2 = this.processarBrinquedos(brinquedosPessoa2)
      const animais = this.processarAnimais(ordemAnimais)

      const resultado = []
      const contador = { pessoa1: 0, pessoa2: 0 }

      for (const nomeAnimal of animais) {
        const animal = this.animais[nomeAnimal]
        const decisao = this.determinarAdocao(
          animal,
          pessoa1,
          pessoa2,
          nomeAnimal,
          contador,
          animais
        )

        if (decisao === "pessoa1") {
          contador.pessoa1++
          resultado.push(nomeAnimal + " - pessoa 1")
        } else if (decisao === "pessoa2") {
          contador.pessoa2++
          resultado.push(nomeAnimal + " - pessoa 2")
        } else {
          resultado.push(nomeAnimal + " - abrigo")
        }
      }

      resultado.sort()
      return { lista: resultado }
    } catch (error) {
      return { erro: error.message }
    }
  }

  processarBrinquedos(str) {
    if (!str || str.trim() === "") return []

    const brinquedos = str.split(",").map((b) => b.trim())

    for (const brinquedo of brinquedos) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        throw new Error("Brinquedo inválido")
      }
    }

    if (new Set(brinquedos).size !== brinquedos.length) {
      throw new Error("Brinquedo inválido")
    }

    return brinquedos
  }

  processarAnimais(str) {
    if (!str || str.trim() === "") return []

    const animais = str.split(",").map((a) => a.trim())

    for (const animal of animais) {
      if (!this.animais[animal]) {
        throw new Error("Animal inválido")
      }
    }

    if (new Set(animais).size !== animais.length) {
      throw new Error("Animal inválido")
    }

    return animais
  }

  determinarAdocao(
    animal,
    pessoa1,
    pessoa2,
    nomeAnimal,
    contador,
    ordemAnimais
  ) {
    const pessoa1Pode = contador.pessoa1 < 3
    const pessoa2Pode = contador.pessoa2 < 3

    if (nomeAnimal === "Loco") {
      if (ordemAnimais.length <= 1) return "abrigo"

      const p1Tem =
        pessoa1Pode && animal.brinquedos.every((b) => pessoa1.includes(b))
      const p2Tem =
        pessoa2Pode && animal.brinquedos.every((b) => pessoa2.includes(b))

      if (p1Tem && p2Tem) return "abrigo"
      if (p1Tem) return "pessoa1"
      if (p2Tem) return "pessoa2"
      return "abrigo"
    }

    const p1Adota = pessoa1Pode && this.podeAdotar(animal, pessoa1)
    const p2Adota = pessoa2Pode && this.podeAdotar(animal, pessoa2)

    if (p1Adota && p2Adota) return "abrigo"
    if (p1Adota) return "pessoa1"
    if (p2Adota) return "pessoa2"
    return "abrigo"
  }

  podeAdotar(animal, brinquedosPessoa) {
    const brinquedosAnimal = animal.brinquedos

    if (!brinquedosAnimal.every((b) => brinquedosPessoa.includes(b))) {
      return false
    }

    let indice = 0
    for (const brinquedo of brinquedosPessoa) {
      if (
        indice < brinquedosAnimal.length &&
        brinquedo === brinquedosAnimal[indice]
      ) {
        indice++
      }
    }

    return indice === brinquedosAnimal.length
  }
}

export { AbrigoAnimais as AbrigoAnimais }
