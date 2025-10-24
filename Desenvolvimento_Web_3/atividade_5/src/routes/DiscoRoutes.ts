import { Router } from 'express';
import DiscoController from '../controllers/DiscoController';

const router = Router();

// Rotas do CRUD
router.post('/discos', DiscoController.create);
router.get('/discos', DiscoController.findAll);
router.get('/discos/:id', DiscoController.findOne); 
router.put('/discos/:id', DiscoController.update);
router.delete('/discos/:id', DiscoController.delete);

export default router;