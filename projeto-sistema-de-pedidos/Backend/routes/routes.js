import { Router } from "express";
import pedidoController from "../controllers/pedidoController.js";

const routes = Router();

routes.post('/create', pedidoController.create);

routes.get('/all', pedidoController.all);

routes.get('/:status', pedidoController.statusEntrega);

routes.patch('/:id', pedidoController.update);

routes.delete('/:id', pedidoController.remove);

export default routes;