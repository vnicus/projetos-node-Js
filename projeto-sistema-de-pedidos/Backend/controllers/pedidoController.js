import Pedido from "../models/pedido.js";
import { Types } from "mongoose";

export default class pedidoController {

    static async create(req, res) {

        const { cliente, endereco, descricao_pedido, status_entrega, data_pedido } = req.body;

        if (!cliente)
            return res.status(422).json({ message: "informe Cliente" });
        if (!endereco)
            return res.status(422).json({ message: "informe o Endereço" });

        const pedido = new Pedido({
            cliente,
            endereco,
            descricao_pedido,
            status_entrega,
            data_pedido,
        });

        try {

            await pedido.save();

            res.status(200).json({ message: "Sucesso ao criar novo pedido" });

        } catch (error) {

            res.status(500).json({ message: "Erro ao criar pedido" });

        }

    }// fim create

    static async all(req, res) {

        try {

            const pedidos = await Pedido.find({});

            res.status(200).json({ pedidos });

        } catch (error) {
            res.status(500).json({ message: "Erro ao listar pedidos", error });
        }

    }// fim all

    static async statusEntrega(req, res) {

        const status = req.params.status;

        if (!status)
            res.status(422).json({ message: "Informe o status que deseja filtrar" });

        try {

            const pedidos = await Pedido.find({ status_entrega: status });

            res.status(200).json({ pedidos });

        } catch (error) {
            res.status(500).json({ message: "Erro ao listar pedidos", error });
        }


    }// fim statusEntrega

    static async update(req, res) {

        try {

            const id = req.params.id;

            const { status_entrega } = req.body;

            const objectId = Types.ObjectId;

            if (!objectId.isValid(id))
                return res.status(422).json({ message: "Id inválido" });

            if (!status_entrega)
                return res.status(422).json({ message: "Status de entrega não informado" });

            const updateStatus = await Pedido.findByIdAndUpdate(id, { status_entrega }, { new: true });

            if (!updateStatus) {
                return res.status(404).json({ message: "Pedido não encontrado" });
            }

            res.status(200).json({ message: "Status de entrega alterado com sucesso" });


        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar pedidos", error });
        }

    }//fim update

    static async remove(req, res) {

        const id = req.params.id;

        if (!Types.ObjectId.isValid(id))
            return res.status(422).json({ message: "Id inválido" });

        try {

            const pedido = await Pedido.findById(id);

            if (!pedido)
                return res.status(404).json({ message: "Pedido não encontrado" });

            if (pedido.status_entrega != "entregue")
                return res.status(422).json({ message: "Pedido ainda não entregue, não pode ser feito a remoção" });

            await Pedido.findByIdAndDelete(id);

            res.status(200).json({ message: "Pedido removida com sucesso" });


        } catch (error) {
            res.status(500).json({ message: "Erro ao remover pedido", error });
        }

    }// fim remove

}