

async function getData(location) {
  try {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=TZFZTWXGBB2FE3HEDNXC3RR59`, {mode: 'cors'})
    return response.json();
  }
  catch (err) {
    throw new Error(err)
  }
}

function getWeatherIcon(iconName) {
  const map = {
    'clear-day': 'fa-sun',
    'clear-night': 'fa-moon',
    'rain': 'fa-cloud-showers-heavy',
    'snow': 'fa-snowflake',
    'sleet': 'fa-cloud-rain',
    'wind': 'fa-wind',
    'fog': 'fa-smog',
    'cloudy': 'fa-cloud',
    'partly-cloudy-day': 'fa-cloud-sun',
    'partly-cloudy-night': 'fa-cloud-moon',
  };

  
  let classList = `fa-solid ${map[iconName] || 'fa-question'}`
  return classList;
}

export { 
  getData,
  getWeatherIcon 
}