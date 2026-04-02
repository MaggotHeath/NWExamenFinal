const express = require('express');
const cors = require('cors');
const {PrismaClient} = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

//Lista
app.get("/api/products", async (req, res) => {
    const item = prisma.product.findMany({orderBy: {id: "desc"}});
});

//Seleccionar 1 producto
app.get("/api/products/:id", async (req, res) => {
    const id = Number(req.params.id);
    const item = await prisma.product.findUnique({where: {id}});
    if (item) return res.status(400).json({message: "Not Found"});
    res.json(item);
});

//Crear
app.post("/api/products", async (req, res) => {
    const {name, descripcion, precio} = req.body;
    if(!name || price === undefined){
        return res.status(400).json({message: "Name and prices are requires!"});
    }

    const created = await prisma.product.create ({
        data: {
            name: String(name).trim(),
            descripcion: descripcion ? String(descripcion).trim(): null,
            price: Number(price), 
        },
    });
    res.status(201).json(created);
});

//Actualizar
app.put("/api/products/:id", async (req, res) => {
    const id = Number (req.params.id);
    const {name, descripcion, precio} = req.body;
    if(!name || price === undefined){
        return res.status(400).json({message: "Name and prices are requires!"});
    }

    const updated = await prisma.product.update ({
        where:(id),
        data: {
            name: name === undefined ? undefined: String(name).trim(),
            descripcion: descripcion === undefined ? undefined: (descripcion ? String(descripcion).trim(): null),
            price: price === undefined ? undefined: Number(price), 
        },
    });
    res.json(updated);
});

//Borrar
app.delete("/api/products/:id", async (req, res) => {
    const id = Number (req.params.id);
    
    try {
        await prisma.product.delete({where: {id}});
        res.status(204).send();
    } catch (error){
        res.status(404).json({message: "Not Found"});
    }
    
});
app.listen(4000, () => console.log("API en http://localhost:4000"));