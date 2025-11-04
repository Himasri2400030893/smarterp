import express from 'express';
import cors from 'cors';
import { MongoClient } from 'mongodb';

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb+srv://Admin:admin@cluster0.y23c8o2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
const dbName = "erp";
const client = new MongoClient(url);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Testing Service
app.get("/", async (req, res) => {
    res.status(200).json({ message: "Hello World from Express JS" });
});

// SIGN UP OPERATION
app.post("/signup", async (req, res) => {
    try {
        await client.connect(); // Wait for connection
        const db = client.db(dbName);
        const collection = db.collection("users");

        await collection.insertOne(req.body); // Wait for insert

        res.status(200).json({ message: "Registered Successfully" }); // Send JSON object
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    } finally {
        await client.close(); // Close after operation
    }
});
//LOGIN OPERATION
app.post("/login", async (req, res)=>{
    try
    {
        await client.connect(); //Establish connection with MongoDB
        const db = client.db(dbName); //Connecting wit the DB

        const user = await db.collection("users").findOne({email: req.body.email, password: req.body.password});
        if(!user)
            return res.status(200).json("301::Invalid Credentials!");

        res.status(200).json("300::Login Success");
    }catch(err)
    {
        console.log(err);
    }finally
    {
        await client.close(); // Close the Connection
    }
});