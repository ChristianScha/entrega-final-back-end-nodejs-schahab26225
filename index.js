import bodyParser from "body-parser";
import cors from "cors";
import express from "express";

const app = express();

app.use(
  cors({
    origin: "",
  }),
);

app.use(bodyParser.json());

app.use((req, res, next) => {
  console.log(`Datos recibidos: ${req.method} ${req.url}`);
  next();
});

app.use((req, res, next) => {
  //console.log("test 2")
  res.status(404).json({
    error: "404 ruta no encontrada",
    mensaje: `el recurso ${req.url} no existe`,
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
