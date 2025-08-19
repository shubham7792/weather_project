// const apiKey = "2c51179033f2645de1ee945b4cf5a897"; // OpenWeather API key
// const searchBtn = document.getElementById("search_btn");
// const searchInput = document.getElementById("search_input");

// // Search button click
// searchBtn.addEventListener("click", function (e) {
//     e.preventDefault();

//     let city = searchInput.value.trim();
//     if (city === "") {
//         alert("Please enter a city name");
//         return;
//     }

//     // OpenWeather API URL
//     let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

//     fetch(url)
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error("City not found");
//             }
//             return response.json();
//         })
//         .then(data => {
//             // Date formatting
//             let today = new Date();
//             let options = { day: '2-digit', month: 'long', year: 'numeric' };
//             let formattedDate = today.toLocaleDateString('en-IN', options);

//             // Show data on page
//             document.querySelector(".city_details h2").textContent = `${data.name}, ${data.sys.country}`;
//             document.querySelector(".city_details p").textContent = formattedDate;
//             document.querySelector(".city_details h1").textContent = `Temp: ${data.main.temp}°C`;
//             document.querySelector(".city_details h4").textContent = `Feels Like: ${data.main.feels_like}°C`;
//             document.querySelectorAll(".city_details h2")[1].textContent = `Humidity: ${data.main.humidity}%`;

//             // Save to database
//             saveWeather({
//                 city_name: data.name,
//                 country: data.sys.country,
//                 temp: data.main.temp,
//                 humidity: data.main.humidity
//             });
//         })
//         .catch(error => {
//             alert(error.message);
//         });
// });

// // Save weather data to Django backend
// function saveWeather(weatherData) {
//     fetch("/save_weather/", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "X-CSRFToken": getCookie("csrftoken")
//         },
//         body: JSON.stringify(weatherData)
//     })
//         .then(response => response.json())
//         .then(result => {
//             console.log("Saved:", result);
//             alert("Weather saved in database!");
//         });
// }

// // CSRF token (Django security)
// function getCookie(name) {
//     let cookieValue = null;
//     if (document.cookie && document.cookie !== '') {
//         const cookies = document.cookie.split(';');
//         for (let i = 0; i < cookies.length; i++) {
//             const cookie = cookies[i].trim();
//             if (cookie.substring(0, name.length + 1) === (name + '=')) {
//                 cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
//                 break;
//             }
//         }
//     }
//     return cookieValue;
// }




// ----------------------
// CSRF Token Helper (Django के लिए जरूरी)
// ----------------------
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}
const csrftoken = getCookie("csrftoken");

// ----------------------
// API Key & DOM Elements
// ----------------------
const apiKey = "2c51179033f2645de1ee945b4cf5a897"; // अपनी API key डालो
const searchBtn = document.getElementById("search_btn");
const searchInput = document.getElementById("search_input");

// ----------------------
// Search Button Click
// ----------------------
searchBtn.addEventListener("click", function (e) {
    e.preventDefault(); // Form submit रोकना

    let city = searchInput.value.trim();
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    // Weather API URL
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            // Date formatting
            let today = new Date();
            let options = { day: '2-digit', month: 'long', year: 'numeric' };
            let formattedDate = today.toLocaleDateString('en-IN', options);

            // HTML Update
            document.querySelector(".location").textContent = `${data.name}, ${data.sys.country}`;
            document.querySelector(".date").textContent = formattedDate;
            document.querySelector(".temperature").innerHTML = `${data.main.temp}<sup>°C</sup>`;
            document.querySelector(".weather-desc").textContent = data.weather[0].description;
            document.querySelector(".temp-range").textContent =
                `${data.main.temp_min}°C / ${data.main.temp_max}°C`;

            // Save to Django Database
            saveWeather(data);
        })
        .catch(error => {
            alert(error.message);
        });
});

// ----------------------
// Save Weather to Django
// ----------------------
function saveWeather(data) {
    const weatherData = {
        city_name: data.name,
        country: data.sys.country,
        temp: data.main.temp,
        humidity: data.main.humidity
    };

    fetch("/save_weather/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrftoken // Django security token
        },
        body: JSON.stringify(weatherData)
    })
        .then(response => response.json())
        .then(result => {
            console.log("Weather saved in DB:", result);
        })
        .catch(err => {
            console.error("Error saving weather:", err);
        });
}
