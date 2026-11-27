fetch("https://api.nasa.gov/insight_weather/?api_key=kwBfKkPJcdkcTFRR7Tg6p6qhqqDdcMhMJfWHzP6T&feedtype=json&ver=1.0")
  .then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then(data => {
    const lines = data.sol_keys.map(sol => {
      const solData = data[sol];
      const at = solData.AT;
      if (!at) return `Sol ${sol}: no temperature data`;
      return `Sol ${sol}, 
      ${solData.Season ? solData.Season : 'N/A'},
      pressure ${solData.PRE ? solData.PRE.av.toFixed(1) : 'N/A'}, 
      avg ${solData.AT.av ? ((solData.AT.av.toFixed(1)-32)*5/9).toFixed(1) : 'N/A'}°C, 
      min ${solData.AT.mn ? ((solData.AT.mn.toFixed(1)-32)*5/9).toFixed(1) : 'N/A'}°C, 
      max ${solData.AT.mx ? ((solData.AT.mx.toFixed(1)-32)*5/9).toFixed(1) : 'N/A'}°C, 
      wind ${solData.HWS ? solData.HWS.av.toFixed(1): 'N/A'}, 
      wind direction ${solData.WD ? solData.WD.most_common.compass_point : 'N/A'}`;
    });
    document.querySelector("pre").textContent = lines.join("\n");
  })
  .catch(error => {
    document.querySelector("pre").textContent = `Request failed: ${error.message}`;
  });

  