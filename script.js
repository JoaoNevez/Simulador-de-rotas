// Inicializa o mapa centrado no Brasil
const map = L.map('map').setView([-14.2350, -51.9253], 4);

// Adiciona camada do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const routeBtn = document.getElementById("routeBtn");
const startInput = document.getElementById("start");
const endInput = document.getElementById("end");
const infoDiv = document.getElementById("info");

let routeLayer;

// Função para buscar coordenadas via Nominatim (OpenStreetMap)
async function getCoordinates(place) {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${place}`);
    const data = await res.json();
    if (data.length === 0) throw new Error("Local não encontrado");
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)];
}

// Calcular rota simples (linha reta) entre dois pontos
routeBtn.addEventListener('click', async () => {
    const start = startInput.value.trim();
    const end = endInput.value.trim();

    if (!start || !end) return alert("Digite ponto de partida e destino!");

    try {
        const startCoords = await getCoordinates(start);
        const endCoords = await getCoordinates(end);

        if (routeLayer) map.removeLayer(routeLayer);

        routeLayer = L.polyline([startCoords, endCoords], { color: 'lime', weight: 4 }).addTo(map);

        map.fitBounds(routeLayer.getBounds());

        // Calcula distância aproximada em km (linha reta)
        const distance = map.distance(startCoords, endCoords) / 1000;
        infoDiv.innerHTML = `Distância aproximada: ${distance.toFixed(2)} km`;

    } catch (error) {
        alert(error.message);
    }
});
