const express = require("express");
const app = express();
const authRoutes = require("./routes/auth");
app.use(express.json());

app.use("/api", authRoutes);

// Ruta simple para verificar que el servidor esté funcionando
app.get("/", (req, res) => {
  res.send("Servidor backend corriendo");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor backend corriendo en el puerto " + PORT);
});
