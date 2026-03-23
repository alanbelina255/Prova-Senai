class ComponenteMonitor {
    constructor(id) {
        this.element = document.getElementById(id);
    }

    atualizar(valor, tipo) {
        this.element.textContent = `${tipo}: ${valor}`;
    }
}

class CardHardware extends ComponenteMonitor {
    atualizar(valor, tipo) {
        super.atualizar(valor, tipo);

        // regra de alerta
        if (
            (tipo === "Temp" && valor > 75) ||
            (tipo === "CPU" && valor > 90)
        ) {
            this.element.classList.add("alerta-critico");
        } else {
            this.element.classList.remove("alerta-critico");
        }
    }
}

// instâncias
const cpuCard = new CardHardware("cpu");
const ramCard = new CardHardware("ram");
const tempCard = new CardHardware("temp");

// fetch a cada 2s
async function atualizarDados() {
    const res = await fetch("/api/status");
    const data = await res.json();

    cpuCard.atualizar(data.cpu + "%", "CPU");
    ramCard.atualizar(data.ram + "GB", "RAM");
    tempCard.atualizar(data.temperatura + "°C", "Temp");
}

setInterval(atualizarDados, 2000);
