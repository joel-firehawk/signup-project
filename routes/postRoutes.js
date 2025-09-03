import express from "express";
import multer from "multer";
import { getPosts, createPost, updatePost, deletePost } from "../controllers/postController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/', getPosts);
router.post('/', upload.single('image'), createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

export default router;
