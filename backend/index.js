const express = require("express");
const cors    = require("cors");
const { PrismaClient } = require("@prisma/client");
const { router: authRoutes } = require("./routes/auth.js");
 
const app    = express();
const prisma = new PrismaClient();
 
app.use(cors());
app.use(express.json());
 
// ── Auth ─────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
 
/* ===============================
   GET - LISTAR TODOS LOS PRODUCTOS
================================ */
app.get("/api/products", async (req, res) => {
  try {
    const items = await prisma.producto.findMany({
      include: { category: true },   // incluye nombre de categoría
      orderBy: { id: "desc" },
    });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo productos" });
  }
});
 
/* ===============================
   GET - OBTENER 1 PRODUCTO
================================ */
app.get("/api/products/:id", async (req, res) => {
  try {
    const id   = Number(req.params.id);
    const item = await prisma.producto.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!item) return res.status(404).json({ message: "Producto no encontrado" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo producto" });
  }
});
 
/* ===============================
   POST - CREAR PRODUCTO
================================ */
app.post("/api/products", async (req, res) => {
  try {
    const { name, description, price } = req.body;
    if (!name || price === undefined)
      return res.status(400).json({ message: "Name y price son obligatorios" });
 
    const created = await prisma.producto.create({
      data: {
        name:        String(name).trim(),
        description: description ? String(description).trim() : null,
        price:       Number(price),
      },
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: "Error creando producto" });
  }
});
 
/* ===============================
   PUT - ACTUALIZAR PRODUCTO
================================ */
app.put("/api/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, description, price } = req.body;
 
    const updated = await prisma.producto.update({
      where: { id },
      data: {
        name:        name        !== undefined ? String(name).trim() : undefined,
        description: description !== undefined ? (description ? String(description).trim() : null) : undefined,
        price:       price       !== undefined ? Number(price) : undefined,
      },
    });
    res.json(updated);
  } catch (error) {
    res.status(404).json({ message: "Producto no encontrado" });
  }
});
 
/* ===============================
   DELETE - BORRAR PRODUCTO
================================ */
app.delete("/api/products/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.producto.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: "Producto no encontrado" });
  }
});
 
app.listen(4000, () => {
  console.log("API funcionando en http://localhost:4000");
});
 