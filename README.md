# Painel Clínica 4.0 — Clínica de Bem-Estar

Projeto acadêmico desenvolvido para evoluir o Painel da Clínica 3.0, reunindo JavaScript ES6+, módulos, orientação a objetos, manipulação do DOM, arrays, laços, condicionais, estatísticas e consulta de CEP pela API ViaCEP.

## 1. Identificação e individualização pelo prontuário

- **Aluna:** Eduarda do Nascimento Silva
- **Prontuário:** SP3198375
- **Dígitos numéricos utilizados:** `[3, 1, 9, 8, 3, 7, 5]`
- **Soma dos dígitos:** `3 + 1 + 9 + 8 + 3 + 7 + 5 = 36`
- **Chave verificadora:** `36 % 9 = 0`
- **Regra visual aplicada:** a chave `0` é par; por isso, o painel utiliza o tema escuro.

No `app.js`, os dígitos são extraídos do prontuário, convertidos em números e percorridos com `for...of`. A soma é dividida por 9 e o resto é a chave. O resultado define o atributo `data-tema` do elemento raiz. O nome, o prontuário, a chave e o tema são identificados no cabeçalho e no rodapé.

## 2. Organização dos arquivos e responsabilidades

O projeto utiliza seis arquivos principais, com `export default` e `import` para manter as classes e a lógica organizadas em módulos:

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da página, identificação, formulário, cards estatísticos, tabela e rodapé. |
| `style.css` | Identidade visual azul e verde, contraste, tema escuro e adaptação para telas menores. |
| `Paciente.js` | Superclasse com dados comuns, atributos privados, getters/setters validados, IMC, classificação e resumo-base. |
| `PacienteConvenio.js` | Subclasse de convênio, com carteirinha e resumo específico de cobertura. |
| `PacienteParticular.js` | Subclasse particular, valor da consulta e regra condicional de desconto. |
| `app.js` | Cálculo da chave, array de pacientes, eventos do formulário, ViaCEP, tabela, exclusão e estatísticas. |

## 3. Encapsulamento e validações — `Paciente.js`

A classe `Paciente` representa as informações comuns a todos os tipos de atendimento: nome, altura, peso e cidade. Esses dados são declarados como atributos privados (`#nome`, `#altura`, `#peso` e `#cidade`), impedindo o acesso direto externo.

Os métodos getters permitem consultar os valores e os setters controlam sua alteração. As validações impedem nome ou cidade vazios e valores de altura ou peso que não sejam numéricos positivos.

A classe também contém:

- `calcularIMC()`: calcula o índice usando peso dividido pela altura ao quadrado;
- `definirClassificacao()`: classifica o resultado por condições `if`;
- `gerarResumoAtendimento()`: método-base que apresenta um resumo padrão com nome e classificação.

## 4. Herança e polimorfismo

### 4.1 `PacienteConvenio.js`

`PacienteConvenio` herda de `Paciente` usando `extends` e chama `super(...)` para inicializar os dados comuns. Acrescenta o atributo privado `#carteirinha`, com getter e setter que impede o campo vazio.

A classe sobrescreve `gerarResumoAtendimento()` para retornar o formato exigido: `Convênio (Carteirinha: [número]) - Cobertura Total`.

### 4.2 `PacienteParticular.js`

`PacienteParticular` também utiliza `extends` e `super(...)`. Acrescenta o atributo privado `#valorConsulta`, com os métodos `getValorConsulta()` e `setValorConsulta()`. O setter valida se o valor é numérico e maior que zero.

A sobrescrita de `gerarResumoAtendimento()` aplica a regra financeira por desvio condicional:

- Se a classificação do IMC for diferente de `Peso normal`, aplica 15% de desconto (valor multiplicado por `0,85`).
- Se a classificação for `Peso normal`, mantém o valor integral.
- O valor final é apresentado em moeda brasileira (`R$`) com `toLocaleString("pt-BR", ...)`.

O polimorfismo ocorre porque o `app.js` chama o mesmo método `gerarResumoAtendimento()` para objetos de tipos diferentes; cada classe fornece sua própria resposta.

## 5. Formulário, ViaCEP e DOM

O formulário permite selecionar o tipo de atendimento. Um evento `change` mostra o campo da carteirinha para Convênio ou o valor da consulta para Particular, desabilitando e retirando a obrigatoriedade do campo que não se aplica.

A consulta de CEP é realizada no evento `blur` do campo CEP. O código:

1. Remove caracteres não numéricos e verifica se restaram oito dígitos;
2. Consulta `https://viacep.com.br/ws/` com `fetch`;
3. Aguarda a resposta com `async/await`;
4. Trata CEP não encontrado, resposta HTTP inválida e falha de conexão com `if/else` e `try/catch`;
5. Preenche o campo `Cidade / UF` com os dados `localidade` e `uf` retornados pela API.

A especificação da atividade exige a cidade como atributo da classe Paciente; por isso, a interface apresenta `Cidade / UF`, sem exigir rua ou bairro.

Ao enviar o formulário, o evento `submit` impede o recarregamento da página, valida os campos, instancia a subclasse adequada, adiciona o objeto ao array e cria as células da tabela dinamicamente. Os valores da tabela são inseridos com `textContent`.

## 6. Arrays, laços e estatísticas

O array global do módulo `listaPacientes` começa vazio e recebe automaticamente quatro objetos demonstrativos: dois `PacienteConvenio` e dois `PacienteParticular`. Esses objetos são renderizados na tabela assim que a página é carregada.

A função `atualizarEstatisticas()` combina diferentes formas de percorrer e analisar o array:

- Laço `for` tradicional para somar os IMCs;
- Método `.filter()` para contar pacientes de convênio e particulares;
- Divisão da soma pelo total de pacientes para obter a média geral de IMC;
- Tratamento do array vazio para evitar divisão por zero.

Os cards apresentam total de pacientes, quantidade por tipo de atendimento e média geral do IMC. A função é executada na inicialização, após cada cadastro e após cada exclusão.

## 7. Funcionalidade adicional: exclusão de pacientes

Além dos requisitos descritos na atividade, foi adicionada uma coluna **Ações** à tabela, com um botão **Excluir** para cada registro.

Ao clicar, o sistema solicita confirmação. Se a exclusão for confirmada, localiza o objeto correspondente no array, remove-o com `splice()`, remove a linha da tabela com `remove()` e chama `atualizarEstatisticas()` para recalcular os indicadores. Se a pessoa cancelar a confirmação, os dados permanecem inalterados.

A exclusão é uma melhoria de usabilidade e não substitui nenhum dos requisitos obrigatórios. Os registros são mantidos apenas durante a sessão atual; não há armazenamento permanente em banco de dados ou `localStorage`.

## 8. Identidade visual e usabilidade

A interface utiliza uma paleta de azul clínico e verde suave, com fundo escuro, superfícies em tons azulados, textos claros e realces verdes. O tema escuro foi escolhido pelo resultado par da chave verificadora. O CSS também contém variáveis para tema claro, caso o cálculo de outro prontuário resulte em chave ímpar.

O layout usa cartões para os indicadores, campos alinhados em grade, tabela com rolagem horizontal em telas estreitas, estados de foco nos controles e estilos próprios para a ação de exclusão. O contraste foi pensado para facilitar a leitura.

## 9. Como executar

1. Extraia o arquivo ZIP.
2. Abra a pasta `Painel_Clinica_4_0` no Visual Studio Code.
3. Abra `index.html` com a extensão **Live Server** (ou outro servidor local).
4. Mantenha a conexão com a internet para que a consulta ViaCEP funcione.

Não abra o HTML diretamente por `file://`: os módulos ES6 (`import`/`export`) precisam ser servidos por HTTP em um servidor local ou hospedagem.

## 10. Roteiro de testes funcionais

- Conferir nome, prontuário, chave `0` e tema `Escuro` no cabeçalho e rodapé;
- Verificar os quatro pacientes demonstrativos e os valores iniciais dos cards;
- Alternar entre Convênio e Particular e verificar a troca dos campos;
- Cadastrar um paciente de convênio e conferir o resumo de cobertura total;
- Cadastrar um particular com IMC classificado como `Peso normal` e outro fora dessa classificação, comparando valor integral e desconto de 15%;
- Digitar CEP válido e sair do campo para conferir o preenchimento de Cidade / UF; testar também CEP inválido;
- Conferir se tabela e estatísticas são atualizadas após cadastro;
- Excluir um paciente, confirmar a ação e conferir se tabela, total, contagens e média são atualizados;
- Cancelar uma exclusão e conferir que o registro permanece.

## 11. Evolução e aprendizado

A evolução da versão 3.0 para a 4.0 permitiu integrar os conceitos estudados ao longo do ano em uma aplicação única. A estrutura modular foi mantida e ampliada com uma nova subclasse, regras financeiras, indicadores estatísticos e ações dinâmicas na tabela.

Durante o desenvolvimento, foram praticados:

- **Organização modular:** separar estrutura, estilo, classes e lógica principal em arquivos com responsabilidades definidas;
- **Orientação a objetos:** modelar dados por classes, proteger atributos com encapsulamento e reutilizar comportamentos por herança;
- **Polimorfismo:** sobrescrever um método para produzir resumos diferentes conforme o tipo de paciente;
- **Lógica de programação:** aplicar condicionais, arrays, laços e filtros para calcular a chave e as estatísticas;
- **Integração com API:** consultar dados externos usando `fetch`, `async/await` e tratamento de erros;
- **Manipulação do DOM:** criar, atualizar e remover linhas da tabela sem recarregar a página;
- **Usabilidade e identidade visual:** organizar informações em cards, melhorar a leitura por contraste e oferecer confirmação antes de excluir registros.

A principal aprendizagem foi perceber como os conteúdos se conectam: as classes representam os pacientes, o array mantém os objetos durante a execução, os métodos calculam e resumem seus dados, e o DOM apresenta as informações e permite interagir com elas. A implementação também reforçou a importância de testar cenários diferentes, inclusive entradas inválidas, lista vazia, cancelamento de exclusão e falhas na consulta de CEP.

## 12. Vídeo explicativo e entrega

O vídeo deve ter entre 2 e 4 minutos, ser publicado no YouTube com visibilidade **Não listado** e ter o link inserido no campo da entrega no Moodle e nos comentários iniciais de `index.html` e `app.js`.

Substitua o texto `[INSERIR LINK DO YOUTUBE NÃO LISTADO]` nesses dois arquivos pelo link real após publicar o vídeo. Não deixe o marcador na versão final enviada.

## 13. Observação sobre os nomes dos métodos

Na lista resumida de arquivos da atividade aparece a expressão `gerarStatusAtendimento()`, enquanto os requisitos técnicos detalhados, a regra de sobrescrita e a coluna da tabela especificam `gerarResumoAtendimento()`. Este projeto utiliza `gerarResumoAtendimento()`, seguindo o nome indicado nos requisitos detalhados e no comportamento solicitado.
