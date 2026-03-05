import express from "express";
import fs from "fs/promises";
import {parse} from "csv-parse/sync";
import cors from 'cors';



const app = express();
const port = 3001

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
    try {
        const file = await fs.readFile("data/dataMovie.json", "utf-8")

        const data = await JSON.parse(file)
      
        res.json(data)
    } catch (err) {
        res.status(500).json({ error: "Failed to load data" })
    }

})


app.listen(port, ()=>{
    console.log(`server running on  http://localhost:${port}`);
})