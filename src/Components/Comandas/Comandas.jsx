import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUtensils, FaCheck, FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import "./Comandas.css";

const CARDAPIO = [
  // Hambúrgueres
  { id: 1, nome: "Smash Burger", preco: 24.9, categoria: "Hambúrgueres" },
  { id: 2, nome: "Duplo Bacon", preco: 32.5, categoria: "Hambúrgueres" },

  // Cafés
  { id: 3, nome: "Espresso", preco: 8.0, categoria: "Cafés" },
  { id: 4, nome: "Cappuccino", preco: 13.5, categoria: "Cafés" },

  // Acompanhamentos
  { id: 5, nome: "Batata Rústica", preco: 16.0, categoria: "Acompanhamentos" },

  // Bebidas
  { id: 6, nome: "Refrigerante", preco: 7.0, categoria: "Bebidas" },

  // Sobremesas
  { id: 7, nome: "Donut Chocolate", preco: 12.0, categoria: "Sobremesas" },
];

const CATEGORIAS = [
  "Todas",
  "Hambúrgueres",
  "Cafés",
  "Acompanhamentos",
  "Bebidas",
  "Sobremesas",
];

const formatarMoeda = (valor) =>
  Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

const obterTotalPedido = (pedido) => {
  if (typeof pedido.total === "number") return pedido.total;
  if (Array.isArray(pedido.itens)) {
    return pedido.itens.reduce(
      (acc, item) => acc + (item.preco || 0) * (item.quantidade || 1),
      0
    );
  }
  return 0;
};

function Comandas() {
  const navigate = useNavigate();
  const usuarioLogado = localStorage.getItem("burger_coffee_logged");

  const [pedidos, setPedidos] = useState(() => {
    const salvos = localStorage.getItem("burger_coffee_pedidos");
    return salvos ? JSON.parse(salvos) : [];
  });

  const [categoriaAtiva, setCategoriaAtiva] = useState("Todas");
  const [cliente, setCliente] = useState("");
  const [itensSelecionados, setItensSelecionados] = useState([]);
  const [observacao, setObservacao] = useState("");

  useEffect(() => {
    document.body.classList.add("tema-comandas-claro");
    return () => {
      document.body.classList.remove("tema-comandas-claro");
    };
  }, []);

  useEffect(() => {
    if (!usuarioLogado) {
      navigate("/login");
    }
  }, [usuarioLogado, navigate]);

  useEffect(() => {
    localStorage.setItem("burger_coffee_pedidos", JSON.stringify(pedidos));
  }, [pedidos]);

  const handleLogout = () => {
    localStorage.removeItem("burger_coffee_logged");
    navigate("/login");
  };

  const adicionarItem = (produto) => {
    setItensSelecionados((prev) => {
      const existente = prev.find((item) => item.id === produto.id);
      if (existente) {
        return prev.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prev, { ...produto, quantidade: 1 }];
    });
  };

  const alterarQuantidade = (id, delta) => {
    setItensSelecionados((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const produtosFiltrados =
    categoriaAtiva === "Todas"
      ? CARDAPIO
      : CARDAPIO.filter((item) => item.categoria === categoriaAtiva);

  const totalPedido = itensSelecionados.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  const totalPedidos = pedidos.length;
  const pedidosAtivos = pedidos.filter((p) => p.status !== "entregue").length;
  const pedidosEntregues = pedidos.filter((p) => p.status === "entregue").length;

  const faturamentoTotal = pedidos.reduce(
    (acc, pedido) => acc + obterTotalPedido(pedido),
    0
  );

  const faturamentoEntregue = pedidos
    .filter((pedido) => pedido.status === "entregue")
    .reduce((acc, pedido) => acc + obterTotalPedido(pedido), 0);

  const handleCriarPedido = (e) => {
    e.preventDefault();
    if (!cliente.trim() || itensSelecionados.length === 0) return;

    const novoPedido = {
      id: Date.now(),
      cliente: cliente.trim(),
      itens: itensSelecionados,
      total: totalPedido,
      observacao: observacao.trim(),
      status: "preparando",
      horario: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setPedidos((prev) => [novoPedido, ...prev]);
    setCliente("");
    setItensSelecionados([]);
    setObservacao("");
  };

  const avancarStatus = (id) => {
    setPedidos((prev) =>
      prev.map((pedido) => {
        if (pedido.id !== id) return pedido;
        const proximoStatus =
          pedido.status === "preparando" ? "pronto" : "entregue";
        return { ...pedido, status: proximoStatus };
      })
    );
  };

  const removerPedido = (id) => {
    setPedidos((prev) => prev.filter((pedido) => pedido.id !== id));
  };

  if (!usuarioLogado) return null;

  return (
    <div className="comandas-wrapper">
      <header className="comandas-header">
        <div className="header-brand">
          <h1>Burger & Coffee PDV</h1>
          <span>Operador: {usuarioLogado}</span>
        </div>

        <div className="header-metricas-inline">
          <div className="pill-metrica">
            <small>Ativas</small>
            <strong>{pedidosAtivos}</strong>
          </div>
          <div className="pill-metrica">
            <small>Entregues</small>
            <strong>{pedidosEntregues}</strong>
          </div>
          <div className="pill-metrica">
            <small>Total</small>
            <strong>{totalPedidos}</strong>
          </div>
          <div className="pill-metrica destaque">
            <small>Faturamento</small>
            <strong>{formatarMoeda(faturamentoEntregue)}</strong>
          </div>
          <div className="pill-metrica">
            <small>Previsto</small>
            <strong>{formatarMoeda(faturamentoTotal)}</strong>
          </div>
        </div>

        <button type="button" className="btn-sair" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <main className="pdv-workspace">
        {/* COLUNA ESQUERDA: Caixa / Lançamento */}
        <aside className="novo-pedido-card">
          <div className="secao-topo">
            <h2>Nova Comanda</h2>
            <span className="badge-itens">
              {itensSelecionados.reduce((acc, i) => acc + i.quantidade, 0)} itens
            </span>
          </div>

          <div className="categorias-tabs">
            {CATEGORIAS.map((categoria) => (
              <button
                key={categoria}
                type="button"
                className={`tab-categoria ${
                  categoriaAtiva === categoria ? "ativa" : ""
                }`}
                onClick={() => setCategoriaAtiva(categoria)}
              >
                {categoria}
              </button>
            ))}
          </div>

          <div className="produtos-lista-grid">
            {produtosFiltrados.map((produto) => (
              <button
                key={produto.id}
                type="button"
                className="btn-produto-card"
                onClick={() => adicionarItem(produto)}
              >
                <div className="produto-info">
                  <span className="produto-nome">{produto.nome}</span>
                  <small className="produto-cat">{produto.categoria}</small>
                </div>
                <strong className="produto-preco">
                  {formatarMoeda(produto.preco)}
                </strong>
              </button>
            ))}
          </div>

          <div className="carrinho-comanda">
            {itensSelecionados.length === 0 ? (
              <p className="carrinho-vazio">
                Clique nos itens acima para montar a comanda
              </p>
            ) : (
              <div className="carrinho-itens">
                {itensSelecionados.map((item) => (
                  <div key={item.id} className="item-selecionado">
                    <span>
                      <strong>{item.quantidade}x</strong> {item.nome}
                    </span>
                    <div className="item-direita">
                      <small>
                        {formatarMoeda(item.preco * item.quantidade)}
                      </small>
                      <div className="qtd-controles">
                        <button
                          type="button"
                          onClick={() => alterarQuantidade(item.id, -1)}
                          title="Diminuir quantidade"
                        >
                          <FaMinus />
                        </button>
                        <button
                          type="button"
                          onClick={() => alterarQuantidade(item.id, 1)}
                          title="Aumentar quantidade"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="carrinho-total">
              <span>Total da comanda</span>
              <strong>{formatarMoeda(totalPedido)}</strong>
            </div>
          </div>

          <form onSubmit={handleCriarPedido} className="form-pedido">
            <input
              type="text"
              placeholder="Cliente ou Mesa (ex: Mesa 04 - Eduardo)"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Observação (opcional: sem cebola...)"
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
            />

            <button
              type="submit"
              className="btn-lancar"
              disabled={itensSelecionados.length === 0}
            >
              Lançar pedido ({formatarMoeda(totalPedido)})
            </button>
          </form>
        </aside>

        {/* COLUNA DIREITA: Quadro Kanban de Pedidos */}
        <section className="quadro-pedidos">
          {["preparando", "pronto", "entregue"].map((statusAtual) => {
            const pedidosFiltrados = pedidos.filter(
              (p) => p.status === statusAtual
            );

            const titulos = {
              preparando: "Preparando",
              pronto: "Pronto para retirada",
              entregue: "Entregues",
            };

            return (
              <div key={statusAtual} className={`coluna-status col-${statusAtual}`}>
                <div className="coluna-header">
                  <h3>{titulos[statusAtual]}</h3>
                  <span className="contador-coluna">
                    {pedidosFiltrados.length}
                  </span>
                </div>

                <div className="coluna-lista">
                  {pedidosFiltrados.length === 0 ? (
                    <p className="vazio">Nenhum pedido aqui</p>
                  ) : (
                    pedidosFiltrados.map((pedido) => {
                      const ehListaDeItens = Array.isArray(pedido.itens);
                      const totalCalculado = obterTotalPedido(pedido);

                      return (
                        <div
                          key={pedido.id}
                          className={`card-pedido ${pedido.status}`}
                        >
                          <div className="card-topo">
                            <strong>{pedido.cliente}</strong>
                            <span>{pedido.horario}</span>
                          </div>

                          {ehListaDeItens ? (
                            <ul className="card-itens-lista">
                              {pedido.itens.map((item) => (
                                <li key={item.id}>
                                  {item.quantidade}x {item.nome} —{" "}
                                  {formatarMoeda(item.preco * item.quantidade)}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="card-itens">{pedido.itens}</p>
                          )}

                          {pedido.observacao && (
                            <small className="card-obs">
                              Obs: {pedido.observacao}
                            </small>
                          )}

                          <div className="card-rodape">
                            {totalCalculado > 0 && (
                              <div className="card-total">
                                Total: <strong>{formatarMoeda(totalCalculado)}</strong>
                              </div>
                            )}

                            <div className="card-acoes">
                              {pedido.status !== "entregue" && (
                                <button
                                  type="button"
                                  className="btn-avancar"
                                  onClick={() => avancarStatus(pedido.id)}
                                >
                                  {pedido.status === "preparando" ? (
                                    <>
                                      <FaUtensils /> Pronto
                                    </>
                                  ) : (
                                    <>
                                      <FaCheck /> Entregar
                                    </>
                                  )}
                                </button>
                              )}

                              <button
                                type="button"
                                className="btn-excluir"
                                onClick={() => removerPedido(pedido.id)}
                                title="Remover comanda"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default Comandas;
