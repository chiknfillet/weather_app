import {getWeatherIcon} from './fetch_data.js'

export default function(data) {
  updateUI.updateLocation({
    location: data.resolvedAddress,
    temp: data.currentConditions.temp,
    latitude: data.latitude,
    longitude: data.longitude,
    desciprtion: data.description,
    icon: data.currentConditions.icon
  })
  updateUI.updateForecast(data.days.slice(0, 4))
  updateUI.updateCurrentConditions({
    temp: data.currentConditions.temp,
    feelslike: data.currentConditions.feelslike,
    cloudcover: data.currentConditions.cloudcover,
    visibility: data.currentConditions.visibility,
    humidity: data.currentConditions.humidity,
    windspeed: data.currentConditions.windspeed,
    winddir: data.currentConditions.winddir,
    sunrise: data.currentConditions.sunrise,
    sunset: data.currentConditions.sunset
  })
}

const updateUI = (() => {
  const searchBar = document.querySelector('input')

  const iconEl = document.querySelector('.search-result > i')
  const locationEl = document.querySelector('#location');
  const tempEl = document.querySelector('.temperature');
  const latitude = document.querySelector('.latitude')
  const longitude = document.querySelector('.longitude')
  const description = document.querySelector('.description')

  const forecast_container = document.querySelector('.forecasts')

  const conditions = document.querySelectorAll('.conditions > div')

  function updateLocation(data) {
    searchBar.value = ''
    locationEl.textContent = data.location;
    iconEl.className = getWeatherIcon(data.icon)

    tempEl.textContent = convertToCelcius(data.temp);
    latitude.textContent = data.latitude
    longitude.textContent = data.longitude
    description.textContent = data.desciprtion
  }

  function updateForecast(data) {
    forecast_container.innerHTML = ''
    data.forEach(day => {
      makeForecastSlot(day)
    })
  }

  function makeForecastSlot(data) {
    const container = document.createElement('div')
    container.classList.add('forecast')

    const day = document.createElement('p')
    day.textContent = convertDatetoDay(data.datetime)
    const icon = document.createElement('i')
    icon.className = getWeatherIcon(data.icon)
    const weather = document.createElement('p')
    weather.textContent = data.conditions
    const temperature = document.createElement('p')
    temperature.textContent = `${convertToCelcius(data.tempmin)} ~ ${convertToCelcius(data.tempmax)}`
    const rainChance = document.createElement('p')
    rainChance.textContent = data.precipprob + '% rain chance'

    const contents = [day, icon, weather, temperature, rainChance]

    contents.forEach(content => {
      container.appendChild(content)
    })
    forecast_container.appendChild(container)
  }

  function updateCurrentConditions(data) {
    const handlers = {
      temp: value => convertToCelcius(value),
      feelslike: value => convertToCelcius(value),
      cloudcover: value => value + '%',
      visibility: value => value,      
      humidity: value => value + '%',
      windspeed: value => value + ' km/h',
      winddir: value => value + '°',
      sunrise: value => formatTime(value),         
      sunset: value => formatTime(value)
    };

    conditions.forEach(condition => {
      const handler = handlers[condition.id];
      console.log(handler)
      if (handler) {
        const raw = data[condition.id];          // get the property from your object
        condition.querySelector('p').textContent = handler(raw);    // format with the handler
      }
    });
  }

  function formatTime(timeString) {
    const [hourString, minute] = timeString.split(":");
    return `${+hourString % 12 || 12}:${minute} ${+hourString < 12 ? " AM" : " PM"}`;
  }

  function convertToCelcius(temp) {
    const celsius = (temp - 32) * 5 / 9;
    return celsius.toFixed(1) + ' °C'
  }

  function convertDatetoDay(date) {
    const today = new Date().toISOString().split("T")[0]; 
    
    const dateObj = new Date(date);
    const options = { weekday: "long" };
    const dayName = dateObj.toLocaleDateString("en-US", options);
    return (date === today) ? `Today: ${dayName}` : dayName
  }

  return { 
    updateLocation,
    updateForecast,
    updateCurrentConditions
  };
})();

