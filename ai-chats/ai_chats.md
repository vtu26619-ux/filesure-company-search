
give me the html code 

8:19 AM
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Company Search | FileSure</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header">
    <a class="brand" href="#" aria-label="FileSure home">FileSure</a>
    <span class="header-note">Indian company and LLP records</span>
  </header>

  <main class="page">
    <section class="intro">
      <p class="eyebrow">COMPANY SEARCH</p>
      <h1>Find a company</h1>
      <p class="intro-text">
        Search by company name, former name, or company number.
      </p>
    </section>

    <section class="search-panel" aria-label="Search and filter companies">
      <label for="searchInput">Company name or number</label>
      <input
        id="searchInput"
        type="search"
        placeholder="Try a name, old name, or company number"
        autocomplete="off"
      >

      <div class="filters">
        <div class="filter-field">
          <label for="stateFilter">State</label>
          <select id="stateFilter">
            <option value="">All states</option>
          </select>
        </div>

        <div class="filter-field">
          <label for="statusFilter">Status</label>
          <select id="statusFilter">
            <option value="">All statuses</option>
          </select>
        </div>
      </div>

      <button id="clearButton" type="button">Clear search</button>
    </section>

    <section class="results-section" aria-live="polite">
      <div class="results-heading">
        <h2>Search results</h2>
        <p id="resultCount"></p>
      </div>

      <div id="message" class="message">
        Enter a company name, former name, or company number to begin.
      </div>

      <div id="results" class="results-list"></div>
    </section>
  </main>

  <footer class="site-footer">
    <p>Company information from the provided project dataset.</p>
  </footer>
</body>
</html>
8:19 AM
design the page using css and js code

8:25 AM
Added responsive styling and browser-side search behavior:

styles.css
* {
  box-sizing: border-box;
}

:root {
  font-family: Arial, Helvetica, sans-serif;
  color: #18324b;
  background: #f5f8fb;
}

body {
  margin: 0;
  min-width: 320px;
}

.site-header {
  height: 68px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border-bottom: 1px solid #e2e8ef;
}

.brand {
  color: #123d66;
  font-size: 23px;
  font-weight: 700;
  text-decoration: none;
}

.header-note {
  color: #647588;
  font-size: 14px;
}

.page {
  width: min(900px, 88%);
  margin: 54px auto 70px;
}

.intro {
  margin-bottom: 28px;
}

.eyebrow {
  margin: 0 0 10px;
  color: #2777b7;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

h1 {
  margin: 0;
  color: #123d66;
  font-size: clamp(32px, 5vw, 46px);
}

.intro-text {
  margin: 12px 0 0;
  color: #5b6d7e;
  font-size: 17px;
  line-height: 1.5;
}

.search-panel {
  padding: 26px;
  background: #ffffff;
  border: 1px solid #dce5ed;
  border-radius: 12px;
  box-shadow: 0 5px 18px rgba(25, 55, 80, 0.06);
}

label {
  display: block;
  margin-bottom: 8px;
  color: #263f57;
  font-size: 14px;
  font-weight: 700;
}

input,
select {
  width: 100%;
  min-height: 48px;
  padding: 11px 13px;
  color: #18324b;
  background: #ffffff;
  border: 1px solid #bdcbd8;
  border-radius: 7px;
  font: inherit;
}

input::placeholder {
  color: #8493a1;
}

input:focus,
select:focus {
  outline: 3px solid rgba(39, 119, 183, 0.18);
  border-color: #2777b7;
}

.filters {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-top: 20px;
}

#clearButton {
  margin-top: 20px;
  padding: 11px 17px;
  color: #1f5e8e;
  background: #eef6fc;
  border: 1px solid #b8d4e9;
  border-radius: 7px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

#clearButton:hover {
  background: #e1f0fa;
}

.results-section {
  margin-top: 38px;
}

.results-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

h2 {
  margin: 0;
  color: #183d5e;
  font-size: 22px;
}

#resultCount {
  margin: 0;
  color: #647588;
  font-size: 14px;
}

.message {
  margin-top: 16px;
  padding: 18px;
  color: #52677a;
  background: #ffffff;
  border: 1px solid #dce5ed;
  border-radius: 9px;
  line-height: 1.5;
}

.results-list {
  display: grid;
  gap: 13px;
  margin-top: 16px;
}

.company-card {
  padding: 19px;
  background: #ffffff;
  border: 1px solid #dce5ed;
  border-left: 4px solid #3987bd;
  border-radius: 9px;
}

.company-card h3 {
  margin: 0 0 12px;
  color: #123d66;
  font-size: 18px;
}

.company-card p {
  margin: 6px 0;
  color: #536779;
  font-size: 14px;
  line-height: 1.45;
}

.company-card strong {
  color: #2c4358;
}

.site-footer {
  padding: 20px 7%;
  color: #738292;
  background: #ffffff;
  border-top: 1px solid #e2e8ef;
  font-size: 13px;
  text-align: center;
}

.site-footer p {
  margin: 0;
}

@media (max-width: 600px) {
  .site-header {
    height: auto;
    min-height: 62px;
    padding: 14px 6%;
    align-items: flex-start;
    flex-direction: column;
    gap: 5px;
  }

  .header-note {
    font-size: 12px;
  }

  .page {
    width: 90%;
    margin: 34px auto 48px;
  }

  .search-panel {
    padding: 19px;
  }

  .filters {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .results-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}
script.js
const searchInput = document.querySelector("#searchInput");
const stateFilter = document.querySelector("#stateFilter");
const statusFilter = document.querySelector("#statusFilter");
const clearButton = document.querySelector("#clearButton");
const resultCount = document.querySelector("#resultCount");
const message = document.querySelector("#message");
const results = document.querySelector("#results");

let companies = [];

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

// 
function parseCSV(text) {
  const rows = [];
  let row = [];
  let value = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const character = text[i];

    if (character === '"') {
      if (insideQuotes && text[i + 1] === '"') {
        value += '"';
        i += 1;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (character === "," && !insideQuotes) {
      row.push(value);
      value = "";
    } else if ((character === "\n" || character === "\r") && !insideQuotes) {
      if (character === "\r" && text[i + 1] === "\n") {
        i += 1;
      }

      row.push(value);
      if (row.some((cell) => cell.trim() !== "")) {
        rows.push(row);
      }

      row = [];
      value = "";
    } else {
      value += character;
    }
  }

  row.push(value);
  if (row.some((cell) => cell.trim() !== "")) {
    rows.push(row);
  }

  if (rows.length < 2) {
    return [];
  }

  const headers = rows[0].map((header) => header.trim());

  return rows.slice(1).map((cells) => {
    const company = {};

    headers.forEach((header, index) => {
      company[header] = (cells[index] ?? "").trim();
    });

    return company;
  });
}

function editDistance(first, second) {
  const previous = Array.from(
    { length: second.length + 1 },
    (_, index) => index
  );

  for (let i = 1; i <= first.length; i += 1) {
    const current = [i];

    for (let j = 1; j <= second.length; j += 1) {
      const cost = first[i - 1] === second[j - 1] ? 0 : 1;

      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }

    previous.splice(0, previous.length, ...current);
  }

  return previous[second.length];
}

function wordMatches(queryWord, companyWord) {
  if (companyWord.includes(queryWord)) {
    return true;
  }

  if (queryWord.length < 4 || companyWord.length < 4) {
    return false;
  }

  const allowedMistakes = Math.max(1, Math.floor(queryWord.length / 4));
  return editDistance(queryWord, companyWord) <= allowedMistakes;
}

function nameMatches(query, value) {
  const companyName = normalize(value);

  if (!companyName) {
    return false;
  }

  if (companyName.includes(query)) {
    return true;
  }

  const queryWords = query.split(" ");
  const companyWords = companyName.split(" ");

  return queryWords.every((queryWord) =>
    companyWords.some((companyWord) => wordMatches(queryWord, companyWord))
  );
}

function matchesSearch(company, query) {
  if (!query) {
    return true;
  }

  const number = normalize(company.company_number);
  const currentNameMatches = nameMatches(query, company.name);
  const oldNameMatches = nameMatches(query, company.old_name);

  return (
    number.includes(query.replace(/\s/g, "")) ||
    currentNameMatches ||
    oldNameMatches
  );
}

function setMessage(text) {
  message.textContent = text;
  message.style.display = "block";
}

function formatCapital(value) {
  const number = Number(String(value ?? "").replace(/[^\d.-]/g, ""));

  if (!Number.isFinite(number) || value === "") {
    return value || "Not listed";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(number);
}

function addDetail(card, label, value) {
  if (!value) {
    return;
  }

  const line = document.createElement("p");
  const heading = document.createElement("strong");

  heading.textContent = `${label}: `;
  line.append(heading, document.createTextNode(value));
  card.append(line);
}

function displayCompanies() {
  const queryText = searchInput.value.trim();

  results.replaceChildren();
  resultCount.textContent = "";

  if (queryText.length > 120) {
    setMessage("Search is too long. Please try a shorter name or company number.");
    return;
  }

  const query = normalize(queryText);
  const selectedState = stateFilter.value;
  const selectedStatus = statusFilter.value;

  if (!query && !selectedState && !selectedStatus) {
    setMessage("Enter a company name, former name, or company number to begin.");
    return;
  }

  const matchingCompanies = companies.filter((company) => {
    const matchesState = !selectedState || company.state === selectedState;
    const matchesStatus = !selectedStatus || company.status === selectedStatus;

    return matchesState && matchesStatus && matchesSearch(company, query);
  });

  if (matchingCompanies.length === 0) {
    setMessage(
      "No companies found. Check the spelling, try a former name or company number, or change the filters."
    );
    return;
  }

  message.style.display = "none";
  resultCount.textContent =
    `${matchingCompanies.length} ` +
    (matchingCompanies.length === 1 ? "company found" : "companies found");

  matchingCompanies.slice(0, 50).forEach((company) => {
    const card = document.createElement("article");
    card.className = "company-card";

    const title = document.createElement("h3");
    title.textContent = company.name || "Name not listed";
    card.append(title);

    addDetail(card, "Company number", company.company_number);
    addDetail(card, "Former name", company.old_name);
    addDetail(card, "State", company.state);
    addDetail(card, "Status", company.status);
    addDetail(card, "Incorporated", company.incorporated);
    addDetail(card, "Paid-up capital", formatCapital(company.paid_up_capital_inr));

    results.append(card);
  });

  if (matchingCompanies.length > 50) {
    const note = document.createElement("p");
    note.textContent = "Showing the first 50 results. Add more search details to narrow them down.";
    results.append(note);
  }
}

function fillFilter(select, values, defaultLabel) {
  const uniqueValues = [...new Set(values.filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));

  uniqueValues.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });

  select.options[0].textContent = defaultLabel;
}

async function loadCompanies() {
  try {
    const response = await fetch("companies.csv");

    if (!response.ok) {
      throw new Error("Could not load companies.csv");
    }

    const csvText = await response.text();
    companies = parseCSV(csvText);

    if (companies.length === 0) {
      throw new Error("The CSV file has no company rows");
    }

    fillFilter(stateFilter, companies.map((company) => company.state), "All states");
    fillFilter(statusFilter, companies.map((company) => company.status), "All statuses");

    setMessage("Enter a company name, former name, or company number to begin.");
  } catch (error) {
    console.error(error);
    setMessage(
      "Could not load the company list. Check that companies.csv is in the project folder and open the page using Live Server."
    );
  }
}

searchInput.addEventListener("input", displayCompanies);
stateFilter.addEventListener("change", displayCompanies);
statusFilter.addEventListener("change", displayCompanies);

clearButton.addEventListener("click", () => {
  searchInput.value = "";
  stateFilter.value = "";
  statusFilter.value = "";
  displayCompanies();
});

loadCompanies();

The page supports name, former-name, and company-number searches; typo-tolerant matching; state and status filters; and clear empty and no-match messages.

Put companies.csv in the same folder as these files. The CSV isn’t in the project yet, so the page will show a data-unavailable message until you add it. Run the page through a local web server so the browser can load the CSV.

8:27 AM







