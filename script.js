const localData = {
    "santo domingo": { name: "Santo Domingo", country: "Rep. Dominicana", temp: 30, desc: "Cielo Despejado", hum: 70, wind: 15, icon: "bi-sun-fill" },
    "madrid": { name: "Madrid", country: "España", temp: 18, desc: "Nubes Dispersas", hum: 40, wind: 10, icon: "bi-cloud-sun-fill" },
    "nueva york": { name: "Nueva York", country: "EE.UU", temp: 12, desc: "Lluvia Ligera", hum: 85, wind: 22, icon: "bi-cloud-rain-fill" },
    "ny": { name: "Nueva York", country: "EE.UU", temp: 12, desc: "Lluvia Ligera", hum: 85, wind: 22, icon: "bi-cloud-rain-fill" },
    "tokio": { name: "Tokio", country: "Japón", temp: 22, desc: "Tormenta Eléctrica", hum: 90, wind: 30, icon: "bi-cloud-lightning-fill" }
};

const cityInput = document.getElementById('cityInput');
const weatherDisplay = document.getElementById('weatherDisplay');
const btnClose = document.getElementById('btnClose');

function searchWeather(city) {
    const query = city.toLowerCase().trim();
    const data = localData[query];

    if (data) {
        document.getElementById('cityName').textContent = data.name;
        document.getElementById('countryName').textContent = data.country;
        document.getElementById('tempValue').textContent = data.temp;
        document.getElementById('description').textContent = data.desc;
        document.getElementById('humidityValue').textContent = data.hum;
        document.getElementById('windValue').textContent = data.wind;
        document.getElementById('iconContainer').innerHTML = `<i class="bi ${data.icon} weather-icon"></i>`;
        
        weatherDisplay.classList.remove('hidden');
    } else {
        alert("Ciudad no encontrada en la base de datos de Omeleiky. Intenta con: Santo Domingo, Madrid o NY.");
    }
}

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && cityInput.value !== "") {
        searchWeather(cityInput.value);
    }
});

btnClose.addEventListener('click', () => {
    weatherDisplay.classList.add('hidden');
    cityInput.value = "";
});