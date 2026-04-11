function formatDate() {
  const today = new Date();

  // format: DD - MM - YYYY
  const day = String(today.getDate()).padStart(2, '0');
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const year = today.getFullYear();

  return `${day} - ${month} - ${year}`;
}

function setTodayLog() {
  const el = document.getElementById("logDate");
  el.textContent = `Today’s Log | ${formatDate()}`;
}

setTodayLog();


// tambahan fitur sebelumnya
function addFood() {
  const input = prompt("Tambah makanan:");
  if (!input) return;

  const span = document.createElement("span");
  span.textContent = input;

  document.querySelector(".food-tags").appendChild(span);
}