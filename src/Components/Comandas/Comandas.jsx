import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUtensils, FaCheck, FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import "./Comandas.css";

const CARDAPIO = [
  //burgers
  { id: 1, nome: "Smash Burger", preco: 24.9, categoria: "Hambúrgueres" },
  { id: 2, nome: "Duplo Bacon", preco: 32.5, categoria: "Hambúrgueres" },
  // cafés
  { id: 3, nome: "Espresso", preco: 8.0, categoria: "Cafés" },
  { id: 4, nome: "Cappuccino", preco: 13.5, categoria: "Cafés" },
  //acompanhamentos
  { id: 5, nome: "Batata Rústica", preco: 16.0, categoria: "Acompanhamentos" },
  //sobremesas
  { id: 6, nome: "Donut Chocolate", preco: 12.0, categoria: "Sobremesas"},
  //bebidas
  { id: 7, nome: "Refrigerante", preco: 7.0, categoria: "Bebidas" },
];

const CATEGORIAS = ["Hambúrgueres", "Cafés", "Acompanhamentos", "Bebidas", "Sobremesas"];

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
        <div>
          <h1>Burger & Coffee PDV</h1>
          <span>Operador: {usuarioLogado}</span>
        </div>

        <button type="button" className="btn-sair" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <section className="resumo-metricas">
        <div className="metrica-card">
          <span>Comandas ativas</span>
          <strong>{pedidosAtivos}</strong>
        </div>

        <div className="metrica-card">
          <span>Entregues</span>
          <strong>{pedidosEntregues}</strong>
        </div>

        <div className="metrica-card">
          <span>Total de comandas</span>
          <strong>{totalPedidos}</strong>
        </div>

        <div className="metrica-card destaque">
          <span>Faturamento (entregues)</span>
          <strong>{formatarMoeda(faturamentoEntregue)}</strong>
        </div>

        <div className="metrica-card">
          <span>Previsto geral</span>
          <strong>{formatarMoeda(faturamentoTotal)}</strong>
        </div>
      </section>

      <section className="novo-pedido-card">
        <h2>Nova Comanda</h2>

        <div className="cardapio-categorias">
          {CATEGORIAS.map((categoria) => {
            const produtosDaCategoria = CARDAPIO.filter(
              (item) => item.categoria === categoria
            );

            return (
              <div key={categoria} className="categoria-bloco">
                <h3>{categoria}</h3>
                <div className="atalhos-grid">
                  {produtosDaCategoria.map((produto) => (
                    <button
                      key={produto.id}
                      type="button"
                      className="btn-atalho"
                      onClick={() => adicionarItem(produto)}
                    >
                      <span>+ {produto.nome}</span>
                      <strong>{formatarMoeda(produto.preco)}</strong>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {itensSelecionados.length > 0 && (
          <div className="carrinho-comanda">
            <div className="carrinho-itens">
              {itensSelecionados.map((item) => (
                <div key={item.id} className="item-selecionado">
                  <span>
                    {item.quantidade}x {item.nome} (
                    {formatarMoeda(item.preco * item.quantidade)})
                  </span>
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
              ))}
            </div>
            <div className="carrinho-total">
              Total da comanda: <strong>{formatarMoeda(totalPedido)}</strong>
            </div>
          </div>
        )}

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
      </section>

      <section className="quadro-pedidos">
        {["preparando", "pronto", "entregue"].map((statusAtual) => {
          const pedidosFiltrados = pedidos.filter(
            (p) => p.status === statusAtual
          );

          const titulos = {
            preparando: "Preparando",
            pronto: "Pronto para retirada!",
            entregue: "Pedido Entregue",
          };

          return (
            <div key={statusAtual} className="coluna-status">
              <h3>
                {titulos[statusAtual]} ({pedidosFiltrados.length})
              </h3>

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
                              {item.quantidade}x {item.nome} -{" "}
                              {formatarMoeda(item.preco * item.quantidade)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="card-itens">{pedido.itens}</p>
                      )}

                      {totalCalculado > 0 && (
                        <div className="card-total">
                          Total: <strong>{formatarMoeda(totalCalculado)}</strong>
                        </div>
                      )}

                      {pedido.observacao && (
                        <small className="card-obs">
                          Obs: {pedido.observacao}
                        </small>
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
                                <FaUtensils /> Marcar Pronto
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
                  );
                })
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default Comandas;