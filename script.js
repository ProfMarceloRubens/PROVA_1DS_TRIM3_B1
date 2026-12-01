// ==========================================
// 1. CONFIGURAÇÃO DO BANCO DE DADOS (FIREBASE REST API)
// ==========================================
const DB_URL = "https://prova-1ds-trim3-b1-default-rtdb.firebaseio.com";

async function dbGet(path) {
  const res = await fetch(`${DB_URL}/${path}.json?t=${Date.now()}`);
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} ao ler ${path}`);
  return await res.json();
}

async function dbPut(path, data) {
  const res = await fetch(`${DB_URL}/${path}.json`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} ao salvar em ${path}`);
  return await res.json();
}

async function dbDelete(path) {
  const res = await fetch(`${DB_URL}/${path}.json`, {
    method: "DELETE"
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status} ao apagar ${path}`);
}

// ==========================================
// 2. LISTA OFICIAL DE ESTUDANTES (1DS CESF - PADRÃO CHAMADA)
// ==========================================
const studentList = [
  "2) ALLAN VINICIUS",
  "3) ANDREY EDIVAN",
  "4) BERNARDO AGE",
  "5) BERNARDO LEITE",
  "6) CAIO MONTAGNA",
  "7) CHRISTIAN GABRIEL",
  "8) DANIEL MOREIRA",
  "9) DANIEL WILCEK",
  "10) EDUARDO ANTONIO",
  "11) EDUARDO CREMER",
  "12) ELIAS SOUZA",
  "13) ELOÁ PEREIRA",
  "14) ERICK HOE",
  "15) FERNANDO VALENTIM",
  "16) GABRIEL DA SILVA",
  "17) GABRIEL SOEK",
  "18) GUSTAVO GONÇALVES",
  "19) GUSTAVO MASSOQUETO",
  "20) GUSTAVO SALDANHA",
  "21) IAN GUSTAVO",
  "22) JHONATHAN DA SILVA",
  "23) JOÃO FRANCISCO",
  "24) JOÃO PEDRO",
  "25) JOSÉ ROBERTO",
  "26) KAUE ALEXANDRE",
  "27) LEONARDO FRANQUITO",
  "30) LUÍS HENRIQUE",
  "33) MIGUEL PIETRO",
  "34) OSVALDO ZANLORENZI",
  "35) PEDRO ZAGESKI",
  "36) RILLARY VITÓRIA",
  "37) RODRIGO ARAÚJO",
  "38) ROGER DE PAULA",
  "39) THALES JOSÉ",
  "40) VICTOR HUGO",
  "41) WESLEY HENRIQUE",
  "42) OTÁVIO DA SILVA",
  "43) VINÍCIUS APARECIDO",
  "44) DERIK LUCCA"
];

// ==========================================
// 3A. BANCO DE 30 QUESTÕES ORIGINAL (PROVA 1 & RECUPERAÇÃO 1)
// ==========================================
const questionBankP1 = [
  { id: 1, text: "Qual será a saída do comando 1 == '1' no console do JavaScript?", options: ["true", "false", "undefined", "TypeError"], answer: "true" },
  { id: 2, text: "Qual operador é utilizado para verificar a desigualdade entre dois valores no JS?", options: ["!=", "==", "=>", "="], answer: "!=" },
  { id: 3, text: "Qual o retorno da expressão (5 != 5) no console?", options: ["false", "true", "null", "NaN"], answer: "false" },
  { id: 4, text: "Qual a principal diferença entre os operadores '=' e '==' em JavaScript?", options: ["'=' atribui valor e '==' realiza comparação de igualdade.", "'=' compara e '==' atribui.", "Ambos realizam exatamente a mesma função.", "'==' só funciona com números."], answer: "'=' atribui valor e '==' realiza comparação de igualdade." },
  { id: 5, text: "Qual será a saída de 'b' > 'c' no console do navegador?", options: ["false", "true", "error", "undefined"], answer: "false" },
  { id: 6, text: "O que é retornado ao testar 'e' > 'c' em JavaScript?", options: ["true", "false", "null", "NaN"], answer: "true" },
  { id: 7, text: "Qual o resultado de 18 > 6 no JS?", options: ["true", "false", "18", "6"], answer: "true" },
  { id: 8, text: "Para abrir as ferramentas do desenvolvedor na aba Console no Chrome, qual o atalho padrão?", options: ["Ctrl + Shift + J", "Ctrl + Alt + Del", "Ctrl + P", "Alt + F4"], answer: "Ctrl + Shift + J" },
  { id: 9, text: "O operador '>=' significa:", options: ["Maior ou igual", "Menor ou igual", "Diferente", "Estritamente igual"], answer: "Maior ou igual" },
  { id: 10, text: "Qual das opções representa o operador de menor ou igual?", options: ["<=", "=>", "=<", "!="], answer: "<=" },
  { id: 11, code: "let idade = 21;\nvar resposta = (idade = 21);", text: "Na instrução var idade = 21, o operador '=' está fazendo:", options: ["Uma atribuição de valor à variável", "Uma comparação de igualdade", "Uma verificação condicional", "Uma conversão para texto"], answer: "Uma atribuição de valor à variável" },
  { id: 12, code: "var x = 10;\nif (x > 5) {\n  alert('Maior');\n} else {\n  alert('Menor');\n}", text: "Qual mensagem será exibida na tela pelo código acima?", options: ["Maior", "Menor", "Nenhuma", "Erro de sintaxe"], answer: "Maior" },
  { id: 13, text: "A estrutura de controle 'if' só executa o bloco dentro das chaves se a condição for:", options: ["true", "false", "0", "null"], answer: "true" },
  { id: 14, text: "Qual função do JS é usada para converter uma entrada de texto em número inteiro?", options: ["parseInt()", "toString()", "alert()", "console.log()"], answer: "parseInt()" },
  { id: 15, code: "var senha = '2112';\nvar tentativa = '2112';\nif (tentativa == senha) {\n  // Bloco A\n} else {\n  // Bloco B\n}", text: "Qual bloco será executado?", options: ["Bloco A", "Bloco B", "Ambos os blocos", "Nenhum bloco"], answer: "Bloco A" },
  { id: 16, text: "O comando 'else' serve para:", options: ["Executar um bloco alternativo quando o 'if' for falso", "Repetir o código 10 vezes", "Criar uma nova variável", "Encerrar o navegador"], answer: "Executar um bloco alternativo quando o 'if' for falso" },
  { id: 17, code: "var idade = 15;\nif (idade >= 18) {\n  console.log('Liberado');\n}", text: "O que será impresso no console?", options: ["Nada será impresso", "Liberado", "false", "Erro"], answer: "Nada será impresso" },
  { id: 18, text: "Para capturar o valor digitado pelo usuário em um input com id 'idade', usamos:", options: ["document.getElementById('idade').value", "document.value('idade')", "getElementById.value('idade')", "input.idade.getValue()"], answer: "document.getElementById('idade').value" },
  { id: 19, text: "Em um teste condicional, o que acontece quando o teste 'if' resulta em false e NÃO há um 'else'?", options: ["O programa pula o bloco e continua a execução", "O programa trava", "Abre uma janela de alerta de erro", "O código entra em loop"], answer: "O programa pula o bloco e continua a execução" },
  { id: 20, code: "if (10 == '10') { console.log('Sim'); }", text: "Qual a saída deste código?", options: ["Sim", "Não imprime nada", "Erro de tipo", "false"], answer: "Sim" },
  { id: 21, text: "O que caracteriza o aninhamento de estruturas 'if / else'?", options: ["Colocar uma estrutura 'if/else' dentro de outra", "Criar múltiplos arquivos HTML", "Usar apenas a palavra 'else' no script", "Declarar variáveis globais"], answer: "Colocar uma estrutura 'if/else' dentro de outra" },
  { id: 22, code: "let idade = 70;\nif (idade >= 18) {\n  if (idade >= 65) {\n    console.log('A');\n  } else {\n    console.log('B');\n  }\n}", text: "O que será impresso no console?", options: ["A", "B", "A e B", "Nada"], answer: "A" },
  { id: 23, code: "let idade = 20;\nif (idade >= 18) {\n  if (idade >= 65) {\n    console.log('A');\n  } else {\n    console.log('B');\n  }\n}", text: "Com idade = 20, qual a saída impressa?", options: ["B", "A", "Menor de idade", "Erro"], answer: "B" },
  { id: 24, code: "let idade = 14;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Facultativo');\n  }\n}", text: "Para idade = 14, qual o alerta exibido?", options: ["Não vota", "Facultativo", "Obrigatório", "Nenhum"], answer: "Não vota" },
  { id: 25, code: "let idade = 17;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Facultativo');\n  }\n}", text: "Para idade = 17, qual o alerta exibido?", options: ["Facultativo", "Não vota", "Obrigatório", "Erro"], answer: "Facultativo" },
  { id: 26, text: "Para verificar se um número é positivo, negativo ou nulo, é necessário utilizar:", options: ["Estruturas condicionais aninhadas (ou encadeadas)", "Apenas um operador de atribuição", "Uma tag <head> no HTML", "O atalho Ctrl+Shift+J"], answer: "Estruturas condicionais aninhadas (ou encadeadas)" },
  { id: 27, code: "let num = 0;\nif (num > 0) {\n  console.log('Positivo');\n} else {\n  if (num < 0) {\n    console.log('Negativo');\n  } else {\n    console.log('Nulo');\n  }\n}", text: "Com num = 0, qual será o resultado?", options: ["Nulo", "Positivo", "Negativo", "Zero"], answer: "Nulo" },
  { id: 28, text: "Boa prática recomendada para manter o código com 'if/else' aninhados legível:", options: ["Manter a indentação (alinhamento vertical) organizada", "Escrever todo o JS na mesma linha", "Não usar chaves {}", "Usar nomes de variáveis com apenas uma letra"], answer: "Manter a indentação (alinhamento vertical) organizada" },
  { id: 29, code: "let n1 = 10, n2 = 10;\nif (n1 > n2) {\n  res = 'Maior';\n} else if (n1 < n2) {\n  res = 'Menor';\n} else {\n  res = 'Igual';\n}", text: "Qual o valor da variável 'res'?", options: ["Igual", "Maior", "Menor", "undefined"], answer: "Igual" },
  { id: 30, text: "Se um teste interno em um aninhamento falhar, o programa executará o bloco:", options: ["'else' associado àquele 'if' interno específico", "Todo o arquivo HTML novamente", "O primeiro 'if' do script", "Nenhum código futuro"], answer: "'else' associado àquele 'if' interno específico" }
];

// ==========================================
// 3B. BANCO DE 30 QUESTÕES (PROVA 2 - AULAS 09, 10, 11 E JS GERAL)
// ==========================================
const questionBankP2 = [
  { id: 101, text: "No JavaScript, por que a expressão 5 == '5' retorna true?", options: ["Porque o JS converte automaticamente a string para número antes de comparar", "Porque '5' e 5 ocupam o mesmo espaço na memória física", "Porque o operador == ignora qualquer tipo de erro de sintaxe", "Porque números e textos são idênticos em todas as linguagens"], answer: "Porque o JS converte automaticamente a string para número antes de comparar" },
  { id: 102, text: "Quais são os dois únicos valores possíveis retornados por uma operação de comparação em JavaScript?", options: ["true ou false", "0 ou 1", "sim ou não", "null ou undefined"], answer: "true ou false" },
  { id: 103, text: "Qual será a saída no Console do Chrome ao digitar: 1 != 2", options: ["true", "false", "1", "SyntaxError"], answer: "true" },
  { id: 104, text: "Ao testar comparações entre letras no Console do navegador, qual será o resultado de 'a' > 'z'?", options: ["false", "true", "NaN", "undefined"], answer: "false" },
  { id: 105, text: "Em um formulário HTML, qual atributo de um campo <input> oculta os caracteres digitados (como em uma tela de senha)?", options: ["type=\"password\"", "type=\"hidden\"", "type=\"secret\"", "type=\"text\""], answer: "type=\"password\"" },
  { id: 106, text: "Qual evento HTML é utilizado em uma tag <button> para disparar uma função JavaScript ao ser clicado?", options: ["onclick", "onchange", "onhover", "onsubmit"], answer: "onclick" },
  { id: 107, code: "var idade = parseInt(document.getElementById('idade').value);\nvar faltam = 65 - idade;", text: "No desafio da aposentadoria (Aula 10), se o usuário digitar 50, qual será o valor armazenado na variável 'faltam'?", options: ["15", "65", "50", "-15"], answer: "15" },
  { id: 108, code: "var idade = 68;\nif (idade >= 65) {\n  alert('Pode aposentar');\n} else {\n  alert('Ainda precisa trabalhar');\n}", text: "Com base no código acima, qual mensagem será exibida para idade = 68?", options: ["Pode aposentar", "Ainda precisa trabalhar", "Nenhuma mensagem", "Erro de execução"], answer: "Pode aposentar" },
  { id: 109, text: "Por que precisamos usar parseInt() ao capturar um número digitado em um <input> HTML antes de fazer cálculos?", options: ["Porque valores vindos de inputs HTML chegam originalmente como texto (string)", "Porque o comando alert() só aceita números inteiros", "Para arredondar o texto para letras maiúsculas", "Porque o JavaScript não aceita variáveis sem parseInt()"], answer: "Porque valores vindos de inputs HTML chegam originalmente como texto (string)" },
  { id: 110, code: "var tentativa = '1234';\nvar senha = '2112';\nif (tentativa == senha) {\n  alert('Acesso permitido');\n} else {\n  alert('Senha incorreta');\n}", text: "Ao executar este script de login, qual alerta aparecerá na tela?", options: ["Senha incorreta", "Acesso permitido", "2112", "Nenhum alerta"], answer: "Senha incorreta" },
  { id: 111, text: "Na estrutura de decisão das eleições (Aula 11), para uma pessoa de 16 anos, qual é a situação do voto?", options: ["Voto facultativo", "Não pode votar", "Voto obrigatório", "Apenas voto em trânsito"], answer: "Voto facultativo" },
  { id: 112, code: "var idade = 66;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Facultativo');\n  } else {\n    if (idade > 65) {\n      alert('Facultativo');\n    } else {\n      alert('Obrigatório');\n    }\n  }\n}", text: "Seguindo a lógica encadeada da Aula 11, qual alerta será exibido para idade = 66?", options: ["Facultativo", "Obrigatório", "Não vota", "Erro de aninhamento"], answer: "Facultativo" },
  { id: 113, code: "var idade = 35;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Facultativo');\n  } else {\n    if (idade > 65) {\n      alert('Facultativo');\n    } else {\n      alert('Obrigatório');\n    }\n  }\n}", text: "Para um cidadão com idade = 35, qual mensagem o sistema exibirá?", options: ["Obrigatório", "Facultativo", "Não vota", "Nenhuma"], answer: "Obrigatório" },
  { id: 114, text: "No desafio 'positividade.html' (Aula 11), quais são as três classificações possíveis para um número digitado?", options: ["Positivo, negativo ou nulo", "Par, ímpar ou primo", "Inteiro, real ou texto", "Maior, menor ou diferente"], answer: "Positivo, negativo ou nulo" },
  { id: 115, code: "var num = -8;\nif (num > 0) {\n  alert('Positivo');\n} else {\n  if (num < 0) {\n    alert('Negativo');\n  } else {\n    alert('Nulo');\n  }\n}", text: "Qual saída será produzida pelo código acima?", options: ["Negativo", "Positivo", "Nulo", "undefined"], answer: "Negativo" },
  { id: 116, text: "No desafio 'comparacao.html' (Aula 11), o programa solicita dois números e verifica se o primeiro é:", options: ["Maior, menor ou igual ao segundo", "Somado ou subtraído do segundo", "Divisível pelo segundo", "Diferente de zero"], answer: "Maior, menor ou igual ao segundo" },
  { id: 117, code: "var a = 15;\nvar b = 20;\nif (a > b) {\n  console.log('Primeiro maior');\n} else {\n  if (a < b) {\n    console.log('Primeiro menor');\n  } else {\n    console.log('Iguais');\n  }\n}", text: "O que será impresso no console?", options: ["Primeiro menor", "Primeiro maior", "Iguais", "false"], answer: "Primeiro menor" },
  { id: 118, text: "Em HTML, dentro de qual tag costumamos inserir o código JavaScript diretamente na página?", options: ["<script>", "<style>", "<link>", "<meta>"], answer: "<script>" },
  { id: 119, text: "Qual operador realiza a concatenação (junção) de um texto com o valor de uma variável dentro de um alert() em JS?", options: ["Sinal de mais ( + )", "Asterisco ( * )", "Ponto e vírgula ( ; )", "Dois pontos ( : )"], answer: "Sinal de mais ( + )" },
  { id: 120, code: "var nome = 'Carlos';\nalert('Olá ' + nome + '!');", text: "Qual mensagem será exibida na caixa de alerta?", options: ["Olá Carlos!", "Olá nome!", "Carlos", "Olá + nome + !"], answer: "Olá Carlos!" },
  { id: 121, text: "Para que serve o ponto e vírgula ( ; ) ao final das instruções em JavaScript?", options: ["Indicar o encerramento de uma instrução/comando", "Criar um comentário no código", "Multiplicar dois valores", "Abrir um bloco condicional"], answer: "Indicar o encerramento de uma instrução/comando" },
  { id: 122, text: "Qual método exibe uma caixa de diálogo pop-up com uma mensagem e um botão 'OK' no navegador?", options: ["alert()", "console.log()", "parseInt()", "getElementById()"], answer: "alert()" },
  { id: 123, text: "Qual comando é usado para escrever mensagens de depuração diretamente na aba Console do DevTools?", options: ["console.log()", "alert()", "document.write()", "prompt()"], answer: "console.log()" },
  { id: 124, code: "var x = 10;\nx = 25;\nconsole.log(x);", text: "Qual valor será exibido no console ao executar este código?", options: ["25", "10", "35", "Erro de redeclaração"], answer: "25" },
  { id: 125, text: "Qual será o resultado da comparação: 10 <= 10", options: ["true", "false", "10", "NaN"], answer: "true" },
  { id: 126, text: "Qual será o resultado da comparação: 7 < 3", options: ["false", "true", "7", "3"], answer: "false" },
  { id: 127, text: "Em um código JavaScript, o que delimita o início e o fim do bloco de instruções de uma function?", options: ["Chaves { }", "Colchetes [ ]", "Aspas \" \"", "Sinais de menor e maior < >"], answer: "Chaves { }" },
  { id: 128, text: "Por que devemos alinhar verticalmente cada par de 'if' e 'else' ao programar?", options: ["Para facilitar a leitura e evitar erros de lógica no aninhamento", "Porque o navegador não executa códigos desalinhados", "Para diminuir o tamanho do arquivo em bytes", "Para transformar o código em HTML automaticamente"], answer: "Para facilitar a leitura e evitar erros de lógica no aninhamento" },
  { id: 129, code: "var nota = 6;\nif (nota >= 6) {\n  console.log('Aprovado');\n}", text: "Com nota = 6, qual será o comportamento do programa?", options: ["Imprime 'Aprovado' no console", "Não imprime nada", "Gera erro pois 6 não é maior que 6", "Imprime 'Reprovado'"], answer: "Imprime 'Aprovado' no console" },
  { id: 130, text: "Qual das opções representa uma declaração válida de variável em JavaScript?", options: ["var idade = 16;", "var 1idade = 16;", "var idade aluno = 16;", "16 = var idade;"], answer: "var idade = 16;" }
];

// ==========================================
// 3C. BANCO PODEROSO DE 50 QUESTÕES INÉDITAS — RECUPERAÇÃO PROVA 2 (25 SORTEADAS)
// ==========================================
const questionBankRecP2 = [
  // --- BLOCO 1: OPERADORES RELACIONAIS, COERÇÃO E CONSOLE (1 a 14) ---
  {
    id: 201,
    text: "No Console do Google Chrome, qual será o retorno exato da expressão booleana: 12 >= 12",
    options: ["true", "false", "12", "SyntaxError"],
    answer: "true"
  },
  {
    id: 202,
    text: "Qual será a saída no Console do navegador ao avaliar a desigualdade: '10' != 10",
    options: ["false", "true", "10", "undefined"],
    answer: "false"
  },
  {
    id: 203,
    text: "Por que a expressão 0 == '0' retorna true em JavaScript?",
    options: [
      "Porque o operador '==' converte os tipos automaticamente (coerção de tipo) antes de comparar os valores.",
      "Porque o zero é ignorado pelo interpretador do Chrome.",
      "Porque strings com um único caractere são tratadas como números.",
      "Porque '=' e '==' fazem a mesma operação."
    ],
    answer: "Porque o operador '==' converte os tipos automaticamente (coerção de tipo) antes de comparar os valores."
  },
  {
    id: 204,
    text: "Ao comparar textos em ordem alfabética (tabela Unicode/ASCII) no Console do JS, qual será o resultado de: 'maria' > 'ana'",
    options: ["true", "false", "NaN", "TypeError"],
    answer: "true"
  },
  {
    id: 205,
    text: "Qual será a saída no Console do navegador ao executar: 'g' < 'd'",
    options: ["false", "true", "g", "d"],
    answer: "false"
  },
  {
    id: 206,
    code: "var a = 8;\nvar b = 12;\nconsole.log(a != b);",
    text: "O que aparecerá na aba Console ao rodar esse trecho?",
    options: ["true", "false", "8", "12"],
    answer: "true"
  },
  {
    id: 207,
    code: "var pontos = 100;\nvar meta = 100;\nconsole.log(pontos < meta);",
    text: "Qual será o resultado impresso no console?",
    options: ["false", "true", "100", "undefined"],
    answer: "false"
  },
  {
    id: 208,
    text: "Qual operador relacional deve ser usado para verificar se a idade de um usuário é no máximo 17 anos?",
    options: ["idade <= 17", "idade >= 17", "idade == 17", "idade != 17"],
    answer: "idade <= 17"
  },
  {
    id: 209,
    code: "var x = 5;\nvar y = (x == 10);\nconsole.log(y);",
    text: "Qual valor booleano será armazenado na variável 'y' e exibido no console?",
    options: ["false", "true", "10", "5"],
    answer: "false"
  },
  {
    id: 210,
    text: "Qual erro lógico ocorre se um estudante escrever `if (senha = '2112')` em vez de `if (senha == '2112')`?",
    options: [
      "Ele estará atribuindo '2112' à variável 'senha' em vez de comparar, fazendo o teste sempre resultar verdadeiro.",
      "O navegador fechará a aba imediatamente.",
      "A senha será apagada da memória RAM.",
      "Nenhum erro, pois '=' e '==' são idênticos dentro do 'if'."
    ],
    answer: "Ele estará atribuindo '2112' à variável 'senha' em vez de comparar, fazendo o teste sempre resultar verdadeiro."
  },
  {
    id: 211,
    text: "Qual atalho de teclado abre diretamente o painel DevTools na aba Console do Google Chrome no Windows/Linux?",
    options: ["Ctrl + Shift + J", "Ctrl + Shift + N", "Ctrl + S", "Alt + Tab"],
    answer: "Ctrl + Shift + J"
  },
  {
    id: 212,
    code: "console.log(25 >= 30);",
    text: "Qual o retorno exibido no Console?",
    options: ["false", "true", "25", "30"],
    answer: "false"
  },
  {
    id: 213,
    text: "Qual expressão verifica corretamente se uma variável `numero` é diferente de zero?",
    options: ["numero != 0", "numero =! 0", "numero == 0", "numero <> 0"],
    answer: "numero != 0"
  },
  {
    id: 214,
    code: "var letra1 = 'z';\nvar letra2 = 'm';\nconsole.log(letra1 > letra2);",
    text: "Qual será o resultado impresso no console?",
    options: ["true", "false", "z", "m"],
    answer: "true"
  },

  // --- BLOCO 2: INTEGRAÇÃO HTML + DOM + PARSEINT + EVENTOS (15 a 28) ---
  {
    id: 215,
    code: "<input type=\"text\" id=\"campoNome\">\n<button onclick=\"saudar()\">Enviar</button>",
    text: "Dentro da função `saudar()`, qual comando captura o texto digitado pelo usuário no campo acima?",
    options: [
      "document.getElementById('campoNome').value",
      "document.getElementById('campoNome').text",
      "document.getValue('campoNome')",
      "campoNome.innerHTML"
    ],
    answer: "document.getElementById('campoNome').value"
  },
  {
    id: 216,
    code: "var n1 = document.getElementById('num1').value;\nvar n2 = document.getElementById('num2').value;\nalert(n1 + n2);",
    text: "Se o usuário digitar 4 no primeiro input e 6 no segundo, o que o `alert` exibirá sem o uso de `parseInt()`?",
    options: ["46", "10", "24", "NaN"],
    answer: "46"
  },
  {
    id: 217,
    text: "Qual função nativa do JavaScript converte a string `'42'` capturada de um `<input>` no número inteiro `42`?",
    options: ["parseInt('42')", "alert('42')", "String(42)", "document.write('42')"],
    answer: "parseInt('42')"
  },
  {
    id: 218,
    code: "<input type=\"password\" id=\"senhaUsuario\">",
    text: "Qual é o efeito visual do atributo `type=\"password\"` nesse elemento HTML?",
    options: [
      "Oculta os caracteres digitados exibindo bolinhas ou asteriscos na tela.",
      "Criptografa automaticamente o arquivo HTML no servidor.",
      "Bloqueia a digitação de números no campo.",
      "Envia a senha por e-mail para o administrador."
    ],
    answer: "Oculta os caracteres digitados exibindo bolinhas ou asteriscos na tela."
  },
  {
    id: 219,
    text: "Em uma página HTML, qual atributo do botão executa a função `verificar()` no momento em que o usuário clica nele?",
    options: ["onclick=\"verificar()\"", "onpress=\"verificar()\"", "onload=\"verificar()\"", "href=\"verificar()\""],
    answer: "onclick=\"verificar()\""
  },
  {
    id: 220,
    code: "var anos = 12;\nalert('Faltam ' + anos + ' anos para você se aposentar!');",
    text: "Qual mensagem exata aparecerá na janela de alerta?",
    options: [
      "Faltam 12 anos para você se aposentar!",
      "Faltam anos anos para você se aposentar!",
      "Faltam + 12 + anos para você se aposentar!",
      "12"
    ],
    answer: "Faltam 12 anos para você se aposentar!"
  },
  {
    id: 221,
    text: "Por que o atributo `id` de um `<input>` deve ser único na página HTML?",
    options: [
      "Para que `document.getElementById(...)` localize exatamente o campo desejado sem ambiguidade.",
      "Porque o navegador não abre páginas com dois inputs.",
      "Para deixar a borda do campo vermelha.",
      "Para dispensar o uso da tag `<script>`."
    ],
    answer: "Para que `document.getElementById(...)` localize exatamente o campo desejado sem ambiguidade."
  },
  {
    id: 222,
    code: "var valorTexto = '25';\nvar idade = parseInt(valorTexto);\nvar resultado = idade + 5;",
    text: "Qual será o valor final da variável `resultado`?",
    options: ["30", "255", "25", "NaN"],
    answer: "30"
  },
  {
    id: 223,
    text: "Onde o código JavaScript interno de uma página simples deve ser escrito no documento HTML?",
    options: ["Dentro das tags <script> ... </script>", "Dentro das tags <style> ... </style>", "Dentro da tag <title> ... </title>", "Dentro de um comentário <!-- ... -->"],
    answer: "Dentro das tags <script> ... </script>"
  },
  {
    id: 224,
    code: "function mostrarMensagem() {\n  alert('Bem-vindo!');\n}",
    text: "O que acontece se você declarar essa função no `<script>`, mas NÃO chamá-la em nenhum evento (como `onclick`) nem no código?",
    options: [
      "A função fica definida na memória, mas o alerta não é exibido até que ela seja invocada.",
      "O alerta aparece 3 vezes ao carregar a página.",
      "O navegador exibe um erro fatal de sintaxe.",
      "A página fica totalmente em branco."
    ],
    answer: "A função fica definida na memória, mas o alerta não é exibido até que ela seja invocada."
  },
  {
    id: 225,
    text: "Qual método exibe uma mensagem discreta apenas na aba Console do desenvolvedor, sem interromper o usuário com uma janela pop-up?",
    options: ["console.log()", "alert()", "confirm()", "prompt()"],
    answer: "console.log()"
  },
  {
    id: 226,
    code: "var preco = '15';\nvar qtd = 2;\nconsole.log(parseInt(preco) * qtd);",
    text: "O que será exibido no console?",
    options: ["30", "152", "17", "NaN"],
    answer: "30"
  },
  {
    id: 227,
    text: "Qual caractere delimita o início e o fim do corpo de instruções de uma `function` ou de um bloco `if` em JavaScript?",
    options: ["Chaves { }", "Parênteses ( )", "Colchetes [ ]", "Barras / /"],
    answer: "Chaves { }"
  },
  {
    id: 228,
    code: "var nome = 'Ana';\nnome = 'Beatriz';\nalert(nome);",
    text: "Qual nome será exibido no alerta?",
    options: ["Beatriz", "Ana", "Ana Beatriz", "undefined"],
    answer: "Beatriz"
  },

  // --- BLOCO 3: ESTRUTURAS CONDICIONAIS SIMPLES E COMPOSTAS (29 a 39) ---
  {
    id: 229,
    code: "var idade = parseInt(document.getElementById('idade').value);\nif (idade >= 65) {\n  alert('Já pode se aposentar!');\n} else {\n  var faltam = 65 - idade;\n  alert('Faltam ' + faltam + ' anos.');\n}",
    text: "No exercício da aposentadoria (Aula 10), se o usuário digitar 65, qual alerta será exibido?",
    options: ["Já pode se aposentar!", "Faltam 0 anos.", "Faltam 65 anos.", "Nenhum alerta."],
    answer: "Já pode se aposentar!"
  },
  {
    id: 230,
    code: "var idade = 42;\nif (idade >= 65) {\n  alert('Aposentado');\n} else {\n  var faltam = 65 - idade;\n  alert('Faltam ' + faltam + ' anos.');\n}",
    text: "Para `idade = 42`, qual mensagem aparecerá na tela?",
    options: ["Faltam 23 anos.", "Faltam 42 anos.", "Aposentado", "Faltam 18 anos."],
    answer: "Faltam 23 anos."
  },
  {
    id: 231,
    code: "var senhaCadastrada = 'cesf2026';\nvar digitada = 'CESF2026';\nif (digitada == senhaCadastrada) {\n  alert('OK');\n} else {\n  alert('Negado');\n}",
    text: "Considerando que JavaScript diferencia letras maiúsculas de minúsculas (*case-sensitive*), qual alerta será exibido?",
    options: ["Negado", "OK", "cesf2026", "Erro"],
    answer: "Negado"
  },
  {
    id: 232,
    code: "var temp = 38;\nif (temp > 37) {\n  console.log('Febre');\n}",
    text: "Se alterarmos `temp` para `36`, o que acontecerá ao executar o código?",
    options: [
      "Nada será impresso no console, pois a condição é falsa e não há bloco else.",
      "Imprimirá 'Febre' mesmo assim.",
      "Ocorrerá erro por falta do comando else.",
      "Imprimirá 'Normal' automaticamente."
    ],
    answer: "Nada será impresso no console, pois a condição é falsa e não há bloco else."
  },
  {
    id: 233,
    text: "Em uma estrutura `if (condicao) { Bloco 1 } else { Bloco 2 }`, é possível que ambos os blocos sejam executados na mesma chamada?",
    options: [
      "Não, pois ou a condição é verdadeira (executa Bloco 1) ou é falsa (executa Bloco 2).",
      "Sim, sempre que a condição for igual a zero.",
      "Sim, se não colocarmos ponto e vírgula.",
      "Sim, quando usamos variáveis globais."
    ],
    answer: "Não, pois ou a condição é verdadeira (executa Bloco 1) ou é falsa (executa Bloco 2)."
  },
  {
    id: 234,
    code: "var nota = 5.5;\nif (nota >= 6.0) {\n  res = 'Aprovado';\n} else {\n  res = 'Recuperação';\n}",
    text: "Qual será o conteúdo da variável `res` após a execução?",
    options: ["Recuperação", "Aprovado", "5.5", "undefined"],
    answer: "Recuperação"
  },
  {
    id: 235,
    code: "var saldo = 50;\nvar compra = 50;\nif (saldo >= compra) {\n  console.log('Compra autorizada');\n} else {\n  console.log('Saldo insuficiente');\n}",
    text: "Qual saída será produzida?",
    options: ["Compra autorizada", "Saldo insuficiente", "0", "false"],
    answer: "Compra autorizada"
  },
  {
    id: 236,
    text: "Qual condição testa corretamente se um número armazenado em `n` é maior que 100?",
    options: ["if (n > 100)", "if (n < 100)", "if (n = 100)", "if (100 > n)"],
    answer: "if (n > 100)"
  },
  {
    id: 237,
    code: "var velocidade = 85;\nif (velocidade > 80) {\n  alert('Multado!');\n} else {\n  alert('Dentro do limite');\n}",
    text: "Qual mensagem será exibida para `velocidade = 85`?",
    options: ["Multado!", "Dentro do limite", "85", "Nenhuma"],
    answer: "Multado!"
  },
  {
    id: 238,
    text: "No comando `if (condicao)`, onde a condição lógica deve ser escrita?",
    options: ["Entre parênteses ( )", "Entre chaves { }", "Entre colchetes [ ]", "Após a palavra else"],
    answer: "Entre parênteses ( )"
  },
  {
    id: 239,
    code: "var ativo = false;\nif (ativo == true) {\n  console.log('Ligado');\n} else {\n  console.log('Desligado');\n}",
    text: "O que será impresso no console?",
    options: ["Desligado", "Ligado", "true", "false"],
    answer: "Desligado"
  },

  // --- BLOCO 4: ESTRUTURAS ANINHADAS E DESAFIOS DA AULA 11 (40 a 50) ---
  {
    id: 240,
    code: "var idade = 15;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Voto facultativo');\n  } else {\n    if (idade > 65) {\n      alert('Voto facultativo');\n    } else {\n      alert('Voto obrigatório');\n    }\n  }\n}",
    text: "Na regra eleitoral da Aula 11, qual alerta será exibido para `idade = 15`?",
    options: ["Não vota", "Voto facultativo", "Voto obrigatório", "Nenhum alerta"],
    answer: "Não vota"
  },
  {
    id: 241,
    code: "var idade = 18;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Voto facultativo');\n  } else {\n    if (idade > 65) {\n      alert('Voto facultativo');\n    } else {\n      alert('Voto obrigatório');\n    }\n  }\n}",
    text: "Para uma pessoa que acabou de completar `idade = 18`, qual alerta o algoritmo da Aula 11 exibe?",
    options: ["Voto obrigatório", "Voto facultativo", "Não vota", "Erro de lógica"],
    answer: "Voto obrigatório"
  },
  {
    id: 242,
    code: "var idade = 72;\nif (idade < 16) {\n  alert('Não vota');\n} else {\n  if (idade < 18) {\n    alert('Voto facultativo');\n  } else {\n    if (idade > 65) {\n      alert('Voto facultativo');\n    } else {\n      alert('Voto obrigatório');\n    }\n  }\n}",
    text: "Para um idoso com `idade = 72`, qual é o resultado exibido pelo código?",
    options: ["Voto facultativo", "Voto obrigatório", "Não vota", "undefined"],
    answer: "Voto facultativo"
  },
  {
    id: 243,
    code: "var num = 0;\nif (num > 0) {\n  alert('Positivo');\n} else {\n  if (num < 0) {\n    alert('Negativo');\n  } else {\n    alert('Nulo');\n  }\n}",
    text: "No desafio `positividade.html` (Aula 11), por que o `0` cai no último `else` ('Nulo')?",
    options: [
      "Porque 0 não é maior que 0 (falso no 1º if) e também não é menor que 0 (falso no 2º if).",
      "Porque o JavaScript não reconhece o número zero.",
      "Porque o comando alert() só aceita textos positivos.",
      "Porque o operador '>' ignora números pares."
    ],
    answer: "Porque 0 não é maior que 0 (falso no 1º if) e também não é menor que 0 (falso no 2º if)."
  },
  {
    id: 244,
    code: "var num = -14;\nif (num > 0) {\n  alert('Positivo');\n} else {\n  if (num < 0) {\n    alert('Negativo');\n  } else {\n    alert('Nulo');\n  }\n}",
    text: "Se o usuário digitar `-14`, qual saída será exibida?",
    options: ["Negativo", "Positivo", "Nulo", "-14"],
    answer: "Negativo"
  },
  {
    id: 245,
    code: "var n1 = 30;\nvar n2 = 30;\nif (n1 > n2) {\n  alert('O primeiro é maior');\n} else {\n  if (n1 < n2) {\n    alert('O segundo é maior');\n  } else {\n    alert('Os dois são iguais');\n  }\n}",
    text: "No desafio `comparacao.html` (Aula 11), com `n1 = 30` e `n2 = 30`, qual mensagem será exibida?",
    options: ["Os dois são iguais", "O primeiro é maior", "O segundo é maior", "Nenhuma mensagem"],
    answer: "Os dois são iguais"
  },
  {
    id: 246,
    code: "var n1 = 12;\nvar n2 = 45;\nif (n1 > n2) {\n  alert('O primeiro é maior');\n} else {\n  if (n1 < n2) {\n    alert('O segundo é maior');\n  } else {\n    alert('Os dois são iguais');\n  }\n}",
    text: "Com `n1 = 12` e `n2 = 45`, qual alerta aparecerá na tela?",
    options: ["O segundo é maior", "O primeiro é maior", "Os dois são iguais", "false"],
    answer: "O segundo é maior"
  },
  {
    id: 247,
    text: "Por que precisamos de estruturas condicionais aninhadas (um `if/else` dentro de outro `else`) nos problemas da Aula 11?",
    options: [
      "Porque há 3 ou mais cenários possíveis (ex.: Positivo, Negativo ou Nulo), e um único if/else simples decide apenas entre 2 caminhos.",
      "Porque o JavaScript só permite 10 linhas por arquivo.",
      "Para transformar variáveis numéricas em strings automaticamente.",
      "Porque o navegador bloqueia programas sem aninhamento."
    ],
    answer: "Porque há 3 ou mais cenários possíveis (ex.: Positivo, Negativo ou Nulo), e um único if/else simples decide apenas entre 2 caminhos."
  },
  {
    id: 248,
    text: "Qual é o principal risco de programar vários `if / else` aninhados sem indentação (recuo de espaços/Tab)?",
    options: [
      "Perder a referência visual de qual `else` pertence a qual `if` e esquecer de fechar alguma chave `}`.",
      "Aumentar o consumo de bateria do monitor.",
      "Mudar a cor de fundo da página HTML.",
      "Converter todos os números em booleanos."
    ],
    answer: "Perder a referência visual de qual `else` pertence a qual `if` e esquecer de fechar alguma chave `}`."
  },
  {
    id: 249,
    code: "var media = 8.5;\nif (media >= 9) {\n  console.log('Conceito A');\n} else {\n  if (media >= 7) {\n    console.log('Conceito B');\n  } else {\n    console.log('Conceito C');\n  }\n}",
    text: "Com `media = 8.5`, o que será impresso no console?",
    options: ["Conceito B", "Conceito A", "Conceito C", "Conceito A e B"],
    answer: "Conceito B"
  },
  {
    id: 250,
    code: "var x = 10;\nif (x > 20) {\n  console.log('Bloco 1');\n} else {\n  if (x > 5) {\n    console.log('Bloco 2');\n  } else {\n    console.log('Bloco 3');\n  }\n}",
    text: "Qual bloco será executado quando `x = 10`?",
    options: ["Bloco 2", "Bloco 1", "Bloco 3", "Nenhum bloco"],
    answer: "Bloco 2"
  }
];

// Variáveis Globais
let selectedStudent = "";
let currentExamMode = ""; // "P1", "REC", "P2" ou "REC_P2"
let selectedQuestions = [];
let focusLossCount = 0;
let consolidatedRows = [];
let examGraceUntil = 0;

// ==========================================
// FUNÇÕES DE NORMALIZAÇÃO E BUSCA
// ==========================================
function makeFirebaseKey(studentName) {
  return studentName.replace(/[^a-zA-Z0-9]/g, "_");
}

function normalizeLetters(str) {
  if (!str) return "";
  return str
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .trim();
}

function findStudentRecord(dataObj, targetStudentName) {
  if (!dataObj) return null;

  const exactKey = makeFirebaseKey(targetStudentName);
  if (dataObj[exactKey]) return dataObj[exactKey];

  const targetLetters = normalizeLetters(targetStudentName);

  for (const [key, value] of Object.entries(dataObj)) {
    if (!value) continue;
    if (value.studentName === targetStudentName) return value;
    if (normalizeLetters(value.studentName) === targetLetters) return value;
    if (normalizeLetters(key) === targetLetters) return value;
  }
  return null;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ==========================================
// 4. MÓDULO DE SEGURANÇA E ANTI-COLA
// ==========================================
function applySecurityMeasures() {
  document.addEventListener("contextmenu", (e) => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (cardQuiz && cardQuiz.style.display !== "none") {
      e.preventDefault();
      alert("O clique com o botão direito está desativado durante a avaliação.");
    }
  });

  document.addEventListener("keydown", (e) => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (!cardQuiz || cardQuiz.style.display === "none") return;

    if (e.key === "PrintScreen" || e.keyCode === 44) {
      e.preventDefault();
      alert("Capturas de tela não são permitidas nesta avaliação.");
      return false;
    }

    if (
      (e.ctrlKey && (e.key === "c" || e.key === "C" || e.key === "u" || e.key === "U" || e.key === "p" || e.key === "P" || e.key === "a" || e.key === "A")) ||
      (e.ctrlKey && e.shiftKey && ["i", "I", "j", "J", "c", "C"].includes(e.key)) ||
      e.key === "F12"
    ) {
      e.preventDefault();
      alert("Este atalho foi desativado por questões de segurança da avaliação.");
      return false;
    }
  });

  document.addEventListener("visibilitychange", () => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (cardQuiz && cardQuiz.style.display !== "none") {
      if (Date.now() < examGraceUntil) return;

      if (document.hidden) {
        focusLossCount++;
        cardQuiz.classList.add("blur-protection");
      } else {
        cardQuiz.classList.remove("blur-protection");
        if (currentExamMode === "REC_P2" && focusLossCount >= 3) {
          alert(`🚨 LIMITE DE INFRAÇÕES ATINGIDO (${focusLossCount}/3)!\n\nSua Recuperação da Prova 2 foi encerrada e enviada automaticamente com as respostas marcadas até o momento.`);
          submitQuizAuto();
        } else {
          examGraceUntil = Date.now() + 1200;
          alert(`⚠️ ATENÇÃO ${selectedStudent}!\nVocê saiu da aba da prova ${focusLossCount} vez(es).\n${currentExamMode === "REC_P2" ? "Na 3ª saída de aba, a prova será encerrada e enviada automaticamente!" : "Lembre-se de que a troca de abas é registrada."}`);
        }
      }
    }
  });

  document.addEventListener("copy", (e) => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (cardQuiz && cardQuiz.style.display !== "none") e.preventDefault();
  });
  document.addEventListener("cut", (e) => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (cardQuiz && cardQuiz.style.display !== "none") e.preventDefault();
  });
  document.addEventListener("paste", (e) => {
    const cardQuiz = document.getElementById("cardQuiz");
    if (cardQuiz && cardQuiz.style.display !== "none") e.preventDefault();
  });
}

// ==========================================
// 5. INICIALIZAÇÃO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("studentSelect")) {
    initStudentPage();
    applySecurityMeasures();
  }

  if (document.getElementById("adminTable")) {
    initAdminPage();
  }
});

// ==========================================
// 6. LÓGICA DO ESTUDANTE (PROVA 1, REC 1, PROVA 2 E RECUPERAÇÃO PROVA 2)
// ==========================================
function initStudentPage() {
  const select = document.getElementById("studentSelect");
  
  studentList.forEach(student => {
    const opt = document.createElement("option");
    opt.value = student;
    opt.textContent = student;
    select.appendChild(opt);
  });

  // Injeta dinamicamente o card da Recuperação da Prova 2 no dashboard do aluno
  ensureRecP2Box();

  select.addEventListener("change", renderStudentDashboard);

  document.getElementById("btnAdminAccess").addEventListener("click", () => {
    const pass = prompt("Digite a senha do Administrador:");
    if (pass === "masaju1820") {
      window.location.href = "admin.html";
    } else if (pass !== null) {
      alert("Senha incorreta!");
    }
  });

  document.getElementById("quizForm").addEventListener("submit", submitQuiz);
  
  document.getElementById("btnBackHome").addEventListener("click", () => {
    document.getElementById("cardSuccess").style.display = "none";
    document.getElementById("cardLogin").style.display = "block";
    renderStudentDashboard();
  });
}

function ensureRecP2Box() {
  const boxP2 = document.getElementById("boxProva2");
  if (!boxP2 || document.getElementById("boxRecP2")) return;

  const boxRecP2 = document.createElement("div");
  boxRecP2.id = "boxRecP2";
  boxRecP2.className = "exam-option-box";
  boxRecP2.style.borderLeftColor = "#8e44ad";
  boxP2.parentNode.appendChild(boxRecP2);
}

async function renderStudentDashboard() {
  const select = document.getElementById("studentSelect");
  const dashboard = document.getElementById("studentDashboard");
  selectedStudent = select.value;

  if (!selectedStudent) {
    dashboard.style.display = "none";
    return;
  }

  ensureRecP2Box();

  dashboard.style.display = "block";
  document.getElementById("dashboardTitle").textContent = `Situação de: ${selectedStudent}`;

  const boxP1 = document.getElementById("boxProva1");
  const boxRec = document.getElementById("boxRec");
  const boxP2 = document.getElementById("boxProva2");
  const boxRecP2 = document.getElementById("boxRecP2");

  boxP1.innerHTML = "<p>Consultando banco de dados...</p>";
  boxRec.innerHTML = "";
  boxP2.innerHTML = "";
  if (boxRecP2) boxRecP2.innerHTML = "";

  try {
    const [dataP1, dataRec, dataP2, dataRecP2] = await Promise.all([
      dbGet("evaluations"),
      dbGet("evaluations_rec"),
      dbGet("evaluations_p2"),
      dbGet("evaluations_rec_p2")
    ]);

    const recP1 = findStudentRecord(dataP1, selectedStudent);
    const recRecuperacao = findStudentRecord(dataRec, selectedStudent);
    const recP2 = findStudentRecord(dataP2, selectedStudent);
    const recRecuperacaoP2 = findStudentRecord(dataRecP2, selectedStudent);

    // --- 1. BLOCO PROVA 1 ---
    if (recP1 && recP1.score !== undefined) {
      boxP1.innerHTML = `
        <div class="exam-option-info">
          <h4>1. Prova 1 (15 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recP1.score).toFixed(1)}</strong> / 3,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxP1.innerHTML = `
        <div class="exam-option-info">
          <h4>1. Prova 1 - 2ª Chamada (15 questões)</h4>
          <p>⚠️ Pendente (Você ainda não realizou a Prova 1).</p>
        </div>
        <button class="btn-action" id="btnStartP1">Realizar Prova 1</button>
      `;
      document.getElementById("btnStartP1").addEventListener("click", () => startQuiz("P1"));
    }

    // --- 2. BLOCO RECUPERAÇÃO DA PROVA 1 (25 QUESTÕES - VALE 5,0) ---
    if (!recP1) {
      boxRec.innerHTML = `
        <div class="exam-option-info">
          <h4>2. Recuperação da Prova 1 (25 questões)</h4>
          <p>🔒 Disponível apenas para quem já realizou a Prova 1.</p>
        </div>
        <span style="color: #7f8c8d;">Bloqueada</span>
      `;
    } else if (recRecuperacao && recRecuperacao.score !== undefined) {
      boxRec.innerHTML = `
        <div class="exam-option-info">
          <h4>2. Recuperação da Prova 1 (25 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recRecuperacao.score).toFixed(1)}</strong> / 5,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxRec.innerHTML = `
        <div class="exam-option-info">
          <h4>2. Recuperação da Prova 1 (25 questões)</h4>
          <p>Sorteio de 25 questões do banco da Prova 1 (Vale até 5,0 pontos - 0,2 cada).</p>
        </div>
        <button class="btn-action" id="btnStartRec">Realizar Recuperação P1</button>
      `;
      document.getElementById("btnStartRec").addEventListener("click", () => startQuiz("REC"));
    }

    // --- 3. BLOCO PROVA 2 (15 NOVAS QUESTÕES - PARA TODOS) ---
    if (recP2 && recP2.score !== undefined) {
      boxP2.innerHTML = `
        <div class="exam-option-info">
          <h4>3. Prova 2 - Aulas 09, 10, 11 e JS (15 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recP2.score).toFixed(1)}</strong> / 3,0</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxP2.innerHTML = `
        <div class="exam-option-info">
          <h4>3. Prova 2 - Aulas 09, 10, 11 e JS (15 questões)</h4>
          <p>Avaliação objetiva (Vale até 3,0 pontos - 0,2 cada).</p>
        </div>
        <button class="btn-action" id="btnStartP2">Realizar Prova 2</button>
      `;
      document.getElementById("btnStartP2").addEventListener("click", () => startQuiz("P2"));
    }

    // --- 4. BLOCO RECUPERAÇÃO DA PROVA 2 (25 QUESTÕES - VALE 5,0) ---
    if (!recP2) {
      boxRecP2.innerHTML = `
        <div class="exam-option-info">
          <h4>4. Recuperação da Prova 2 — Conteúdo Completo (25 questões)</h4>
          <p>🔒 Disponível após concluir a Prova 2.</p>
        </div>
        <span style="color: #7f8c8d;">Bloqueada</span>
      `;
    } else if (recRecuperacaoP2 && recRecuperacaoP2.score !== undefined) {
      boxRecP2.innerHTML = `
        <div class="exam-option-info">
          <h4>4. Recuperação da Prova 2 — Conteúdo Completo (25 questões)</h4>
          <p>✅ Concluída | Nota obtida: <strong>${Number(recRecuperacaoP2.score).toFixed(1)}</strong> / 5,0 (${recRecuperacaoP2.correctAnswers || 0}/25 acertos)</p>
        </div>
        <span style="color: #27ae60; font-weight: 600;">Realizada</span>
      `;
    } else {
      boxRecP2.innerHTML = `
        <div class="exam-option-info">
          <h4>4. Recuperação da Prova 2 — Conteúdo Completo (25 questões)</h4>
          <p>Sorteio de <strong>25 questões</strong> sobre Operadores Relacionais, DOM/Inputs, parseInt, if/else e Aninhamento (Vale até <strong>5,0 pontos</strong> — 0,2 cada). ⚠️ Máx. 3 saídas de aba.</p>
        </div>
        <button class="btn-action" id="btnStartRecP2" style="background-color: #8e44ad;">Realizar Recuperação P2</button>
      `;
      document.getElementById("btnStartRecP2").addEventListener("click", () => startQuiz("REC_P2"));
    }

  } catch (err) {
    console.error("Erro ao ler Firebase:", err);
    boxP1.innerHTML = `<p style='color:red;'>Erro ao conectar com o banco de dados (${err.message}).</p>`;
  }
}

function startQuiz(mode) {
  if (mode === "REC_P2") {
    const ok = confirm(
      `Olá, ${selectedStudent}!\n\n` +
      `Você vai iniciar a Recuperação da Prova 2 (25 questões, valor 5,0 pontos).\n\n` +
      `REGRAS:\n` +
      `• Não saia desta aba durante a prova.\n` +
      `• Ao atingir 3 saídas de aba, a prova será encerrada e enviada automaticamente.\n\n` +
      `Deseja iniciar agora?`
    );
    if (!ok) return;
  }

  currentExamMode = mode;
  focusLossCount = 0;
  examGraceUntil = Date.now() + 2000;

  let titleText = "";

  if (mode === "P1") {
    selectedQuestions = shuffleArray(questionBankP1).slice(0, 15);
    titleText = "Prova 1 (2ª Chamada) - 15 Questões (Vale 3,0)";
  } else if (mode === "REC") {
    selectedQuestions = shuffleArray(questionBankP1).slice(0, 25);
    titleText = "Recuperação da Prova 1 - 25 Questões (Vale 5,0)";
  } else if (mode === "P2") {
    selectedQuestions = shuffleArray(questionBankP2).slice(0, 15);
    titleText = "Prova 2 (JS Básico) - 15 Questões (Vale 3,0)";
  } else if (mode === "REC_P2") {
    selectedQuestions = shuffleArray(questionBankRecP2).slice(0, 25);
    titleText = "Recuperação da Prova 2 — 25 Questões (Vale 5,0 pontos | 0,2 cada)";
  }

  renderQuestions();

  document.getElementById("cardLogin").style.display = "none";
  document.getElementById("cardQuiz").style.display = "block";
  document.getElementById("studentGreeting").textContent = `Aluno: ${selectedStudent}`;
  document.getElementById("examSubtitle").textContent = titleText;
  window.scrollTo(0, 0);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderQuestions() {
  const container = document.getElementById("questionsContainer");
  container.innerHTML = "";

  selectedQuestions.forEach((q, index) => {
    const shuffledOptions = shuffleArray(q.options);

    const qDiv = document.createElement("div");
    qDiv.className = "card question-card";

    let codeHTML = q.code ? `<div class="code-block">${escapeHtml(q.code)}</div>` : "";

    let optionsHTML = shuffledOptions.map(opt => `
      <label class="option-label">
        <input type="radio" name="q_${index}" value="${escapeHtml(opt)}" required>
        <span>${escapeHtml(opt)}</span>
      </label>
    `).join("");

    qDiv.innerHTML = `
      <div class="question-title">${index + 1}. ${escapeHtml(q.text)}</div>
      ${codeHTML}
      <div class="options-group">${optionsHTML}</div>
    `;

    container.appendChild(qDiv);
  });
}

async function submitQuiz(e) {
  e.preventDefault();
  await processQuizSubmission(false);
}

async function submitQuizAuto() {
  await processQuizSubmission(true);
}

async function processQuizSubmission(isAutoSubmit) {
  let correctCount = 0;
  const totalQ = selectedQuestions.length;

  selectedQuestions.forEach((q, index) => {
    const selectedOption = document.querySelector(`input[name="q_${index}"]:checked`);
    if (selectedOption && selectedOption.value === q.answer) {
      correctCount++;
    }
  });

  // Todas as provas valem 0,2 por questão (15q = 3,0 | 25q = 5,0)
  const finalScore = parseFloat((correctCount * 0.2).toFixed(1));
  const studentKey = makeFirebaseKey(selectedStudent);
  const now = new Date();

  const record = {
    studentName: selectedStudent,
    score: finalScore,
    correctAnswers: correctCount,
    totalQuestions: totalQ,
    tabSwitches: focusLossCount,
    autoSubmitted: isAutoSubmit,
    timestamp: now.toISOString(),
    formattedDate: now.toLocaleDateString("pt-BR") + " " + now.toLocaleTimeString("pt-BR")
  };

  let targetPath = "evaluations";
  if (currentExamMode === "REC") targetPath = "evaluations_rec";
  if (currentExamMode === "P2") targetPath = "evaluations_p2";
  if (currentExamMode === "REC_P2") targetPath = "evaluations_rec_p2";

  try {
    await dbPut(`${targetPath}/${studentKey}`, record);
    document.getElementById("cardQuiz").style.display = "none";
    const cardSuccess = document.getElementById("cardSuccess");
    cardSuccess.style.display = "block";
    cardSuccess.querySelector("p").innerHTML =
      `Suas respostas foram gravadas com sucesso no sistema.<br><br>` +
      `<strong>Nota obtida: ${finalScore.toFixed(1)}</strong> (${correctCount} de ${totalQ} acertos)`;
    window.scrollTo(0, 0);
  } catch (err) {
    console.error(err);
    alert("Erro ao salvar suas respostas no banco de dados: " + err.message);
  }
}

// ==========================================
// 7. LÓGICA DO PAINEL ADMIN (CONSOLIDADO 1DS + REC P2 + RESET INDIVIDUAL)
// ==========================================
function initAdminPage() {
  document.getElementById("btnExit").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  document.getElementById("btnExportCSV").addEventListener("click", exportToCSV);
  
  const btnReset = document.getElementById("btnResetData");
  if (btnReset) {
    btnReset.addEventListener("click", resetDatabase);
  }

  const btnImport = document.getElementById("btnImportCSV");
  const fileInput = document.getElementById("csvFileInput");
  if (btnImport && fileInput) {
    btnImport.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", handleCSVUpload);
  }

  ensureAdminExtraColumns();
  loadAdminData();
}

function ensureAdminExtraColumns() {
  const headerRow = document.querySelector("#adminTable thead tr");
  if (!headerRow || document.getElementById("thRecP2")) return;

  const thRecP2 = document.createElement("th");
  thRecP2.id = "thRecP2";
  thRecP2.textContent = "Rec. Prova 2 (máx 5,0)";

  const thFinalP2 = document.createElement("th");
  thFinalP2.id = "thFinalP2";
  thFinalP2.textContent = "Nota Final P2";

  headerRow.appendChild(thRecP2);
  headerRow.appendChild(thFinalP2);
}

window.resetSingleAttempt = async function(nodePath, labelName, studentName) {
  const studentKey = makeFirebaseKey(studentName);
  const ok = confirm(
    `Deseja resetar a tentativa de "${labelName}" do(a) estudante:\n\n` +
    `👉 ${studentName}\n\n` +
    `Após confirmar, a avaliação será liberada imediatamente para este estudante.`
  );
  if (!ok) return;

  try {
    await dbDelete(`${nodePath}/${studentKey}`);
    alert(`Tentativa de ${labelName} de ${studentName} resetada com sucesso!`);
    loadAdminData();
  } catch (err) {
    alert("Erro ao resetar tentativa: " + err.message);
  }
};

async function handleCSVUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async function (e) {
    try {
      const text = e.target.result;
      const lines = text.split(/\r?\n/).filter(line => line.trim() !== "");

      if (lines.length < 2) {
        alert("O arquivo CSV selecionado está vazio ou inválido.");
        return;
      }

      const separator = lines[0].includes(";") ? ";" : ",";
      let importedCount = 0;

      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(separator).map(c => c.replace(/^"|"$/g, "").trim());
        if (cols.length < 2) continue;

        const studentName = cols[0];
        const score = parseFloat(cols[1].replace(",", "."));
        const acertosStr = cols[2] || "0/15";
        const correctAnswers = parseInt(acertosStr.split("/")[0]) || 0;
        const formattedDate = cols[3] || "Restaurado via CSV";

        if (!studentName || isNaN(score)) continue;

        const studentKey = makeFirebaseKey(studentName);
        const record = {
          studentName: studentName,
          score: score,
          correctAnswers: correctAnswers,
          totalQuestions: 15,
          timestamp: new Date().toISOString(),
          formattedDate: formattedDate
        };

        await dbPut(`evaluations/${studentKey}`, record);
        importedCount++;
      }

      alert(`Sucesso! ${importedCount} notas da Prova 1 foram restauradas para o banco de dados.`);
      event.target.value = "";
      loadAdminData();
    } catch (err) {
      console.error("Erro ao importar CSV:", err);
      alert(`Erro ao gravar no Firebase: ${err.message}`);
    }
  };

  reader.readAsText(file, "UTF-8");
}

async function loadAdminData() {
  ensureAdminExtraColumns();

  try {
    const [dataP1, dataRec, dataP2, dataRecP2] = await Promise.all([
      dbGet("evaluations"),
      dbGet("evaluations_rec"),
      dbGet("evaluations_p2"),
      dbGet("evaluations_rec_p2")
    ]);

    const tbody = document.querySelector("#adminTable tbody");
    tbody.innerHTML = "";
    consolidatedRows = [];

    let countP1 = 0, countRec = 0, countP2 = 0, countRecP2 = 0;
    let scoresP2 = [];

    studentList.forEach(student => {
      const r1 = findStudentRecord(dataP1, student);
      const rRec = findStudentRecord(dataRec, student);
      const r2 = findStudentRecord(dataP2, student);
      const rRecP2 = findStudentRecord(dataRecP2, student);

      if (r1) countP1++;
      if (rRec) countRec++;
      if (r2) {
        countP2++;
        scoresP2.push(Number(r2.score));
      }
      if (rRecP2) countRecP2++;

      const s1 = r1 && r1.score !== undefined ? Number(r1.score) : null;
      const sRec = rRec && rRec.score !== undefined ? Number(rRec.score) : null;
      const s2 = r2 && r2.score !== undefined ? Number(r2.score) : null;
      const sRecP2 = rRecP2 && rRecP2.score !== undefined ? Number(rRecP2.score) : null;

      let finalP1 = null;
      if (s1 !== null && sRec !== null) finalP1 = Math.max(s1, sRec);
      else if (s1 !== null) finalP1 = s1;
      else if (sRec !== null) finalP1 = sRec;

      let finalP2 = null;
      if (s2 !== null && sRecP2 !== null) finalP2 = Math.max(s2, sRecP2);
      else if (s2 !== null) finalP2 = s2;
      else if (sRecP2 !== null) finalP2 = sRecP2;

      const row = {
        studentName: student,
        p1: s1 !== null ? s1.toFixed(1) : "-",
        rec: sRec !== null ? sRec.toFixed(1) : "-",
        finalP1: finalP1 !== null ? finalP1.toFixed(1) : "-",
        p2: s2 !== null ? s2.toFixed(1) : "-",
        recP2: sRecP2 !== null ? sRecP2.toFixed(1) : "-",
        finalP2: finalP2 !== null ? finalP2.toFixed(1) : "-",
        tabsRec: rRec ? (rRec.tabSwitches || 0) : 0,
        tabsP2: r2 ? (r2.tabSwitches || 0) : 0,
        tabsRecP2: rRecP2 ? (rRecP2.tabSwitches || 0) : 0
      };

      consolidatedRows.push(row);

      const safeName = student.replace(/'/g, "\\'");

      const recP1Cell = sRec !== null
        ? `${row.rec} ${row.tabsRec > 0 ? `<small style="color:#c0392b;">(${row.tabsRec}x)</small>` : ""} <button type="button" onclick="resetSingleAttempt('evaluations_rec', 'Recuperação P1', '${safeName}')" title="Resetar Rec. P1" style="background:#e67e22; color:#fff; border:none; border-radius:4px; padding:2px 6px; font-size:0.72rem; cursor:pointer;">🔄</button>`
        : "-";

      const recP2Cell = sRecP2 !== null
        ? `${row.recP2} ${row.tabsRecP2 > 0 ? `<small style="color:#c0392b;">(${row.tabsRecP2}x)</small>` : ""} <button type="button" onclick="resetSingleAttempt('evaluations_rec_p2', 'Recuperação P2', '${safeName}')" title="Resetar Rec. P2" style="background:#8e44ad; color:#fff; border:none; border-radius:4px; padding:2px 6px; font-size:0.72rem; cursor:pointer;">🔄 Resetar</button>`
        : "-";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${row.studentName}</strong></td>
        <td>${row.p1}</td>
        <td>${recP1Cell}</td>
        <td><strong>${row.finalP1}</strong></td>
        <td>${row.p2} ${row.tabsP2 > 0 ? `<small style="color:#c0392b;">(${row.tabsP2}x aba)</small>` : ""}</td>
        <td>${recP2Cell}</td>
        <td><strong style="color:var(--primary-color);">${row.finalP2}</strong></td>
      `;
      tbody.appendChild(tr);
    });

    document.getElementById("mTotalP1").textContent = `${countP1} / 39`;
    document.getElementById("mTotalRec").textContent = `${countRec} / 39`;
    document.getElementById("mTotalP2").textContent = `${countP2} / 39`;

    if (scoresP2.length > 0) {
      const avgP2 = (scoresP2.reduce((a, b) => a + b, 0) / scoresP2.length).toFixed(1);
      document.getElementById("mAverageP2").textContent = `${avgP2} (${countRecP2} Rec2)`;
    } else {
      document.getElementById("mAverageP2").textContent = "0.0";
    }

  } catch (err) {
    console.error("Erro no painel admin:", err);
  }
}

function exportToCSV() {
  if (consolidatedRows.length === 0) return;

  let csvContent = "\uFEFF";
  csvContent += "Estudante;Prova 1;Recuperacao P1 (max 5.0);Nota Final P1;Prova 2 (max 3.0);Recuperacao P2 (max 5.0);Nota Final P2\n";

  consolidatedRows.forEach(r => {
    csvContent += `"${r.studentName}";"${r.p1}";"${r.rec}";"${r.finalP1}";"${r.p2}";"${r.recP2}";"${r.finalP2}"\n`;
  });

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "relatorio_consolidado_1DS_CESF.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function resetDatabase() {
  const choice = prompt(
    "Qual etapa deseja resetar?\n" +
    "Digite 1 para Recuperação da Prova 1 (evaluations_rec)\n" +
    "Digite 2 para Prova 2 (evaluations_p2)\n" +
    "Digite 3 para Recuperação da Prova 2 (evaluations_rec_p2)\n" +
    "(As demais notas não serão apagadas)"
  );
  
  if (choice !== "1" && choice !== "2" && choice !== "3") return;

  const confirmPass = prompt("Digite a senha do admin para confirmar a exclusão:");
  if (confirmPass === "masaju1820") {
    let node = "evaluations_rec";
    if (choice === "2") node = "evaluations_p2";
    if (choice === "3") node = "evaluations_rec_p2";

    try {
      await dbDelete(node);
      alert("Registros apagados com sucesso!");
      loadAdminData();
    } catch (err) {
      console.error(err);
      alert("Erro ao resetar dados: " + err.message);
    }
  } else if (confirmPass !== null) {
    alert("Senha incorreta!");
  }
}