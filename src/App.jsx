import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import Comandas from "./Components/Comandas/Comandas";
import RecuperarSenha from "./Components/RecuperarSenha/RecuperarSenha";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/comandas" element={<Comandas />} />
        <Route path="/recuperar" element={<RecuperarSenha />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;