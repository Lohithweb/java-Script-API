const apiKey = "b96c8f1723ac571f043117297eefb05b";

async function getWeather() {
    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (response.ok) {
            document.getElementById("weatherCard").style.display = "block";
            document.getElementById("cityName").textContent = data.name;
            document.getElementById("temperature").textContent = "🌡 Temperature: " + data.main.temp + " °C";
            document.getElementById("humidity").textContent = "💧 Humidity: " + data.main.humidity + " %";
            document.getElementById("condition").textContent = "☁ Condition: " + data.weather[0].main;
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.log(error);
        alert("Error fetching weather.");
    }
}