const searchInput = document.querySelector("#search-input");
const orderRows = [...document.querySelectorAll("#orders-table tr")];
const emptyState = document.querySelector("#empty-state");
const visibleCount = document.querySelector("#visible-count");
const toast = document.querySelector("#toast");
const sidebar = document.querySelector("#sidebar");
const sidebarBackdrop = document.querySelector("#sidebar-backdrop");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  for (const row of orderRows) {
    const matches = row.dataset.search.includes(query);
    row.hidden = !matches;
    if (matches) visible += 1;
  }
  visibleCount.textContent = String(visible);
  emptyState.hidden = visible !== 0;
});

document.querySelector("#range-select").addEventListener("change", (event) => {
  const days = Number(event.target.value);
  const chart = document.querySelector("#revenue-chart");
  const labels = document.querySelector("#chart-labels");
  const area = chart.querySelector(".chart-area");
  const line = chart.querySelector(".chart-line");
  if (days === 7) {
    area.setAttribute("d", "M0 178 C55 165 82 183 130 150 S209 164 260 121 332 148 385 97 452 119 506 82 581 101 635 50 687 63 720 22 V230 H0Z");
    line.setAttribute("d", "M0 178 C55 165 82 183 130 150 S209 164 260 121 332 148 385 97 452 119 506 82 581 101 635 50 687 63 720 22");
    labels.innerHTML = "<span>Oct 15</span><span>Oct 16</span><span>Oct 17</span><span>Oct 18</span><span>Oct 19</span><span>Oct 20</span><span>Oct 21</span>";
    document.querySelector("#chart-total").textContent = "$12,486";
    document.querySelector(".chart-compare").textContent = "compared to $10,948 last week";
  } else if (days === 90) {
    area.setAttribute("d", "M0 184 C30 177 47 187 72 164 S112 176 142 149 175 161 207 137 246 151 278 119 319 140 350 108 385 126 420 95 456 118 492 76 525 96 561 59 595 79 628 47 660 62 690 29 720 18 V230 H0Z");
    line.setAttribute("d", "M0 184 C30 177 47 187 72 164 S112 176 142 149 175 161 207 137 246 151 278 119 319 140 350 108 385 126 420 95 456 118 492 76 525 96 561 59 595 79 628 47 660 62 690 29 720 18");
    labels.innerHTML = "<span>Jul 24</span><span>Aug 8</span><span>Aug 23</span><span>Sep 7</span><span>Sep 22</span><span>Oct 7</span><span>Oct 21</span>";
    document.querySelector("#chart-total").textContent = "$132,840";
    document.querySelector(".chart-compare").textContent = "compared to $118,420 previous period";
  } else {
    area.setAttribute("d", "M0 179 C26 172 36 190 59 165 S94 159 113 169 145 146 168 153 197 130 225 145 251 121 279 130 310 109 335 126 365 98 392 111 424 91 449 103 481 74 504 91 537 70 560 82 591 51 615 67 644 45 669 54 695 24 720 22 V230 H0Z");
    line.setAttribute("d", "M0 179 C26 172 36 190 59 165 S94 159 113 169 145 146 168 153 197 130 225 145 251 121 279 130 310 109 335 126 365 98 392 111 424 91 449 103 481 74 504 91 537 70 560 82 591 51 615 67 644 45 669 54 695 24 720 22");
    labels.innerHTML = "<span>Sep 22</span><span>Sep 27</span><span>Oct 2</span><span>Oct 7</span><span>Oct 12</span><span>Oct 17</span><span>Oct 21</span>";
    document.querySelector("#chart-total").textContent = "$48,294";
    document.querySelector(".chart-compare").textContent = "compared to $42,806 last month";
  }
});

document.querySelector("#export-button").addEventListener("click", () => {
  const rows = [
    ["Order", "Customer", "Date", "Amount", "Status"],
    ...orderRows.map((row) => [...row.cells].slice(0, 5).map((cell) => cell.innerText.replace(/\s+/g, " ").trim())),
  ];
  const csv = rows.map((row) => row.map((value) => `"${value.replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "northstar-orders.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Your report has been exported.");
});

document.querySelectorAll(".nav-item[href^='#']").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item.active").forEach((active) => {
      active.classList.remove("active");
      active.removeAttribute("aria-current");
    });
    item.classList.add("active");
    item.setAttribute("aria-current", "page");
    if (window.innerWidth <= 820) closeSidebar();
  });
});

document.querySelector(".notification-button").addEventListener("click", () => showToast("You’re all caught up."));
document.querySelector(".profile-button").addEventListener("click", () => showToast("Account settings are coming soon."));
document.querySelectorAll(".metric-menu, .panel-more, .row-menu, .pagination button:not(:disabled)").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("page-number")) {
      document.querySelectorAll(".page-number").forEach((page) => {
        page.classList.remove("current-page");
        page.removeAttribute("aria-current");
      });
      button.classList.add("current-page");
      button.setAttribute("aria-current", "page");
      return;
    }
    showToast("More options will be available soon.");
  });
});

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
}

document.querySelector("#menu-toggle").addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");
  sidebarBackdrop.classList.toggle("visible", isOpen);
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", String(isOpen));
});
sidebarBackdrop.addEventListener("click", closeSidebar);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    searchInput.blur();
    closeSidebar();
  }
});
