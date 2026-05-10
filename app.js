// URL de la API
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Seleccionamos el contenedor del HTML
// Este ID viene del index.html
const usersContainer = document.getElementById("users-container");

/**
 * FUNCIÓN PARA OBTENER LOS USUARIOS
 * Usa async/await para manejar la API
 */
async function fetchUsers() {
    try {
        // 1️⃣ Petición a la API
        const response = await fetch(API_URL);

        // 2️⃣ Convertimos la respuesta a formato JSON
        const users = await response.json();

        // 3️⃣ Mostramos los usuarios en pantalla
        renderUsers(users);

    } catch (error) {
        // Manejo de errores
        usersContainer.innerHTML = `
            <p class="error">
                ❌ No se pudieron cargar los usuarios. Intenta más tarde.
            </p>
        `;
        console.error(error);
    }
}

/**
 * FUNCIÓN QUE CREA LAS TARJETAS
 * @param {Array} users - Lista de usuarios de la API
 */
function renderUsers(users) {

    users.forEach(user => {

        // Crear elemento HTML
        const card = document.createElement("div");

        // Asignar clase CSS
        card.classList.add("user-card");

        // Contenido interno de la tarjeta
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Ciudad:</strong> ${user.address.city}</p>
        `;

        // Agregar la tarjeta al contenedor principal
        usersContainer.appendChild(card);
    });
}

// Llamamos a la función cuando carga la página
fetchUsers();
