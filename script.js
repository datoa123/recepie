const input = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const message = document.getElementById('message');
const recepiesContainer = document.getElementById('recepiesContainer');
const container = document.getElementById('container');

const search = async () => {

    try {
        const query = input.value.trim();

        if (query === "") {
            message.innerHTML = "Please input recipe name";
            return;
        }

        message.innerHTML = "Loading...";
        recepiesContainer.innerHTML = "";

        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();

        const arr = data.meals;

        arr.forEach((meal) => {

            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${meal.strMealThumb}" alt="">
                <h2>${meal.strMeal}</h2>
                <p>${meal.strInstructions.slice(0,120)}...</p>
            `;

            recepiesContainer.appendChild(card);
        });

        message.innerHTML = "";
        container.classList.remove('hidden');

    } catch(err) {
        message.innerHTML = "Could not find results.";
    }
}

searchBtn.addEventListener("click", search);