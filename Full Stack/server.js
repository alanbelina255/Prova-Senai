const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// servir arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Classe HardwareEngine
class HardwareEngine {
    getData() {
        return {
            cpu: Math.floor(Math.random() * 101), // 0-100%
            ram: (Math.random() * 16).toFixed(1), // 0-16GB
            temperatura: Math.floor(Math.random() * (90 - 30 + 1)) + 30
        };
    }
}

// endpoint
app.get("/api/status", (req, res) => {
    const engine = new HardwareEngine();
    res.json(engine.getData());
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});