// Nome: Eduarda do Nascimento Silva | Prontuário: SP3198375
// Chave verificadora: 0 (3 + 1 + 9 + 8 + 3 + 7 + 5 = 36; 36 % 9 = 0)
// Link do vídeo explicativo: [INSERIR LINK DO YOUTUBE NÃO LISTADO]

import Paciente from "./Paciente.js";
import PacienteConvenio from "./PacienteConvenio.js";
import PacienteParticular from "./PacienteParticular.js";

// Dígitos numéricos do prontuário. O laço soma os valores para obter a chave.
const prontuario = "SP3198375";
const digitosProntuario = prontuario.replace(/\D/g, "").split("").map(Number);
function calcularChaveVerificadora(digitos) {
    let soma = 0;
    for (const digito of digitos) {
        soma += digito;
    }
    return soma % 9;
}

const chaveVerificadora = calcularChaveVerificadora(digitosProntuario);
const tema = chaveVerificadora % 2 === 0 ? "escuro" : "claro";
const nomeTema = tema === "escuro" ? "Escuro" : "Claro";
document.documentElement.dataset.tema = tema;

// Atualiza a identificação no cabeçalho e no rodapé.
// Os valores iniciais no HTML funcionam como fallback visual caso o módulo não carregue.
["chaveVerificadora", "chaveRodape"].forEach(id => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = String(chaveVerificadora);
});
["temaAplicado", "temaRodape"].forEach(id => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = nomeTema;
});

const form = document.getElementById("formPaciente");
const nomeInput = document.getElementById("nome");
const tipoInput = document.getElementById("tipo");
const carteirinhaInput = document.getElementById("carteirinha");
const valorConsultaInput = document.getElementById("valorConsulta");
const campoCarteirinha = document.getElementById("campoCarteirinha");
const campoValorConsulta = document.getElementById("campoValorConsulta");
const alturaInput = document.getElementById("altura");
const pesoInput = document.getElementById("peso");
const cepInput = document.getElementById("cep");
const cidadeInput = document.getElementById("cidade");
const tabela = document.getElementById("tabelaPacientes");
const mensagemCep = document.getElementById("mensagemCep");

// Array global do módulo: começa vazio e recebe quatro registros demonstrativos.
let listaPacientes = [];
listaPacientes.push(
    new PacienteConvenio("Mariana Costa", 1.65, 62, "São Paulo / SP", "CV-20481"),
    new PacienteConvenio("Rafael Mendes", 1.78, 84, "Guarulhos / SP", "CV-31952"),
    new PacienteParticular("Camila Oliveira", 1.68, 58, "Osasco / SP", 180),
    new PacienteParticular("Lucas Ferreira", 1.72, 86, "São Paulo / SP", 220)
);

function atualizarCamposTipo() {
    const ehConvenio = tipoInput.value === "Convenio";
    campoCarteirinha.hidden = !ehConvenio;
    campoValorConsulta.hidden = ehConvenio;
    carteirinhaInput.disabled = !ehConvenio;
    carteirinhaInput.required = ehConvenio;
    valorConsultaInput.disabled = ehConvenio;
    valorConsultaInput.required = !ehConvenio;
    if (ehConvenio) valorConsultaInput.value = "";
    else carteirinhaInput.value = "";
}
tipoInput.addEventListener("change", atualizarCamposTipo);

async function buscarCep() {
    const cepLimpo = cepInput.value.replace(/\D/g, "");
    mensagemCep.textContent = "";
    if (cepLimpo.length !== 8) {
        cidadeInput.value = "";
        if (cepInput.value.trim() !== "") mensagemCep.textContent = "Digite um CEP com 8 números.";
        return;
    }

    mensagemCep.textContent = "Consultando endereço...";
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        if (!resposta.ok) throw new Error("Falha na comunicação com o ViaCEP.");
        const dados = await resposta.json();
        if (dados.erro) {
            cidadeInput.value = "";
            mensagemCep.textContent = "CEP não encontrado. Confira os números.";
        } else {
            cidadeInput.value = `${dados.localidade} / ${dados.uf}`;
            mensagemCep.textContent = "Endereço localizado com sucesso.";
        }
    } catch (erro) {
        cidadeInput.value = "";
        mensagemCep.textContent = "Não foi possível consultar o CEP. Verifique sua conexão.";
        console.error(erro);
    }
}
cepInput.addEventListener("blur", buscarCep);

function criarCelula(valor) {
    const td = document.createElement("td");
    td.textContent = String(valor);
    return td;
}

function adicionarPacienteNaTabela(paciente) {
    const linha = document.createElement("tr");
    const tipo = paciente instanceof PacienteConvenio ? "Convênio" : "Particular";
    const imc = paciente.calcularIMC();
    const valores = [
        paciente.getNome(), tipo, paciente.getCidade(),
        `${paciente.getAltura().toFixed(2)} m`,
        `${paciente.getPeso().toFixed(1)} kg`,
        imc.toFixed(2), paciente.definirClassificacao(),
        paciente.gerarResumoAtendimento()
    ];

    valores.forEach((valor, indice) => {
        const celula = criarCelula(valor);
        // Mantém medidas e IMC em uma única linha (ex.: 1,80 m e 70,0 kg).
        if ([3, 4, 5].includes(indice)) celula.classList.add("valor-sem-quebra");
        linha.appendChild(celula);
    });

    // Ação extra de usabilidade: permite remover o registro selecionado.
    const celulaAcoes = document.createElement("td");
    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "botao-excluir";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.setAttribute("aria-label", `Excluir cadastro de ${paciente.getNome()}`);
    botaoExcluir.addEventListener("click", () => excluirPaciente(paciente, linha));
    celulaAcoes.appendChild(botaoExcluir);
    linha.appendChild(celulaAcoes);

    tabela.appendChild(linha);
}

function excluirPaciente(paciente, linha) {
    const confirmar = window.confirm(`Deseja realmente excluir o cadastro de ${paciente.getNome()}?`);
    if (!confirmar) return;

    const indice = listaPacientes.indexOf(paciente);
    if (indice === -1) return;

    listaPacientes.splice(indice, 1);
    linha.remove();
    atualizarEstatisticas();
}

function atualizarEstatisticas() {
    // Laço tradicional para somar os IMCs.
    let somaIMC = 0;
    for (let i = 0; i < listaPacientes.length; i++) {
        somaIMC += listaPacientes[i].calcularIMC();
    }

    // Laço avançado .filter() para separar os tipos de atendimento.
    const totalConvenio = listaPacientes.filter(paciente => paciente instanceof PacienteConvenio).length;
    const totalParticular = listaPacientes.filter(paciente => paciente instanceof PacienteParticular).length;
    const mediaIMC = listaPacientes.length > 0 ? somaIMC / listaPacientes.length : 0;

    document.getElementById("totalPacientes").textContent = listaPacientes.length;
    document.getElementById("totalConvenio").textContent = totalConvenio;
    document.getElementById("totalParticular").textContent = totalParticular;
    document.getElementById("mediaIMC").textContent = mediaIMC.toFixed(2);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = nomeInput.value.trim();
    const tipo = tipoInput.value;
    const altura = Number(alturaInput.value);
    const peso = Number(pesoInput.value);
    const cidade = cidadeInput.value.trim();

    if (!nome) {
        alert("Preencha o nome completo do paciente.");
        nomeInput.focus();
        return;
    } else if (!Number.isFinite(altura) || altura <= 0) {
        alert("Informe uma altura válida, maior que zero.");
        alturaInput.focus();
        return;
    } else if (!Number.isFinite(peso) || peso <= 0) {
        alert("Informe um peso válido, maior que zero.");
        pesoInput.focus();
        return;
    } else if (!cidade) {
        alert("Informe um CEP válido e aguarde o preenchimento da cidade.");
        cepInput.focus();
        return;
    } else if (tipo === "Convenio" && !carteirinhaInput.value.trim()) {
        alert("Informe o número da carteirinha.");
        carteirinhaInput.focus();
        return;
    } else if (tipo === "Particular" && (!Number.isFinite(Number(valorConsultaInput.value)) || Number(valorConsultaInput.value) <= 0)) {
        alert("Informe um valor de consulta maior que zero.");
        valorConsultaInput.focus();
        return;
    }

    try {
        let paciente;
        if (tipo === "Convenio") {
            paciente = new PacienteConvenio(nome, altura, peso, cidade, carteirinhaInput.value);
        } else {
            paciente = new PacienteParticular(nome, altura, peso, cidade, Number(valorConsultaInput.value));
        }

        listaPacientes.push(paciente);
        adicionarPacienteNaTabela(paciente);
        atualizarEstatisticas();
        form.reset();
        atualizarCamposTipo();
        cidadeInput.value = "";
        mensagemCep.textContent = "";
        nomeInput.focus();
    } catch (erro) {
        alert(erro.message);
    }
});

// Renderização inicial dos quatro pacientes pré-cadastrados.
listaPacientes.forEach(adicionarPacienteNaTabela);
atualizarEstatisticas();
atualizarCamposTipo();
