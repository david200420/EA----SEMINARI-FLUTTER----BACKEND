import { Router } from 'express';
import * as usuarioController from '../controller/usuarioController';
import { authenticateToken, authenticateOwner, authenticateRefreshToken } from '../auth/middleware';

const router = Router();

// =========================================================================
// 1. RUTAS PÚBLICAS Y ESTÁTICAS
// =========================================================================

router.post('/login', usuarioController.login);

router.post('/refresh', authenticateRefreshToken, usuarioController.refreshAccessToken);

router.post('/', usuarioController.createUser);


// =========================================================================
// 2. RUTAS PROTEGIDAS GENERALES
// =========================================================================


router.get('/:id', authenticateToken, usuarioController.getUserById);
router.get('/', authenticateToken, usuarioController.getAllUsers);

router.put('/:id', usuarioController.updateUserById);

router.delete('/:id', authenticateOwner, usuarioController.deleteUserById);

export default router;