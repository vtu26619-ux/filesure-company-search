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

// CSVలో పేర్లలో comma ఉన్నా సరిగ్గా చదవడానికి ఇది ఉపయోగపడుతుంది.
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