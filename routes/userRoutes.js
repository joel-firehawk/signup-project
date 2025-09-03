import express from "express";
import { getUsers, createUser, loginUser, getUserById, updateUser} from "../controllers/userController.js";

const router = express.Router();

router.get('/', getUsers);
router.post('/', createUser);
router.post('/login', loginUser);
router.get('/:id', getUserById);
router.put('/:id', updateUser);

export default router;
