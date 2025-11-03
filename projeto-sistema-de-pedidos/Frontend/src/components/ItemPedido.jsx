import React from "react";

export default function ItemPedido({ pedido, onDelete, onChangeStatus }) {
  const status = pedido.status_pedido || pedido.status_entrega || "";

  const checkStatus = (pedido) => {
    const statusLocal = pedido.status_entrega || pedido.status_pedido || "";

    let classes = "text-sm px-3 py-1 rounded-full italic";
    let label = statusLocal;

    switch (statusLocal) {
      case "pendente":
        classes = classes + " bg-yellow-300 text-black border border-yellow-400";
        label = "Pendente";
        break;
      case "em_transito":
      case "em trânsito":
        classes = classes + " bg-orange-400 text-white border border-orange-500";
        label = "Em trânsito";
        break;
      case "entregue":
        classes = classes + " bg-green-500 text-white border border-green-600";
        label = "Entregue";
        break;
      default:
        classes = classes + " bg-gray-600 text-white";
        label = statusLocal || "—";
    }

    return (
      <div className={classes} aria-label={`status-${statusLocal}`}>
        {label}
      </div>
    );
  };

  // Formata a data recebida do backend para 'DD/MM/YYYY' (pt-BR).
  const formatDate = (value) => {
    if (!value) return "—";

    // Aceita timestamps numéricos em string ou number, objetos Date ou ISO strings
    let date;
    if (typeof value === "number") date = new Date(value);
    else if (typeof value === "string" && /^\d+$/.test(value)) date = new Date(Number(value));
    else date = new Date(value);

    if (isNaN(date)) return String(value);

    // usa locale pt-BR para garantir dia/mês/ano
    return date.toLocaleDateString("pt-BR");
  };

  // só permite deletar quando status é "entregue"
  const canDelete = status === "entregue";

  return (
    <div className="flex flex-col justify-between bg-gradient-to-r from-[#0C7EFF]/40 to-[#000F20] rounded-xl p-4 text-white shadow-md w-full max-w-maxd border border-[#5CA7FF]">
      {/* Cabeçalho */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold">{pedido.cliente}</h2>
        </div>

        <div className="flex gap-2 items-center">
          <button
            onClick={onChangeStatus}
            className="bg-gradient-to-b from-[#0C7EFF]/40 to-[#000F20]/40 text-white text-sm px-3 py-1 rounded-full hover:bg-[#0e49b5] transition-all border border-[#5CA7FF]"
          >
            Mudar Status
          </button>

          {checkStatus(pedido)}
        </div>
      </div>

      {/* Corpo */}
      <div className="mt-3">
        <p className="text-sm font-medium">
          Data do Pedido -{" "}
          <span className="font-semibold">{formatDate(pedido.data_pedido)}</span>
        </p>
        <p className="text-sm">{pedido.endereco}</p>
        <p className="text-sm text-[#BFD6FF]">
          {pedido.descricao_pedido || "Sem descrição"}
        </p>
      </div>

      {/* Botão deletar: só ativo se entregue */}
      <div className="mt-2 self-end">
        {onDelete && canDelete && (
          <button
            onClick={onDelete}
            className="text-xs text-red-300 hover:text-red-500"
            title="Remover pedido"
          >
            Deletar
          </button>
        )}

        {onDelete && !canDelete && (
          <button
            disabled
            className="text-xs text-gray-400 cursor-not-allowed opacity-60"
            title="Não é possível remover: pedido ainda não entregue"
          >
            Deletar
          </button>
        )}
      </div>
    </div>
  );
}
