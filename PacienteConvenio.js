import Paciente from "./Paciente.js";

class PacienteConvenio extends Paciente {
    #carteirinha;

    constructor(nome = "", altura = 0, peso = 0, cidade = "", carteirinha = "") {
        super(nome, altura, peso, cidade);
        this.setCarteirinha(carteirinha);
    }

    getCarteirinha() { return this.#carteirinha; }
    setCarteirinha(carteirinha) {
        if (typeof carteirinha !== "string" || carteirinha.trim() === "") {
            throw new Error("Informe o número da carteirinha do convênio.");
        }
        this.#carteirinha = carteirinha.trim();
    }

    gerarResumoAtendimento() {
        return `Convênio (Carteirinha: ${this.#carteirinha}) - Cobertura Total`;
    }
}

export default PacienteConvenio;
