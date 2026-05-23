import { BrowserRouter, Routes, Route } from "react-router-dom"
import Menu from "./components/Menu"
import Inicio from "./pages/Inicio"
import Cadastro from "./pages/Cadastro"
import Listagem from "./pages/Listagem"
import TreinoProvider from "./context/TreinoContext"
import "./index.css"

function App() {
  return (
    <TreinoProvider>
      <BrowserRouter>
        <Menu />

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/listagem" element={<Listagem />} />
        </Routes>

        <footer>
          <p>TecWeb 2026</p>
        </footer>
      </BrowserRouter>
    </TreinoProvider>
  )
}

export default App