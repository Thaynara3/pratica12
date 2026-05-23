import { createContext, useState } from "react"

export const TreinoContext = createContext()

function TreinoProvider({ children }) {
  const [treinos, setTreinos] = useState([])

  function adicionarTreino(novoTreino) {
    setTreinos([...treinos, novoTreino])
  }

  function excluirTreino(id) {
    const novosTreinos = treinos.filter(
      (treino) => treino.id !== id
    )

    setTreinos(novosTreinos)
  }

  return (
    <TreinoContext.Provider
      value={{
        treinos,
        adicionarTreino,
        excluirTreino
      }}
    >
      {children}
    </TreinoContext.Provider>
  )
}

export default TreinoProvider