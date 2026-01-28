document.addEventListener("DOMContentLoaded", () => {

  const tableBody = document.getElementById("tableBody");
  const totalEl = document.getElementById("total");
  const alertsEl = document.getElementById("alerts");

  const statusCard = document.getElementById("status");
  const riskCard = document.getElementById("risk");

  const statusValue = document.getElementById("statusValue");
  const riskValue = document.getElementById("riskValue");

  const sortBtn = document.getElementById("sortRiskBtn");
  const searchInput = document.getElementById("searchInput");
  const noData = document.getElementById("noData");

  let currentData = [...dashboardData];

  function renderTable(data) {
    tableBody.innerHTML = "";

    if (data.length === 0) {
      noData.style.display = "block";
      return;
    } else {
      noData.style.display = "none";
    }

    data.forEach(item => {
      const row = document.createElement("tr");

      row.className =
        item.risk === "High" ? "high" :
        item.risk === "Medium" ? "medium" : "low";

      row.innerHTML = `
        <td>${item.id}</td>
        <td>${item.status}</td>
        <td>${item.risk}</td>
      `;

      tableBody.appendChild(row);
    });
  }

  function updateCards(data) {
    totalEl.innerText = data.length;

    const highCount = data.filter(d => d.risk === "High").length;
    alertsEl.innerText = highCount;

    if (highCount > 0) {
      statusValue.innerText = "Attention Needed";
      riskValue.innerText = "High";
      statusCard.style.borderLeft = "5px solid red";
      riskCard.style.borderLeft = "5px solid red";
    } else {
      statusValue.innerText = "Normal";
      riskValue.innerText = "Low";
      statusCard.style.borderLeft = "5px solid green";
      riskCard.style.borderLeft = "5px solid green";
    }
  }

  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    currentData = dashboardData.filter(item =>
      item.id.toString().includes(value) ||
      item.status.toLowerCase().includes(value) ||
      item.risk.toLowerCase().includes(value)
    );

    renderTable(currentData);
    updateCards(currentData);
    updateChart(currentData);
  });

  sortBtn.addEventListener("click", () => {
    const priority = { High: 1, Medium: 2, Low: 3 };
    currentData.sort((a, b) => priority[a.risk] - priority[b.risk]);
    renderTable(currentData);
  });

  renderTable(currentData);
  updateCards(currentData);
  updateChart(currentData);

});

const ctx = document.getElementById("riskChart").getContext("2d");

function updateChart(data) {
  const high = data.filter(d => d.risk === "High").length;
  const medium = data.filter(d => d.risk === "Medium").length;
  const low = data.filter(d => d.risk === "Low").length;

  if (window.riskChartInstance) {
    window.riskChartInstance.destroy();
  }

  window.riskChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["High", "Medium", "Low"],
      datasets: [{
        label: "Risk Count",
        data: [high, medium, low],
        backgroundColor: ["#ff6b6b", "#ffd93d", "#6bff95"]
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });
}