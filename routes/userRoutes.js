import express from "express";
import multer from "multer";
import { getUsers, createUser, loginUser, getUserById, updateUser} from "../controllers/userController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/', getUsers);
router.post('/', createUser);
router.post('/login', loginUser);
router.get('/:id', getUserById);
router.put('/:id', updateUser);

export default router;
