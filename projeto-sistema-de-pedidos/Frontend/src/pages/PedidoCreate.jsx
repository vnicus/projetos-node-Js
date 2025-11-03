import React from 'react';
import { useNavigate } from 'react-router-dom';
import FormPedido from '../components/FormPedido.jsx';
import { create } from '../api/api.js';

export default function PedidoCreate() {
    const navigate = useNavigate();

    const handleCreate = async (formData) => {

        try {

            await create(formData);

            navigate('/')

        } catch (error) {
            console.error("Erro ao adicionar pedido", error)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#012451] to-[#000000] text-white flex flex-col items-center justify-center py-10 px-4">
            {/* Cabeçalho */}
            <header className="mb-10 text-center">
                <h2 className="text-3xl font-bold tracking-wide">ADICIONAR NOVO PEDIDO</h2>
            </header>

            {/* Formulário */}
            <div className="w-full max-w-lg bg-[#011B47]/50 border border-[#1B4FA3] rounded-2xl p-8 shadow-md">
                <FormPedido onSubmit={handleCreate} />
            </div>
        </div>
    );

}