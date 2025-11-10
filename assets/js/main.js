const acc = document.querySelectorAll(".accordion");
acc.forEach(btn => {
    btn.addEventListener("click", function() {
        this.classList.toggle("active");
        const panel = this.nextElementSibling;
        panel.style.display = (panel.style.display === "block") ? "none" : "block";
    });
});
// BUSCADOR DE PUESTOS
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const puestos = document.querySelectorAll(".puesto-card");

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    puestos.forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(query) ? "block" : "none";
    });
  });

  // BOTONES DE DETALLE
  const buttons = document.querySelectorAll(".toggle-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const details = btn.nextElementSibling;
      details.classList.toggle("show");
      btn.textContent = details.classList.contains("show") ? "Ocultar detalles" : "Ver detalles";
    });
  });
});
