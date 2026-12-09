const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultsDiv = document.getElementById("results");

function card(item) {
  return `<div class="card">
    <img src="${item.imageUrl}" alt="${item.name}" />
    <div class="info"><h3>${item.name}</h3><p>${item.description}</p></div>
  </div>`;
}

function showMessage(text) {
  resultsDiv.innerHTML = `<p class="message">${text}</p>`;
}

function searchRecommendations() {
  const keyword = searchInput.value.trim().toLowerCase();
  if (!keyword) {
    showMessage("Please enter a keyword such as beach, temple or country.");
    return;
  }
  fetch("travel_recommendation_api.json")
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((data) => {
      let results = [];
      if (keyword.includes("beach")) {
        results = data.beaches;
      } else if (keyword.includes("temple")) {
        results = data.temples;
      } else if (keyword.includes("countr")) {
        data.countries.forEach((c) => (results = results.concat(c.cities)));
      } else {
        // also match a specific country name, e.g. "japan"
        const match = data.countries.find((c) => c.name.toLowerCase().includes(keyword));
        if (match) results = match.cities;
      }
      if (results.length === 0) {
        showMessage("No recommendations found. Try beach, temple or country.");
      } else {
        resultsDiv.innerHTML = results.map(card).join("");
      }
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
      showMessage("Sorry, something went wrong loading recommendations.");
    });
}

function clearResults() {
  searchInput.value = "";
  resultsDiv.innerHTML = "";
}

searchBtn.addEventListener("click", searchRecommendations);
clearBtn.addEventListener("click", clearResults);
searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") searchRecommendations(); });
