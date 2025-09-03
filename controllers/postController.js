import { db, storage } from "../config/firebase.js";


// GET all posts
export const getPosts = async (req, res) => {
    try {
        const snapshot = await db.collection('posts').get();
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.status(200).send({ success: true, message: "Posts returned", data });
    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
};


// Create post with image
export const createPost = async (req, res) => {
    try {
        if (!req.file) return res.status(400).send({ success: false, message: 'No image file uploaded.' });

        const fileName = Date.now() + '-' + req.file.originalname;
        const file = storage.file(fileName);

        const stream = file.createWriteStream({ metadata: { contentType: req.file.mimetype } });

        stream.on('error', err => res.status(500).send({ success: false, message: 'Error uploading image.' }));

        stream.on('finish', async () => {
            await file.makePublic();
            const publicUrl = `https://storage.googleapis.com/${storage.name}/${fileName}`;

            const postJson = {
                name: req.body.name,
                email: req.body.email,
                contactNumber: req.body.contactNumber,
                image: publicUrl
            };

            await db.collection('posts').add(postJson);
            res.status(200).send({ success: true, message: "Post created with image", data: postJson });
        });

        stream.end(req.file.buffer);

    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
};


// Update post
export const updatePost = async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body;

        const docRef = db.collection('posts').doc(id);
        const doc = await docRef.get();
        if (!doc.exists) return res.status(404).send({ success: false, message: "Post not found" });

        await docRef.update(updatedData);
        res.status(200).send({ success: true, message: "Post updated" });

    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
};


// Delete post
export const deletePost = async (req, res) => {
    try {
        const id = req.params.id;

        const docRef = db.collection('posts').doc(id);
        const doc = await docRef.get();
        if (!doc.exists) return res.status(404).send({ success: false, message: "Post not found" });

        await docRef.delete();
        res.status(200).send({ success: true, message: "Post deleted" });

    } catch (error) {
        res.status(500).send({ success: false, message: error.message });
    }
};
