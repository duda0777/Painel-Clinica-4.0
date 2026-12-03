import Paciente from "./Paciente.js";

class PacienteParticular extends Paciente {
    #valorConsulta;

    constructor(nome = "", altura = 0, peso = 0, cidade = "", valorConsulta = 0) {
        super(nome, altura, peso, cidade);
        this.setValorConsulta(valorConsulta);
    }

    getValorConsulta() { return this.#valorConsulta; }
    setValorConsulta(valorConsulta) {
        const valor = Number(valorConsulta);
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new Error("O valor da consulta deve ser maior que zero.");
        }
        this.#valorConsulta = valor;
    }

    gerarResumoAtendimento() {
        let valorFinal = this.#valorConsulta;
        let mensagem = "Valor integral";

        // Condição solicitada: desconto de acompanhamento fora do peso normal.
        if (this.definirClassificacao() !== "Peso normal") {
            valorFinal = this.#valorConsulta * 0.85;
            mensagem = "Acompanhamento com 15% de desconto";
        } else {
            mensagem = "Acompanhamento sem desconto";
        }

        return `Particular — ${mensagem}: ${valorFinal.toLocaleString("pt-BR", {
            style: "currency", currency: "BRL"
        })}`;
    }
}

export default PacienteParticular;
