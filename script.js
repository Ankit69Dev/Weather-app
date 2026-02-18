async function getWeather() {
  const city = document.getElementById("city").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const response = await fetch(`/api/fetch?city=${city}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    document.getElementById("temp").innerText =
      `Temperature: ${data.temp} °C`;

    document.getElementById("condition").innerText =
      `Condition: ${data.condition}`;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.humidity} %`;

    document.getElementById("wind").innerText =
      `Wind Speed: ${data.wind} m/s`;

  } catch (error) {
    alert(error.message || "Error fetching weather data");
    console.error(error);
  }
}
