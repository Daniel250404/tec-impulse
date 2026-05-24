// Utilidad para mostrar vistas
function showView(viewId) {
  const views = document.querySelectorAll(".app-view");
  views.forEach((v) => v.classList.add("hidden"));
  const view = document.getElementById(viewId);
  if (view) {
    view.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Scroll suave a secciones de la landing desde el header
document.querySelectorAll("nav li[data-scroll]").forEach((item) => {
  item.addEventListener("click", () => {
    const target = document.querySelector(item.getAttribute("data-scroll"));
    showView("view-landing");
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  });
});

// Volver al inicio desde otras vistas
document.getElementById("brandHome").addEventListener("click", () => {
  showView("view-landing");
});
document.getElementById("btnBackLandingFromEmp").addEventListener("click", () => {
  showView("view-landing");
});
document.getElementById("btnBackLandingFromFeed").addEventListener("click", () => {
  showView("view-landing");
});

// En Unirme: scroll arriba y enfocar rol
function scrollToTopAndFocus(elementId) {
  showView("view-landing");
  setTimeout(() => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("highlight-temp");
      setTimeout(() => el.classList.remove("highlight-temp"), 1000);
    }
  }, 200);
}
// Hacer la función global para que funcione el onclick del HTML
window.scrollToTopAndFocus = scrollToTopAndFocus;

// Manejo de tarjetas de rol
const roleEmprendedor = document.getElementById("roleEmprendedor");
const roleUsuario = document.getElementById("roleUsuario");
const opcionesEmprendedor = document.getElementById("opcionesEmprendedor");
const opcionesUsuario = document.getElementById("opcionesUsuario");

roleEmprendedor.addEventListener("click", () => {
  opcionesEmprendedor.classList.remove("hidden");
  opcionesUsuario.classList.add("hidden");
});

roleUsuario.addEventListener("click", () => {
  opcionesUsuario.classList.remove("hidden");
  opcionesEmprendedor.classList.add("hidden");
});

// Registro emprendedor
const btnShowRegistroEmprendedor = document.getElementById("btnShowRegistroEmprendedor");
const formRegistroEmprendedor = document.getElementById("formRegistroEmprendedor");
const btnLoginEmprendedor = document.getElementById("btnLoginEmprendedor");

btnShowRegistroEmprendedor.addEventListener("click", (e) => {
  e.stopPropagation();
  formRegistroEmprendedor.classList.toggle("hidden");
});

formRegistroEmprendedor.addEventListener("submit", (e) => {
  e.preventDefault();

  // Tomar datos básicos para mostrarlos en el dashboard
  const nombre = document.getElementById("nombreEmprendimiento").value || "Emprendimiento sin nombre";
  const tipo = document.getElementById("tipoEmprendimiento").value || "mixto";
  const ubicacion = document.getElementById("ubicacionEmprendimiento").value || "Ciudad, País";

  const dashNombre = document.getElementById("dashNombreEmpr");
  const dashTipoUbicacion = document.getElementById("dashTipoUbicacion");

  dashNombre.textContent = nombre;
  let tipoTexto = "Mixto";
  if (tipo === "producto") tipoTexto = "Productos";
  if (tipo === "servicio") tipoTexto = "Servicios";

  dashTipoUbicacion.textContent = '${tipoTexto} · ${ubicacion}';

  alert("¡Registro de emprendimiento exitoso! (prototipo, sin base de datos)");
  showView("view-dashboard-emprendedor");
});

// Login emprendedor directo al dashboard (demo)
btnLoginEmprendedor.addEventListener("click", (e) => {
  e.stopPropagation();
  showView("view-dashboard-emprendedor");
});

// Login de usuario
const formLoginUsuario = document.getElementById("formLoginUsuario");
const btnExplorarInvitado = document.getElementById("btnExplorarInvitado");

formLoginUsuario.addEventListener("submit", (e) => {
  e.preventDefault();
  showView("view-feed-usuarios");
});

btnExplorarInvitado.addEventListener("click", (e) => {
  e.preventDefault();
  showView("view-feed-usuarios");
});

// Tabs dashboard emprendedor
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-tab");
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tabPanels.forEach((panel) => {
      if (panel.getAttribute("data-panel") === target) {
        panel.classList.remove("hidden");
      } else {
        panel.classList.add("hidden");
      }
    });
  });
});

// Copiar link de perfil
const btnCopyLink = document.getElementById("btnCopyLink");
const shareLink = document.getElementById("shareLink");
const copyStatus = document.getElementById("copyStatus");

btnCopyLink.addEventListener("click", async () => {
  const text = shareLink.textContent.trim();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Enlace copiado al portapapeles.";
    } else {
      // Fallback
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      copyStatus.textContent = "Enlace copiado (método alternativo).";
    }
  } catch (err) {
    copyStatus.textContent = "No se pudo copiar el enlace en este navegador.";
  }
});