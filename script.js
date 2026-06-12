const apiKey = '123629f05229e61dcda15c9650002770';

const searchbutton = document.getElementById('search-button');
const cityInput = document.getElementById('city-input');

searchbutton.addEventListener('click',function(){
    const city = cityInput.value;

    if (city===''){
        alert('Please Enter Your City Name');
        return;
    }
    getWeather(city);
});

function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data){
        document.getElementById('city-name').textContent = data.name;
         document.getElementById('temperature').textContent = data.main.temp+'°C';
          document.getElementById('condition').textContent = data.weather[0].description;
           document.getElementById('humidity').textContent = 'Humidity:'+ data.main.humidity +'%';
            document.getElementById('wind').textContent = 'Wind:' + data.wind.speed + 'km/h';

    })
    .catch(function(){
        alert('City Not Found!! Please Try Again...');
    });
}