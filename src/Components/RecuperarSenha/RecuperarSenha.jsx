import { FaUser } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./RecuperarSenha.css";

function RecuperarSenha() {
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setEnviando(true);

    // Simula uma chamada de API / envio de código
    setTimeout(() => {
      setEnviando(false);
      setEnviado(true);
    }, 1500);
  };

  const handleResetar = () => {
    setEnviado(false);
    setEmail("");
  };

  return (
    <div className="auth-page">
      <div className="container">
        {enviado ? (
          <div className="confirmacao-box">
            <h1>Código Enviado</h1>
            <p>
              Se o e-mail <strong>{email}</strong> estiver cadastrado, enviamos as
              instruções para recuperar sua senha.
            </p>

            <button
              type="button"
              className="secondary-btn"
              onClick={handleResetar}
            >
              Enviar para outro e-mail
            </button>

            <div className="signup-link">
              <p>
                <Link to="/login">Voltar para o Login</Link>
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h1>Recuperar Senha</h1>

            <div className="input-field">
              <input
                type="email"
                placeholder="Insira o seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={enviando}
                required
              />
              <FaUser className="icon" />
            </div>

            <button type="submit" disabled={enviando}>
              {enviando ? "Enviando..." : "Enviar Código"}
            </button>

            <div className="signup-link">
              <p>
                <Link to="/login">Ir para Login</Link>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default RecuperarSenha;