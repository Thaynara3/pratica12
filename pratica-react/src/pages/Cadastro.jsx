import { useContext, useState } from "react"
import { TreinoContext } from "../context/TreinoContext"

function Cadastro() {
    const { adicionarTreino } = useContext(TreinoContext)
    const [treino, setTreino] = useState({
        exercicio: "",
        grupoMuscular: "",
        diaTreino: "",
        series: "",
        repeticoes: ""
    })

    const [erros, setErros] = useState({})
    const [mensagem, setMensagem] = useState("")

    function atualizarCampo(event) {
        const { name, value } = event.target

        setTreino({
            ...treino,
            [name]: value
        })
    }

    function validarFormulario() {
        const novosErros = {}

        if (treino.exercicio.trim() === "") {
            novosErros.exercicio = "O exercício é obrigatório."
        }

        if (treino.grupoMuscular.trim() === "") {
            novosErros.grupoMuscular = "O grupo muscular é obrigatório."
        }

        if (treino.diaTreino === "") {
            novosErros.diaTreino = "Selecione um dia do treino."
        }

        if (treino.series === "" || Number(treino.series) <= 0) {
            novosErros.series = "Informe um número de séries válido."
        }

        if (treino.repeticoes === "" || Number(treino.repeticoes) <= 0) {
            novosErros.repeticoes = "Informe um número de repetições válido."
        }

        setErros(novosErros)

        return Object.keys(novosErros).length === 0
    }

    function cadastrarTreino(event) {
        event.preventDefault()

        if (validarFormulario()) {
            const novoTreino = {
                id: Date.now(),
                exercicio: treino.exercicio,
                grupoMuscular: treino.grupoMuscular,
                dia: treino.diaTreino,
                series: Number(treino.series),
                repeticoes: Number(treino.repeticoes)
            }

            adicionarTreino(novoTreino)

            setMensagem("Treino cadastrado com sucesso.")

            setTreino({
                exercicio: "",
                grupoMuscular: "",
                diaTreino: "",
                series: "",
                repeticoes: ""
            })
        } else {
            setMensagem("Corrija os campos antes de enviar.")
        }
    }

    return (
        <main className="container">
            <section className="card">
                <h2>Cadastro de Treino</h2>

                <form onSubmit={cadastrarTreino}>
                    <fieldset>
                        <legend>Dados do treino</legend>

                        <label htmlFor="exercicio">Exercício</label>
                        <input
                            type="text"
                            id="exercicio"
                            name="exercicio"
                            value={treino.exercicio}
                            onChange={atualizarCampo}
                        />
                        <small aria-live="polite">{erros.exercicio}</small>

                        <label htmlFor="grupoMuscular">Grupo muscular</label>
                        <input
                            type="text"
                            id="grupoMuscular"
                            name="grupoMuscular"
                            value={treino.grupoMuscular}
                            onChange={atualizarCampo}
                        />
                        <small aria-live="polite">{erros.grupoMuscular}</small>

                        <label htmlFor="diaTreino">Dia do treino</label>
                        <select
                            id="diaTreino"
                            name="diaTreino"
                            value={treino.diaTreino}
                            onChange={atualizarCampo}
                        >
                            <option value="">Selecione um dia</option>
                            <option value="Segunda-feira">Segunda-feira</option>
                            <option value="Terça-feira">Terça-feira</option>
                            <option value="Quarta-feira">Quarta-feira</option>
                            <option value="Quinta-feira">Quinta-feira</option>
                            <option value="Sexta-feira">Sexta-feira</option>
                            <option value="Sábado">Sábado</option>
                            <option value="Domingo">Domingo</option>
                        </select>
                        <small aria-live="polite">{erros.diaTreino}</small>

                        <label htmlFor="series">Séries</label>
                        <input
                            type="number"
                            id="series"
                            name="series"
                            value={treino.series}
                            onChange={atualizarCampo}
                        />
                        <small aria-live="polite">{erros.series}</small>

                        <label htmlFor="repeticoes">Repetições</label>
                        <input
                            type="number"
                            id="repeticoes"
                            name="repeticoes"
                            value={treino.repeticoes}
                            onChange={atualizarCampo}
                        />
                        <small aria-live="polite">{erros.repeticoes}</small>

                        <button type="submit">Cadastrar treino</button>
                        <p id="mensagem" aria-live="polite">{mensagem}</p>
                    </fieldset>
                </form>
            </section>
        </main>
    )
}

export default Cadastro