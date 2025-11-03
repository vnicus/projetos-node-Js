import React, { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { all, deletePedido, changeStatus } from '../api/api.js';
import ItemPedido from '../components/ItemPedido.jsx';

export default function PedidoList() {

    const [pedido, setPedido] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');

    const navigate = useNavigate();

    const fetch = async () => {
        try {

            setLoading(true);

            const res = await all();

            setPedido(res.data.pedidos);

        } catch (err) {

            setError(err.message || "Ocorreu algum erro");

        } finally {

            setLoading(false);

        }
    };// fim fetch

    useEffect(() => {
        fetch();
    }, [])

    // Helper para formatar status para exibição
    const formatStatus = (s) => {
        if (!s) return '';
        return String(s).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    };

    // Opções de status disponíveis extraídas dos pedidos carregados
    const statusOptions = Array.from(
        new Set(pedido.map((p) => p.status_pedido || p.status_entrega).filter(Boolean))
    );

    // Lista de pedidos exibida com base no filtro selecionado
    const displayedPedidos = pedido.filter((p) => {
        const s = p.status_pedido || p.status_entrega || '';
        return filterStatus === 'all' ? true : s === filterStatus;
    });

    const handleDelete = async (id) => {

        if (!window.confirm('Deseja remover o pedido?')) return;

        try {
            setLoading(true);

            const res = await deletePedido(id);

            // Se a API devolve sucesso (2xx) removemos localmente; caso contrário lançamos erro
            if (res && (res.status >= 200 && res.status < 300)) {
                setPedido((prev) => prev.filter((p) => p._id !== id));
            } else {
                throw new Error('Falha ao deletar pedido');
            }

        } catch (err) {
            console.error('Erro ao deletar pedido:', err);
            setError(err?.message || 'Erro ao deletar pedido');
        } finally {
            setLoading(false);
        }

    };

    const handleChangeStatus = async (id) => {
        try {
            setLoading(true);
            setError(null);

            const pedidoAtual = pedido.find((p) => p._id === id);
            if (!pedidoAtual) return;

            const raw = (pedidoAtual.status_entrega || '').toString();
            const current = raw.toLowerCase().replace(/[\s-]/g, '_').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

            let novoStatus;
            if (current === 'pendente') novoStatus = 'em_transito';
            else if (current === 'em_transito') novoStatus = 'entregue';
            else if (current === 'entregue') return;
            else novoStatus = 'em_transito';

            // Envia ambos os campos para cobrir contratos diferentes do backend
            const payload = { status_entrega: novoStatus };

            const res = await changeStatus(id, payload);

            const atualizado = res?.data?.pedido ? res.data.pedido : { ...pedidoAtual, ...payload };

            setPedido((prevPedidos) =>
                prevPedidos.map((p) => (p._id === id ? { ...p, ...atualizado } : p))
            );

        } catch (err) {

            console.error('Erro ao mudar o status do pedido:', err);
            const serverMsg = err?.response?.data?.message || err?.message || 'Erro ao atualizar status';
            setError(serverMsg);
            alert(`Erro ao atualizar status: ${serverMsg}`);

        } finally {

            setLoading(false);
            
        }
    };
    // fim changeStatus

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#012451] to-[#000000] text-white flex flex-col items-center justify-center py-10 px-4">
            {/* Header */}
            <header className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-6 tracking-wide">
                    SISTEMA DE PEDIDOS
                </h2>

                <nav className="flex gap-4 justify-center">
                    <Link
                        to="/create"
                        className="bg-gradient-to-r from-[#0076FF]/60 to-[#004799]/50 hover:bg-[#1766fa] transition-all text-white text-sm px-5 py-2 rounded-full border border-[#FFFFFF] shadow-sm"
                    >
                        Adicionar pedido
                    </Link>

                    <div className="flex gap-4 justify-center">
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-gradient-to-r from-[#0076FF]/60 to-[#004799]/50 bg-[#000000] text-sm px-5 py-2 rounded-full border border-[#FFFFFF] flex items-center gap-2 transition-all shadow-sm"
                        >
                            <option value="all">Todos</option>
                            {statusOptions.map((s) => (
                                <option key={s} value={s}>{formatStatus(s)}</option>
                            ))}
                        </select>
                    </div>
                </nav>
            </header>

            {/* Lista de pedidos */}
            <div className="w-full max-w-2xl bg-[#98C8FF]/20 rounded-2xl border border-[#98C8FF] p-4 overflow-y-auto max-h-[70vh] custom-scrollbar min-h-96">
                {loading && <p className="text-center text-sm text-gray-300">Carregando...</p>}
                {error && <p className="text-center text-red-400">{error}</p>}


                {!loading && displayedPedidos?.length === 0 && (
                    <p className="text-center text-gray-400">Pedidos não encontrados</p>
                )}

                {!loading &&
                    displayedPedidos?.length > 0 &&
                    displayedPedidos.map((p) => (
                        <div key={p._id} className="mb-4">
                            <ItemPedido
                                pedido={p}
                                onDelete={() => handleDelete(p._id)}
                                onChangeStatus={() => handleChangeStatus(p._id)}
                            />
                        </div>
                    ))}
            </div>
        </div>
    );
}