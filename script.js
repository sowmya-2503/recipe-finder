const apiKey = " ab649d07bf5b4a1d997fc1bdb0560afe";

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const cuisineSelect = document.getElementById("cuisineSelect");
const recipesDiv = document.getElementById("recipes");

searchBtn.addEventListener("click", () => {
    const query = searchInput.value;
    const cuisine = cuisineSelect.value;
    getRecipes(query, cuisine);
});

async function getRecipes(query, cuisine) {
    recipesDiv.innerHTML = "<p>Loading recipes...</p>";
    try {
        let url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${apiKey}&query=${query}&number=12&addRecipeInformation=true`;
if (cuisine) url += `&cuisine=${cuisine}`;

        const response = await fetch(url);
        const data = await response.json();
        displayRecipes(data.results);
    } catch (error) {
        recipesDiv.innerHTML = "<p>Error fetching recipes. Try again.</p>";
        console.error(error);
    }
}

function displayRecipes(recipes) {
    recipesDiv.innerHTML = "";
    if (recipes.length === 0) {
        recipesDiv.innerHTML = "<p>No recipes found.</p>";
        return;
    }
    recipes.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "recipe-card";
        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.title}">
            <div class="content">
                <h3>${recipe.title}</h3>
                <p><strong>Ready in:</strong> ${recipe.readyInMinutes} mins</p>
                <p><strong>Servings:</strong> ${recipe.servings}</p>
                <button onclick='showDetails(${JSON.stringify(recipe)})'>View Recipe</button>
            </div>
        `;
        recipesDiv.appendChild(card);
    });
}

function showDetails(recipe) {
    const ingredients = recipe.extendedIngredients.map(ing => `<li>${ing.original}</li>`).join("");
    const instructions = recipe.instructions ? recipe.instructions : "No instructions available.";
    alert(`
${recipe.title}

Ingredients:
${ingredients.replace(/<li>/g, "- ").replace(/<\/li>/g, "\n")}

Instructions:
${instructions.replace(/<[^>]+>/g, '')}
    `);
}
