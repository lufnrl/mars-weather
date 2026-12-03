const weatherSection =
  document.querySelector("#weather") ||
  document.querySelector("#today-weather");

if (weatherSection) {
  const insightUrl =
    "https://api.nasa.gov/insight_weather/?api_key=kwBfKkPJcdkcTFRR7Tg6pqhqqDdcMhMJfWHzP6T&feedtype=json&ver=1.0";

  fetch(insightUrl)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (!data.sol_keys || data.sol_keys.length === 0) {
        throw new Error("No recent weather data");
      }

      const solKeys = [...data.sol_keys].reverse();
      const sol = solKeys[0];
      const weather = data[sol];

      document.querySelector("#sol").textContent = sol;

      if (weather.AT) {
        if (weather.AT.av != null) {
          const average = ((weather.AT.av - 32) * 5 / 9).toFixed(1);
          document.querySelector("#average-temperature").textContent = `${average}°C`;
        }

        if (weather.AT.mn != null && weather.AT.mx != null) {
          const minimum = ((weather.AT.mn - 32) * 5 / 9).toFixed(1);
          const maximum = ((weather.AT.mx - 32) * 5 / 9).toFixed(1);
          document.querySelector("#temperature-range").textContent = `↓ ${minimum}°C · ↑ ${maximum}°C`;
        }
      }

      if (weather.PRE?.av != null) {
        document.querySelector("#pressure").textContent = `${weather.PRE.av.toFixed(1)} Pa`;
      }

      if (weather.HWS?.av != null) {
        document.querySelector("#wind").textContent = `${weather.HWS.av.toFixed(1)} m/s`;
      }

      if (weather.First_UTC) {
        document.querySelector("#mars-date").textContent =
          new Date(weather.First_UTC).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long"
          });
      }

      const forecastGrid = document.querySelector("#forecast-grid");

      if (forecastGrid) {
        forecastGrid.replaceChildren();

        solKeys.slice(1, 5).forEach(nextSol => {
          const nextWeather = data[nextSol];
          let temperature = "N/A";

          if (nextWeather.AT?.av != null) {
            temperature = `${((nextWeather.AT.av - 32) * 5 / 9).toFixed(1)}°C`;
          }

          const date = nextWeather.First_UTC
            ? new Date(nextWeather.First_UTC).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long"
              })
            : "Date indisponible";

          const card = document.createElement("article");
          card.innerHTML = `
            <h3>Sol ${nextSol}</h3>
            <p>${date}</p>
            <p>${temperature}</p>
          `;
          forecastGrid.append(card);
        });
      }
    })
    .catch(error => {
      weatherSection.insertAdjacentHTML(
        "beforeend",
        `<p>Request failed: ${error.message}</p>`
      );
    });
}

const photosSection = document.querySelector("#photos");

if (photosSection) {
  const photosUrl =
    "https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos" +
    "?sol=1000&api_key=kwBfKkPJcdkcTFRR7Tg6pqhqqDdcMhMJfWHzP6T";

  fetch(photosUrl)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      const photoGrid = document.querySelector("#photo-grid");
      const photos = data.photos || [];

      if (photos.length === 0) {
        photoGrid.textContent = "No photos found for this Sol.";
        return;
      }

      photoGrid.replaceChildren();

      photos.slice(0, 12).forEach(photo => {
        const article = document.createElement("article");

        const image = document.createElement("img");
        image.src = photo.img_src;
        image.alt = `${photo.camera.full_name} — Curiosity`;

        const caption = document.createElement("p");
        caption.textContent =
          `${photo.camera.full_name} — Sol ${photo.sol} — ${photo.earth_date}`;

        article.append(image, caption);
        photoGrid.append(article);
      });
    })
    .catch(error => {
      document.querySelector("#photo-grid").textContent =
        `Photos request failed: ${error.message}`;
    });
}

