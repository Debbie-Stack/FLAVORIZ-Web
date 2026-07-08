const recipes = document.getElementById("recipes");
async function getAPI() {
  try {
    const response = await fetch("https://dummyjson.com/recipes");
    const data = await response.json();
    console.log(data.recipes);
    const result = data.recipes;

    recipes.innerHTML += result.map(recipe => `
                <div class = "bg-purple-400 font-serif overflow-hidden">
                <div class = "w-full h-60 flex justify-center items-center overflow-hidden">
                <img src = "${recipe.image}" 
                alt = "image"/></div>

                <div class="p-4">
                <h1 class = "font-bold text-xl mb-2">${recipe.name}</h1>
                <p>${recipe.ingredients}</p>
                <h3>${recipe.mealType}</h3>
                <p><i style='font-size:14px;color:gold' class='fas'>&#xf521;</i> ${recipe.rating}</p>
                </div>
                
                </div>
        `).join("")
    
  } catch (error) {
    console.log("ooops,something went wrong");
  }
}

getAPI();
