import mongoose from "../db/connct.js";

const { Schema } = mongoose;

const pedidoSchema = new Schema(
    {
        cliente: {
            type: String,
            require: true,
            trim: true
        },
        endereco: {
            type: String,
            require: true,
            trim: true
        },
        descricao_pedido: {
            type: String,
            trim: true
        },
        status_entrega: {
            type: String,
            trim: true,
            enum: ["pendente", "em_transito", "entregue"],
            default: "pendente"
        },
        data_pedido: {
            type: Date,
        }
    }
);

const Pedido = mongoose.model("Pedido", pedidoSchema);

export default Pedido;