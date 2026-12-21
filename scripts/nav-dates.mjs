// NAVIGATION - hamburger and dropdown list

// FOOTER INFO - current year & last modified
document.getElementById("currentYear").innerHTML =
  `&copy;${new Date().getFullYear()} `;
const modified = new Date(document.lastModified);
document.getElementById("lastModified").textContent =
  `Last Modified: ${modified.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`;
