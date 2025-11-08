
let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");
let count = 0;       // pages read this session
let totalPages = 0;  // total pages in current book
let pagesRead = 0;   // running total of all sessions

// ---------- Session Counter ----------
function increment() {
    count += 1;
    countEl.textContent = count;
}

function save () {
    // Add session pages to total
    pagesRead += count;

    // Log session in history
    let countStr = count + " - ";
    saveEl.textContent += countStr;

    // Reset session counter
    count = 0;
    countEl.textContent = count;

    // Update remaining + progress
    updateDisplay();
}

// ---------- Book Setup ----------
function setTotalPages () {
    const rawValue = document.getElementById("totalPages").value;
    const value = parseInt(rawValue, 10);

    if (isNaN(value) || value <= 0) {
        alert("Please enter a valid number of pages.");
        return;
    }

    totalPages = value;
    if (pagesRead > totalPages) pagesRead = totalPages;
    updateDisplay();
}

// ---------- Display Update ----------
function updateDisplay () {
    const remaining = Math.max(totalPages - pagesRead, 0);

    document.getElementById("pages-read-total").textContent = pagesRead;
    document.getElementById("pages-remaining").textContent = remaining;

    const pct = totalPages > 0 ? Math.min((pagesRead / totalPages) * 100, 100) : 0;
    document.getElementById("progress-bar").style.width = pct + "%";
    document.getElementById("progress-label").textContent = totalPages > 0 ? Math.round(pct) + "%" : "0%";
}