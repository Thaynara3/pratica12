import { useContext } from "react"
import { TreinoContext } from "../context/TreinoContext"

function Listagem() {
  const { treinos, excluirTreino } = useContext(TreinoContext)

  const ordemDias = [
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
    "Domingo"
  ]

  return (
    <main className="container">
      <section className="card">
        <h2>Treinos cadastrados</h2>

        <div className="lista">
          {treinos.length === 0 && (
            <p>Nenhum treino cadastrado ainda.</p>
          )}

          {ordemDias.map((dia) => {
            const treinosDoDia = treinos.filter(
              (treino) => treino.dia === dia
            )

            if (treinosDoDia.length === 0) {
              return null
            }

            return (
              <section className="grupo-dia" key={dia}>
                <h3 className="titulo-dia">{dia}</h3>

                {treinosDoDia.map((treino) => (
                  <article className="item-treino" key={treino.id}>
                    <div className="topo-treino">
                      <h4>{treino.exercicio}</h4>

                      <button
                        type="button"
                        className="botao-excluir"
                        onClick={() => excluirTreino(treino.id)}
                        aria-label="Excluir treino"
                      >
                        🗑️
                      </button>
                    </div>

                    <p><strong>Grupo muscular:</strong> {treino.grupoMuscular}</p>
                    <p><strong>Séries:</strong> {treino.series}</p>
                    <p><strong>Repetições:</strong> {treino.repeticoes}</p>
                  </article>
                ))}
              </section>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default Listagem