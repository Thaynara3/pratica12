const treinos = JSON.parse(localStorage.getItem("treinos")) || [];

function limparErros() {
  const erros = document.querySelectorAll(".erro");

  erros.forEach(function (erro) {
    erro.textContent = "";
  });
}

function validarFormulario(exercicio, grupoMuscular, diaTreino, series, repeticoes) {
  let valido = true;

  limparErros();

  if (exercicio.trim() === "") {
    document.getElementById("erroExercicio").textContent = "O exercício é obrigatório.";
    valido = false;
  }

  if (grupoMuscular.trim() === "") {
    document.getElementById("erroGrupoMuscular").textContent = "O grupo muscular é obrigatório.";
    valido = false;
  }

  if (diaTreino === "") {
    document.getElementById("erroDiaTreino").textContent = "Selecione um dia do treino.";
    valido = false;
  }

  if (series === "" || Number(series) <= 0) {
    document.getElementById("erroSeries").textContent = "Informe um número de séries válido.";
    valido = false;
  }

  if (repeticoes === "" || Number(repeticoes) <= 0) {
    document.getElementById("erroRepeticoes").textContent = "Informe um número de repetições válido.";
    valido = false;
  }

  return valido;
}

const formTreino = document.getElementById("formTreino");

if (formTreino) {
  formTreino.addEventListener("submit", function (event) {
    event.preventDefault();

    const exercicio = document.getElementById("exercicio").value;
    const grupoMuscular = document.getElementById("grupoMuscular").value;
    const diaTreino = document.getElementById("diaTreino").value;
    const series = document.getElementById("series").value;
    const repeticoes = document.getElementById("repeticoes").value;
    const mensagem = document.getElementById("mensagem");

    const formularioValido = validarFormulario(
      exercicio,
      grupoMuscular,
      diaTreino,
      series,
      repeticoes
    );

    if (formularioValido) {
      const novoTreino = {
        id: Date.now(),
        exercicio: exercicio,
        grupoMuscular: grupoMuscular,
        dia: diaTreino,
        series: Number(series),
        repeticoes: Number(repeticoes)
      };

      treinos.push(novoTreino);
      localStorage.setItem("treinos", JSON.stringify(treinos));

      mensagem.textContent = "Treino cadastrado com sucesso.";
      mensagem.style.color = "green";

      formTreino.reset();
    } else {
      mensagem.textContent = "Corrija os campos antes de enviar.";
      mensagem.style.color = "red";
    }
  });
}

function excluirTreino(id) {
  const novosTreinos = treinos.filter(function (treino) {
    return treino.id !== id;
  });

  localStorage.setItem("treinos", JSON.stringify(novosTreinos));
  location.reload();
}

function renderizarTreinos() {
  const listaTreinos = document.getElementById("listaTreinos");

  if (!listaTreinos) {
    return;
  }

  if (treinos.length === 0) {
    listaTreinos.innerHTML = "<p>Nenhum treino cadastrado.</p>";
    return;
  }

  const ordemDias = [
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
    "Domingo"
  ];

  listaTreinos.innerHTML = "";

  ordemDias.forEach(function (dia) {
    const treinosDoDia = treinos.filter(function (treino) {
      return treino.dia === dia;
    });

    if (treinosDoDia.length > 0) {
      const blocoDia = document.createElement("section");
      blocoDia.classList.add("grupo-dia");

      const tituloDia = document.createElement("h3");
      tituloDia.classList.add("titulo-dia");
      tituloDia.textContent = dia;

      blocoDia.appendChild(tituloDia);

      treinosDoDia.forEach(function (treino) {
        const item = document.createElement("div");
        item.classList.add("item-treino");

       item.innerHTML = `
  <div class="topo-treino">
    <h4>${treino.exercicio}</h4>

    <button type="button" class="botao-excluir" onclick="excluirTreino(${treino.id})" aria-label="Excluir treino">
      <svg
        class="icone-lixeira"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"
        />
      </svg>
    </button>
  </div>

  <p><strong>Grupo muscular:</strong> ${treino.grupoMuscular}</p>
  <p><strong>Séries:</strong> ${treino.series}</p>
  <p><strong>Repetições:</strong> ${treino.repeticoes}</p>
`;

        blocoDia.appendChild(item);
      });

      listaTreinos.appendChild(blocoDia);
    }
  });
}

renderizarTreinos();