fetch("https://api.nasa.gov/insight_weather/?api_key=DEMO_KEY&feedtype=json&ver=1.0")
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(data => {
    document.querySelector("pre").textContent = JSON.stringify(data, null, 2);
  })
  .catch(error => {
    document.querySelector("pre").textContent = `Request failed: ${error.message}`;
  });