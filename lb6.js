
const loadBtn = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");

// Function to load restaurant details
async function loadRestaurants() {

    try {

        restaurantList.innerHTML = "<p>Loading restaurants...</p>";

        // Fetch data from JSON file
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to fetch restaurant data");
        }

        const restaurants = await response.json();

        // Clear previous content
        restaurantList.innerHTML = "";

        // Display restaurant details
        restaurants.forEach(function(restaurant) {

            const card = document.createElement("div");
            card.className = "restaurant-card";

            card.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p>
                    <span class="label">Food Category:</span>
                    ${restaurant.category}
                </p>
                <p>
                    <span class="label">Location:</span>
                    ${restaurant.location}
                </p>
            `;

            restaurantList.appendChild(card);

        });

    } catch (error) {

        restaurantList.innerHTML =
            `<p class="error">Error: ${error.message}</p>`;

        console.error(error);

    }
}

// Button click event
loadBtn.addEventListener("click", loadRestaurants);
