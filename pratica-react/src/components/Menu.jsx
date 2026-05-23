import { Link } from "react-router-dom"

function Menu() {
  return (
    <header>
      <h1>Rotina de Treinos</h1>

      <nav>
        <ul className="menu">
          <li><Link to="/">Início</Link></li>
          <li><Link to="/cadastro">Cadastro</Link></li>
          <li><Link to="/listagem">Lista de exercícios</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Menu