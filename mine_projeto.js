const estudantes = [
  {
    nome: "João Victor Homero",
    idade: 15,
    notas: [10, 8, 9.5],
  },
];

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function mostrarMenu() {
  console.log("\n=== MENU ===");
  console.log("1 - Cadastrar estudante");
  console.log("2 - Listar estudantes");
  console.log("3 - Buscar estudante");
  console.log("4 - Calcular médias");
  console.log("5 - Relatórios");
  console.log("0 - Sair");

  rl.question("Escolha uma opção: ", (opcao) => {
    switch (opcao) {
      case "1":
        cadastrarEstudante();
        break;
      case "2":
        listarEstudantes();
        break;
      case "3":
        buscarEstudante();
        break;
      case "4":
        calcularMedias();
        break;
      case "5":
        relatorios();
        break;
      case "0":
        console.log("Saindo do programa...");
        rl.close();
        return;
      default:
        console.log("Opção inválida, tente novamente!");
        mostrarMenu();
    }
  });
}

// ====== FUNÇÕES ======

function validarEstudante(nome, idade, notas) {
  if (!nome || nome.trim() === "") {
    console.log("Nome inválido! O nome não pode estar vazio.");
    return false;
  }
  if (isNaN(idade) || idade <= 0) {
    console.log("Idade inválida! Deve ser um número positivo.");
    return false;
  }
  const notasInvalidas = notas.some((nota) => isNaN(nota) || nota < 0 || nota > 10);
  if (notasInvalidas) {
    console.log("Notas inválidas! Todas devem estar entre 0 e 10.");
    return false;
  }
  return true;
}

function cadastrarEstudante() {
  rl.question("Nome do estudante: ", (nome) => {
    rl.question("Idade do estudante: ", (idade) => {
      rl.question("Notas separadas por vírgula (ex: 8,7,10): ", (entradaNotas) => {
        const notas = entradaNotas.split(",").map(Number);

        if (!validarEstudante(nome, idade, notas)) {
          mostrarMenu();
          return;
        }

        estudantes.push({
          nome,
          idade: parseInt(idade),
          notas,
        });

        console.log("Estudante cadastrado com sucesso!");
        mostrarMenu();
      });
    });
  });
}

function listarEstudantes() {
  console.log("\n=== LISTA DE ESTUDANTES ===");
  estudantes.forEach((estudante, index) => {
    console.log(`${index + 1}. ${estudante.nome} - Idade: ${estudante.idade}`);
  });
  mostrarMenu();
}

function buscarEstudante() {
  rl.question("Digite o nome do estudante que deseja buscar: ", (nomeBusca) => {
    const encontrado = estudantes.find(
      (estudante) => estudante.nome.toLowerCase() === nomeBusca.toLowerCase()
    );
    if (encontrado) {
      console.log("Estudante encontrado:");
      console.log(encontrado);
    } else {
      console.log("Estudante não encontrado.");
    }
    mostrarMenu();
  });
}

function calcularMedias() {
  console.log("\n=== MÉDIAS DOS ESTUDANTES ===");

  const medias = estudantes.map((estudante) => {
    const soma = estudante.notas.reduce((acc, nota) => acc + nota, 0);
    const media = soma / estudante.notas.length;
    console.log(`${estudante.nome} → Média: ${media.toFixed(2)}`);
    return media;
  });

  const mediaGeral =
    medias.reduce((acc, media) => acc + media, 0) / medias.length;

  console.log(`\nMédia geral da turma: ${mediaGeral.toFixed(2)}`);

  const estudanteTop = estudantes.reduce((melhor, atual) => {
    const mediaAtual =
      atual.notas.reduce((acc, nota) => acc + nota, 0) / atual.notas.length;
    const mediaMelhor =
      melhor.notas.reduce((acc, nota) => acc + nota, 0) / melhor.notas.length;
    return mediaAtual > mediaMelhor ? atual : melhor;
  });

  console.log(`Maior média: ${estudanteTop.nome}`);

  mostrarMenu();
}

function relatorios() {
  console.log("\n=== RELATÓRIOS DE SITUAÇÃO ===");

  const comMedias = estudantes.map((estudante) => {
    const media = estudante.notas.reduce((acc, nota) => acc + nota, 0) / estudante.notas.length;
    return { ...estudante, media };
  });

  const aprovados = comMedias.filter((e) => e.media >= 7);
  const recuperacao = comMedias.filter((e) => e.media >= 5 && e.media < 7);
  const reprovados = comMedias.filter((e) => e.media < 5);

  console.log("\nAprovados:");
  aprovados.forEach((e) => console.log(`${e.nome} - Média: ${e.media.toFixed(2)}`));

  console.log("\nRecuperação:");
  recuperacao.forEach((e) => console.log(`${e.nome} - Média: ${e.media.toFixed(2)}`));

  console.log("\nReprovados:");
  reprovados.forEach((e) => console.log(`${e.nome} - Média: ${e.media.toFixed(2)}`));

  mostrarMenu();
}

mostrarMenu();
