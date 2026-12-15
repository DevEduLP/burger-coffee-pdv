import { FaUser, FaLock } from "react-icons/fa";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const savedUser = JSON.parse(localStorage.getItem("burger_coffee_user"));

    if (!savedUser) {
      alert("Nenhuma conta encotrada. Por favor registre-se primeiro!");
      return;
    }

    if (savedUser.email === username && savedUser.password === password) {
      localStorage.setItem("burger_coffee_logged", username);
      navigate("/comandas");
    } else {
      alert("E-mail ou senha incorretas!");
    }

};

  return (
    <div className="auth-page">
      <div className="container">
        <form onSubmit={handleSubmit}>
          <h1>Acesse o sistema</h1>

          <div className="input-field">
            <input
              type="email"
              placeholder="Insira o seu email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <FaUser className="icon" />
          </div>

          <div className="input-field">
            <input
              type="password"
              placeholder="Insira sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <FaLock className="icon" />
          </div>

          <div className="recall-forget">
            <label>
              <input type="checkbox" />
              Lembre de mim
            </label>
            <p>Esqueceu a senha? <Link to="/recuperar">Recuperar Senha</Link></p>
          </div>

          <button type="submit">Entrar</button>

          <div className="signup-link">
            <p>
              Não tem uma conta? <Link to="/register">Registrar</Link>
            </p>
          </div>
        </form>
      </div>
    </div>  
  );
}

export default Login;