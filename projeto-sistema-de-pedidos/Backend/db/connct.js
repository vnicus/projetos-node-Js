import mongoose from "mongoose";

async function main() {

    try {
        
        await mongoose.connect("mongodb://127.0.0.1:27017/Pedidos");

        console.log("conexão mongo ativo")

    } catch (error) {
        console.error("Erro ao conectar Banco", error)
    }
    
}

main();

export default mongoose;