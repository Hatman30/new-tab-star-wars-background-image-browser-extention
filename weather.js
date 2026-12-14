//https://github.com/ArsenTech/source-codes/blob/main/Weather%20App/script.js

const weather_codes = {
     0: {
          name: "Clear Sky",
          icons: {
               day: "clear.svg",
               night: "clear-night.svg"
          }
     },
     1: {
          name: "Mainly Clear",
          icons: {
               day: "clear.svg",
               night: "clear-night.svg"
          }
     },
     2: {
          name: "Partly Cloudy",
          icons: {
               day: "partly-cloudy.svg",
               night: "partly-cloudy-night.svg"
          }
     },
     3: {
          name: "Overcast",
          icons: {
               day: "overcast.svg",
               night: "overcast.svg"
          }
     },
     45: {
          name: "Fog",
          icons: {
               day: "fog.svg",
               night: "fog-night.svg"
          }
     },
     48: {
          name: "Rime Fog",
          icons: {
               day: "rime-fog.svg",
               night: "rime-fog.svg"
          }
     },
     51: {
          name: "Light Drizzle",
          icons: {
               day: "light-drizzle.svg",
               night: "light-drizzle.svg"
          }
     },
     53: {
          name: "Moderate Drizzle",
          icons: {
               day: "drizzle.svg",
               night: "drizzle.svg"
          }
     },
     55: {
          name: "Heavy Drizzle",
          icons: {
               day: "heavy-drizzle.svg",
               night: "heavy-drizzle.svg"
          }
     },
     56: {
          name: "Light Freezing Drizzle",
          icons: {
               day: "drizzle.svg",
               night: "drizzle.svg"
          }
     },
     57: {
          name: "Dense Freezing Drizzle",
          icons: {
               day: "heavy-drizzle.svg",
               night: "heavy-drizzle.svg"
          }
     },
     61: {
          name: "Slight Rain",
          icons: {
               day: "slight-rain.svg",
               night: "slight-rain-night.svg"
          }
     },
     63: {
          name: "Moderate Rain",
          icons: {
               day: "rain.svg",
               night: "rain.svg"
          }
     },
     65: {
          name: "Heavy Rain",
          icons: {
               day: "heavy-rain.svg",
               night: "heavy-rain.svg"
          }
     },
     66: {
          name: "Light Freezing Rain",
          icons: {
               day: "rain.svg",
               night: "rain.svg"
          }
     },
     67: {
          name: "Heavy Freezing Rain",
          icons: {
               day: "heavy-rain.svg",
               night: "heavy-rain.svg"
          }
     },
     71: {
          name: "Slight snowfall",
          icons: {
               day: "light-snow.svg",
               night: "light-snow-night.svg"
          }
     },
     73: {
          name: "Moderate snowfall",
          icons: {
               day: "snow.svg",
               night: "snow.svg"
          }
     },
     75: {
          name: "Heavy snowfall",
          icons: {
               day: "heavy-snow.svg",
               night: "heavy-snow.svg"
          }
     },
     77: {
          name: "Snow Grains",
          icons: {
               day: "snow-grains.svg",
               night: "snow-grains.svg"
          }
     },
     80: {
          name: "Slight Rain Showers",
          icons: {
               day: "slight-rain-showers.svg",
               night: "slight-rain-showers-night.svg"
          }
     },
     81: {
          name: "Moderate Rain Showers",
          icons: {
               day: "rain-showers.svg",
               night: "rain-showers.svg"
          }
     },
     82: {
          name: "Violent Rain Showers",
          icons: {
               day: "heavy-rain-showers.svg",
               night: "heavy-rain-showers.svg"
          }
     },
     85: {
          name: "Light Snow Showers",
          icons: {
               day: "light-snow-showers.svg",
               night: "light-snow-showers.svg"
          }
     },
     86: {
          name: "Heavy Snow Showers",
          icons: {
               day: "heavy-snow-showers.svg",
               night: "heavy-snow-showers.svg"
          }
     },
     95: {
          name: "Thunderstorm",
          icons: {
               day: "thunderstorm.svg",
               night: "thunderstorm.svg"
          }
     },
     96: {
          name: "Slight Hailstorm",
          icons: {
               day: "hail.svg",
               night: "hail.svg"
          }
     },
     99: {
          name: "Heavy Hailstorm",
          icons: {
               day: "heavy-hail.svg",
               night: "heavy-hail.svg"
          }
     }
};

const locationTxt = document.getElementById("location");
const weatherCondName = document.getElementById("weather-condition-name");
const temperatureTxt = document.getElementById("temperature");



//https://ipapi.co/api/#complete-location
async function getLocation() {
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();
    // ipapi.co returns fields including latitude, longitude, city, etc.
    return {
        lat: data.latitude,
        lon: data.longitude,
        name: data.city || "Your Location"
    };
}
async function getWeather(location){
     const { lat, lon } = location;
     const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min`);
     const data = await res.json();
     return {
          name: location.name,
          current: data.current,
          
     }
}

function changeBackground(weatherCode) {
    let backgroundImage;

    if (weatherCode === 0 || weatherCode === 1) {
        // Clear sky
        backgroundImage = "/images/clear.webp"

     } else if (weatherCode === 1) {
     // Mainly Clear
     backgroundImage = "/images/mainlyclear.webp";

          
    } else if (weatherCode === 2) {
        // Partly Cloudy
        backgroundImage = "/images/partlycloudy.webp";

     
    } else if (weatherCode === 3) {
     // Overcast
     backgroundImage = "/images/overcast.webp";

    } else if (weatherCode === 45 || weatherCode === 48) {
        // Fog and Rime Fog
        backgroundImage = "/images/fog.webp";

    } else if ([51, 56].includes(weatherCode)) {
        // Light Drizzle and Light Freezing Drizzle
        backgroundImage = "/images/lightdrizzle.webp";

    } else if ([53].includes(weatherCode)) {
       // Moderate Drizzle
       backgroundImage = "/images/moderatedrizzle.webp";

    } else if ([55,57].includes(weatherCode)) {
       // Heavy Drizzle and Dense Freezing Drizzle
       backgroundImage = "/images/heavydrizzle.webp";

    } else if ([61,66,80].includes(weatherCode)) {
        // Slight Rain and Light Freezing Rain and Slight Rain Showers
        backgroundImage = "/images/lightrain.webp";

    } else if ([63,81].includes(weatherCode)) {
        // Moderate Rain and Moderate Rain Showers
        backgroundImage = "/images/moderaterain.webp";

    } else if ([65, 67, 82].includes(weatherCode)) {
        // Heavy Rain and Heavy Freezing Rain and Violent Rain Showers
        backgroundImage = "/images/heavyrain.webp";

    } else if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) {
        // Snow
        backgroundImage = "/images/snow.webp";

    } else if ([95, 96, 99].includes(weatherCode)) {
        // Thunderstorm
        backgroundImage = "/images/thunderstorm.webp";

    } else {
        // Default background
        backgroundImage = "/images/default.webp";
    }

    document.body.style.backgroundImage = `url("${backgroundImage}")`;
}

async function initWeather(){
     try{
     const location = await getLocation()
     const weather = await getWeather(location)
     const {temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m} = weather.current
     const weatherCondition = weather_codes[weather_code]
     //const imgSrc = `assets/${is_day ? weatherCondition.icons.day : weatherCondition.icons.night}`
     locationTxt.textContent = weather.name
     temperatureTxt.textContent = `${temperature_2m}°C`;
     weatherCondName.textContent = weatherCondition.name
     
     changeBackground(weather_code);

     
     
     
     } catch (e) {
          console.error(e)
          
     }
}

initWeather()