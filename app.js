let dictionaryData = [];

// 1. Load data when app starts
fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    dictionaryData = data;
  });

// 2. Search Function
function searchWords() {
  const input = document.getElementById("searchBox").value.toLowerCase();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = ""; // Clear previous results

  if (input.length < 1) return; // Don't search if empty

  const filtered = dictionaryData.filter((item) =>
    item.word.toLowerCase().includes(input)
  );

  /// 3. Display Results
  if (filtered.length === 0) {
    resultsDiv.innerHTML = '<div class="empty-state">No words found.</div>';
    return;
  }

  filtered.forEach((item) => {
    const div = document.createElement("div");
    div.className = "word-card";

    // This HTML structure matches our new CSS
    div.innerHTML = `
            <div class="card-header">
                <span class="word-title">${item.word}</span>
                <span class="word-type">${item.type}</span>
            </div>
            <div class="word-meaning">${item.meaning}</div>
            ${
              item.example
                ? `<div class="word-example">"${item.example}"</div>`
                : ""
            }
        `;
    resultsDiv.appendChild(div);
  });
}
