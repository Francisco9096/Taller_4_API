// URL de la API
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Elementos del DOM
const usersContainer = document.getElementById("users-container");
const searchInput = document.getElementById("search-input");

// Estado global
let allUsers = [];

/**
 * FUNCIÓN PARA OBTENER LOS USUARIOS
 * Usa async/await para manejar la API
 */
async function fetchUsers() {
  try {
    usersContainer.innerHTML = "<p>Cargando usuarios...</p>";

    const response = await fetch(API_URL);
    const users = await response.json();

    allUsers = users;       // guardamos los datos originales
    renderUsers(users);     // render inicial

  } catch (error) {
    usersContainer.innerHTML = "<p>Error al cargar los usuarios</p>";
    console.error(error);
  }
}

/**
 * FUNCIÓN DE RESALTADO
 */
function highlight(text, keyword) {
  if (!keyword) return text;
  const regex = new RegExp(`(${keyword})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

/**
 * FUNCIÓN QUE CREA LAS TARJETAS
 */
function renderUsers(users) {
  usersContainer.innerHTML = "";

  if (users.length === 0) {
    usersContainer.innerHTML = `
      <p class="no-results">🔎 No se encontraron usuarios</p>
    `;
    return;
  }

  const keyword = searchInput.value.toLowerCase();

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h3>${highlight(user.name, keyword)}</h3>
      <p><strong>Email:</strong> ${highlight(user.email, keyword)}</p>
      <p><strong>Ciudad:</strong> ${user.address.city}</p>
    `;

    usersContainer.appendChild(card);
  });
}

/**
 * EVENTO DEL BUSCADOR
 */
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();

  const filteredUsers = allUsers.filter(user =>
    user.name.toLowerCase().includes(searchText) ||
    user.email.toLowerCase().includes(searchText)
  );

  renderUsers(filteredUsers);
  document.getElementById("user-count").textContent =
  `Mostrando ${filteredUsers.length} ${filteredUsers.length === 1 ? 'usuario' : 'usuarios'}`; // Actualiza el contador
});

// Inicializar
fetchUsers();