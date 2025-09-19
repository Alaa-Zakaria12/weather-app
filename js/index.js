// 1- عناصر الكارد الأول
const cityName = document.getElementById("day1-city");
const dayTemp = document.getElementById("day1-temp");
const dayCondition = document.getElementById("day1-condition");
const dayName = document.getElementById("day1-name");
const dayDate = document.getElementById("day1-date");
const day1Icon = document.getElementById("day1-icon");

// عنصر البحث والدروب داون
const searchInput = document.querySelector(".search-bar input");
const searchResults = document.createElement("ul");
searchResults.classList.add("list-group", "position-absolute", "w-50");
searchInput.parentElement.appendChild(searchResults);

// 2- دالة تجيب بيانات الطقس
async function getWeather(city) {
  const apiKey = "a0f5e39292cb45c882f152234251909";
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`;

  const response = await fetch(url);
  const data = await response.json();

  console.log(data);

  const forecast = data.forecast.forecastday;

  // =================
  // الكارد الأول (اليوم الحالي)
  // =================
  cityName.textContent = data.location.name;
  dayTemp.textContent = forecast[0].day.maxtemp_c + "°C";
  dayCondition.textContent = forecast[0].day.condition.text;
  dayName.textContent = new Date(forecast[0].date).toLocaleDateString("en-US", { weekday: "long" });
  dayDate.textContent = forecast[0].date;

  // لو نهار/ليل غير الأيقونة
  if (data.current.is_day === 1) {
    day1Icon.setAttribute("src", "https:" + data.current.condition.icon); // شمس
  } else {
    day1Icon.setAttribute("src", "https:" + data.current.condition.icon); // قمر (الأيقونة من الـ API بتتغير)
  }

  // =================
  // الكارد التاني
  // =================
  document.getElementById("day2-name").textContent = new Date(forecast[1].date).toLocaleDateString("en-US", { weekday: "long" });
  document.getElementById("day2-date").textContent = forecast[1].date;
  document.getElementById("day2-temp").textContent = forecast[1].day.maxtemp_c + "°C";
  document.getElementById("day2-min").textContent = forecast[1].day.mintemp_c + "°C";
  document.getElementById("day2-condition").textContent = forecast[1].day.condition.text;
  document.getElementById("day2-icon").setAttribute("src", "https:" + forecast[1].day.condition.icon);

  // =================
  // الكارد التالت
  // =================
  document.getElementById("day3-name").textContent = new Date(forecast[2].date).toLocaleDateString("en-US", { weekday: "long" });
  document.getElementById("day3-date").textContent = forecast[2].date;
  document.getElementById("day3-temp").textContent = forecast[2].day.maxtemp_c + "°C";
  document.getElementById("day3-min").textContent = forecast[2].day.mintemp_c + "°C";
  document.getElementById("day3-condition").textContent = forecast[2].day.condition.text;
  document.getElementById("day3-icon").setAttribute("src", "https:" + forecast[2].day.condition.icon);
}

// 3- دالة السيرش (autocomplete)
async function searchCity(query) {
  if (!query) {
    searchResults.innerHTML = "";
    return;
  }

  const apiKey = "a0f5e39292cb45c882f152234251909";
  const url = `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${query}`;

  const response = await fetch(url);
  const cities = await response.json();

  searchResults.innerHTML = "";

  cities.forEach(city => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = `${city.name}, ${city.country}`;
    li.addEventListener("click", () => {
      getWeather(city.name);
      searchResults.innerHTML = "";
      searchInput.value = city.name;
    });
    searchResults.appendChild(li);
  });
}

// 4- ربط البحث بالإنبت
searchInput.addEventListener("input", (e) => {
  searchCity(e.target.value);
});

// أول مدينة افتراضيًا
getWeather("Cairo");
