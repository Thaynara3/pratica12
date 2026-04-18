const treinos = JSON.parse(localStorage.getItem("treinos")) || [];

function limparErros() {
  const erros = document.querySelectorAll(".erro");

  erros.forEach(function (erro) {
    erro.textContent = "";
  });
}

function validarFormulario(exercicio, grupoMuscular, series, repeticoes) {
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
    const series = document.getElementById("series").value;
    const repeticoes = document.getElementById("repeticoes").value;
    const mensagem = document.getElementById("mensagem");

    const formularioValido = validarFormulario(exercicio, grupoMuscular, series, repeticoes);

    if (formularioValido) {
      const novoTreino = {
        exercicio: exercicio,
        grupoMuscular: grupoMuscular,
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

function renderizarTreinos() {
  const listaTreinos = document.getElementById("listaTreinos");

  if (!listaTreinos) {
    return;
  }

  if (treinos.length === 0) {
    listaTreinos.innerHTML = "<p>Nenhum treino cadastrado.</p>";
    return;
  }

  listaTreinos.innerHTML = "";

  treinos.forEach(function (treino) {
    const item = document.createElement("div");
    item.classList.add("item-treino");

    item.innerHTML = `
      <h3>${treino.exercicio}</h3>
      <p><strong>Grupo muscular:</strong> ${treino.grupoMuscular}</p>
      <p><strong>Séries:</strong> ${treino.series}</p>
      <p><strong>Repetições:</strong> ${treino.repeticoes}</p>
    `;

    listaTreinos.appendChild(item);
  });
}

renderizarTreinos();