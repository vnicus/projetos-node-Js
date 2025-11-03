import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function FormularioPedido({ initialData, onSubmit }) {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        cliente: "",
        endereco: "",
        descricao_pedido: "",
        status_entrega: "pendente",
        data_pedido: "",
        ...initialData,
    });

    useEffect(() => {

        if (!formData.data_pedido) {
            const dateFromInitial = initialData && initialData.data_pedido
                ? String(initialData.data_pedido).split('T')[0]
                : new Date().toISOString().split('T')[0];
            setFormData(f => ({ ...f, data_pedido: dateFromInitial }))
        }

    }, []);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(f => ({ ...f, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const isoDate = formData.data_pedido
            ? new Date(formData.data_pedido).toISOString()
            : new Date().toISOString();

        const finalData = { ...formData, data_pedido: isoDate };
        if (onSubmit) onSubmit(finalData);

        navigate("/");
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg p-6 rounded-3xl text-white space-y-4"
        >
            {/* Nome */}
            <div>
                <label
                    htmlFor="cliente"
                    className="block text-sm font-semibold mb-1 text-white"
                >
                    Nome do Cliente
                </label>
                <input
                    required
                    name="cliente"
                    id="cliente"
                    type="text"
                    value={formData.cliente}
                    onChange={handleChange}
                    className="w-full bg-[#00132A] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#56A5FF]"
                />
            </div>

            {/* Endereço */}
            <div>
                <label
                    htmlFor="endereco"
                    className="block text-sm font-semibold mb-1 text-white"
                >
                    Endereço
                </label>
                <input
                    required
                    name="endereco"
                    id="endereco"
                    type="text"
                    value={formData.endereco}
                    onChange={handleChange}
                    className="w-full bg-[#00132A] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#56A5FF]"
                />
            </div>

            {/* Descrição */}
            <div>
                <label
                    htmlFor="descricao_pedido"
                    className="block text-sm font-semibold mb-1 text-white"
                >
                    Descrição do pedido
                </label>
                <textarea
                    name="descricao_pedido"
                    id="descricao_pedido"
                    value={formData.descricao_pedido}
                    onChange={handleChange}
                    placeholder="Digite a descrição do pedido..."
                    className="w-full bg-[#00132A] text-white rounded-lg px-3 py-2 h-52 resize-none focus:outline-none focus:ring-2 focus:ring-[#56A5FF]"
                />
            </div>

            {/* Data do pedido (oculta ou opcional) */}
            <input
                type="hidden"
                name="data_pedido"
                id="data_pedido"
                value={formData.data_pedido}
                onChange={handleChange}
            />

            {/* Botões */}
            <div className="flex justify-center gap-4 pt-4">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="bg-gradient-to-r from-[#FF0000] to-[#990000] text-white font-medium px-5 py-2 rounded-full hover:opacity-90 transition-all border border-[#FFFFFF] text-sm"
                >
                    Cancelar e voltar
                </button>
                <button
                    type="submit"
                    className="bg-gradient-to-r from-[#0076FF] to-[#004799] text-white font-medium px-5 py-2 rounded-full hover:opacity-90 transition-all border border-[#FFFFFF] text-sm"
                >
                    Adicionar pedido
                </button>
            </div>
        </form>
    );
}