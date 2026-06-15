const searchBtn =
document.getElementById("searchBtn");

const cityInput =
document.getElementById("cityInput");

const weatherResult =
document.getElementById("weatherResult");

searchBtn.addEventListener(
"click",
getWeather
);

async function getWeather(){

const city = cityInput.value.trim();

if(city===""){
weatherResult.innerHTML=
"<p>Please enter a city.</p>";
return;
}

const apiKey="a81decd59a1f8a990fadd97450f0b4b9";

const url=
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response =
await fetch(url);

if(!response.ok){
throw new Error(
"City not found"
);
}

const data =
await response.json();

weatherResult.innerHTML=
`
<h2>${data.name}</h2>

<p>
Temperature:
${data.main.temp} °C
</p>

<p>
Humidity:
${data.main.humidity} %
</p>

<p>
Wind Speed:
${data.wind.speed} m/s
</p>

<p>
Condition:
${data.weather[0].main}
</p>
`;

}
catch(error){

weatherResult.innerHTML=
`
<p>
${error.message}
</p>
`;

}

}