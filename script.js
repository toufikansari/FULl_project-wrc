const cityInput = document.querySelector(".city-input");
const serchBtn = document.querySelector(".serch-button");

const weatherInfoSection = document.querySelector(".wether-info");
const notFoundSection = document.querySelector(".not-found");
const searchCitySection = document.querySelector(".search-city");

const countryText = document.querySelector(".country-text");
const tempText = document.querySelector(".temp-text");
const contitionText = document.querySelector(".contition-text");
const humidityValueTxt = document.querySelector(".humidity-value-text");
const windValueTxt = document.querySelector(".Wind-value-text");
const weatherSummaryImd = document.querySelector(".wether-summery-img");
const currentDateTxt = document.querySelector(".current-date-text");

const forecastItemContainer = document.querySelector(
  ".forecast-item-container"
);

const apiKey = "03f730d7cf6287f55338df73aec37cf7";

serchBtn.addEventListener("click", () => {
  if (cityInput.value.trim() != "") {
    updateWeatheInfo(cityInput.value);
    cityInput.value = "";
    cityInput.blur();
  }
});

cityInput.addEventListener("keydown", (event) => {
  if (event.key == "Enter" && cityInput.value.trim() != "") {
    updateWeatheInfo(cityInput.value);
    cityInput.value = "";
    cityInput.blur();
  }
});

async function getFetchData(endpoint, city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/${endpoint}?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(apiUrl);
  return response.json();
}

function getweatherIcon(id) {
  console.log(id);

  if (id >= 200 && id <= 232) return "thunderstorm.svg";
  if (id >= 300 && id <= 321) return "drizzle.svg";
  if (id >= 500 && id <= 531) return "rain.svg";
  if (id >= 600 && id <= 622) return "snow.svg";
  if (id >= 701 && id <= 781) return "atmosphere.svg";
  if (id === 800) return "clear.svg";
  if (id >= 801 && id <= 804) return "atmosphere.svg";
  return "default.svg"; // Fallback icon
}

function getCurrentDate() {
  const currentDate = new Date();
  const options = {
    weekday: "short",
    day: "2-digit",
    month: "short",
  };
  return currentDate.toLocaleDateString("en-GB", options);
}

async function updateWeatheInfo(_city) {
  const weatherDate = await getFetchData("weather", _city);
  if (weatherDate.cod != 200) {
    showDisplaySection(notFoundSection);
    return;
  }

  console.log(weatherDate);
  const {
    name: country,
    main: { temp, humidity },
    weather: [{ id, main }],
    wind: { speed },
  } = weatherDate;

  countryText.textContent = country;
  tempText.textContent = Math.round(temp) + "°C";
  contitionText.textContent = main;
  humidityValueTxt.textContent = humidity + "%";
  windValueTxt.textContent = speed + "M/s";

  currentDateTxt.textContent = getCurrentDate();
  weatherSummaryImd.src = `assets/assets/assets/weather/${getweatherIcon(id)}`;

  await updateForecastsInfo(_city);
  showDisplaySection(weatherInfoSection);
}

async function updateForecastsInfo(_city) {
  const forecastsData = await getFetchData("forecast", _city);
  const timeTaken = "12:00:00"; // daily noon time data

  //  forecastItemContainer.innerHTML =''
  const todayDate = new Date().toISOString().split("T")[0]; 
  console.log("Today:", todayDate);

  // Filter forecast for today's 12:00:00
  const todayForecast = forecastsData.list.find((f) =>
    f.dt_txt.includes(`${todayDate} ${timeTaken}`)
  );

  console.log("Today Forecast:", todayForecast);
}

function updateForecastsItem(weatherDate) {
  const {
    dt_txt: date,
    main: { temp },
    weather: [{ id }],
  } = weatherDate;

  const dateObj = new Date(date);
  const options = { day: "2-digit", month: "short" };
  const formattedDate = dateObj.toLocaleDateString("en-GB", options);

  const forecastItem = `
    <div class="forecast-item">
      <h5 class="forecast-item-date regular-text">${formattedDate}</h5>
      <img src="assets/assets/assets/weather/${getweatherIcon(
        id
      )}" alt="icon" class="forecast-item-img">
      <h5 class="forecast-item-temp">${Math.round(temp)}°C</h5>
    </div>
  `;

  forecastItemContainer.insertAdjacentHTML("beforeend", forecastItem);
}

function showDisplaySection(section) {
  [weatherInfoSection, searchCitySection, notFoundSection].forEach(
    (section) => (section.style.display = "none")
  );
  section.style.display = "flex";
}
