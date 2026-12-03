// Superclasse: representa os dados comuns a todos os pacientes.
class Paciente {
    #nome;
    #altura;
    #peso;
    #cidade;

    constructor(nome = "", altura = 0, peso = 0, cidade = "") {
        this.setNome(nome);
        this.setAltura(altura);
        this.setPeso(peso);
        this.setCidade(cidade);
    }

    getNome() { return this.#nome; }
    setNome(nome) {
        if (typeof nome !== "string" || nome.trim() === "") {
            throw new Error("Informe um nome válido.");
        }
        this.#nome = nome.trim();
    }

    getAltura() { return this.#altura; }
    setAltura(altura) {
        const valor = Number(altura);
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("A altura deve ser um número maior que zero.");
        }
        this.#altura = valor;
    }

    getPeso() { return this.#peso; }
    setPeso(peso) {
        const valor = Number(peso);
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("O peso deve ser um número maior que zero.");
        }
        this.#peso = valor;
    }

    getCidade() { return this.#cidade; }
    setCidade(cidade) {
        if (typeof cidade !== "string" || cidade.trim() === "") {
            throw new Error("Informe a cidade do paciente.");
        }
        this.#cidade = cidade.trim();
    }

    calcularIMC() {
        return this.#peso / (this.#altura * this.#altura);
    }

    definirClassificacao() {
        const imc = this.calcularIMC();
        if (imc < 18.5) return "Abaixo do peso";
        if (imc < 25) return "Peso normal";
        if (imc < 30) return "Sobrepeso";
        return "Obesidade";
    }

    // Método-base: as subclasses sobrescrevem este resumo (polimorfismo).
    gerarResumoAtendimento() {
        return `Atendimento geral — ${this.#nome}: ${this.definirClassificacao()}.`;
    }
}

export default Paciente;
