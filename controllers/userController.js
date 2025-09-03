import bcrypt from "bcrypt";
import { db } from "../config/firebase.js";


// GET all users (without passwords)
export const getUsers = async (req, res) => {
    try {
        const snapshot = await db.collection('users').get();
        const data = snapshot.docs.map(doc => {
            const { password, ...rest } = doc.data();
            return { id: doc.id, ...rest };
        });

        res.status(200).send({ success: true, message: 'Users returned', data });
    } catch (error) {
        res.status(500).send({ success: false, message: error?.message });
    }
};


// Register new user
export const createUser = async (req, res) => {
    const { email, name, password } = req.body;
    if (!email || !password) {
        return res.status(400).send({ success: false, message: "Email and password are required" });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = { email, name, password: hashedPassword };

        const existingUser = await db.collection('users').where('email', '==', email).get();
        if (!existingUser.empty) {
            return res.status(400).send({ success: false, message: "Email already exists" });
        }

        await db.collection('users').add(user);
        res.status(201).send({ success: true, message: 'User added', data: { email, name } });
    } catch (error) {
        res.status(500).send({ success: false, message: error?.message });
    }
};


// Login user
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).send({ success: false, message: "Email and password are required" });

    try {
        const userSnapshot = await db.collection('users').where('email', '==', email).get();
        if (userSnapshot.empty) return res.status(400).send({ success: false, message: "User not found" });

        const userDoc = userSnapshot.docs[0];
        const user = userDoc.data();
        const userId = userDoc.id;

        const match = await bcrypt.compare(password, user.password);
        if (match) return res.status(200).send({ success: true, message: "Login successful", id: userId });
        else return res.status(401).send({ success: false, message: "Incorrect password" });

    } catch (error) {
        res.status(500).send({ success: false, message: error?.message });
    }
};


// Get user by ID
export const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const userRef = db.collection('users').doc(id);
        const userDoc = await userRef.get();

        if (!userDoc.exists) return res.status(404).send({ success: false, message: 'No user found' });

        const { password, ...userData } = userDoc.data();
        res.status(200).send({ success: true, message: 'User returned', data: { id: userDoc.id, ...userData } });

    } catch (error) {
        res.status(500).send({ success: false, message: error?.message });
    }
};


// Update user
export const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const updateData = req.body;

        const userRef = db.collection('users').doc(id);
        const userDoc = await userRef.get();
        if (!userDoc.exists) return res.status(404).send({ success: false, message: 'No user found' });

        await userRef.update(updateData);
        res.status(200).send({ success: true, message: "User Updated" });

    } catch (error) {
        res.status(500).send({ success: false, message: error?.message });
    }
};
