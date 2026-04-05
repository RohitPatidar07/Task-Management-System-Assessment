import { Router } from 'express';
import { getTasks, createTask, updateTask, deleteTask, toggleTaskStatus } from '../controllers/task.controller';
import { authMiddleware } from '../middleware/auth.middleware';

import { upload } from '../middleware/multer.middleware';

const router = Router();

router.use(authMiddleware);

router.get('/', getTasks);
router.post('/', upload.single('file'), createTask);
router.patch('/:id', upload.single('file'), updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/toggle', toggleTaskStatus);

export default router;
