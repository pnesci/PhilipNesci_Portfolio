const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsDiv = document.getElementById('results');

      searchButton.addEventListener('click', searchRecipes);

      searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
          searchRecipes();
        }
      });

      function searchRecipes() {
        const query = searchInput.value.trim();
        if (!query) {
          alert('Please enter your favourite food.');
          return;
        }
        
        const apiKey = '80a29f96cdc1433a8146ba4c783dcaad';
        const apiUrl = `https://api.spoonacular.com/recipes/complexSearch?query=${encodeURIComponent(query)}&number=4&addRecipeNutrition=true&addRecipeInformation=true&apiKey=${apiKey}`;

        resultsDiv.innerHTML = 'Searching for recipes...';
        resultsDiv.style.fontFamily = 'Montserrat, sans-serif';
        resultsDiv.style.fontWeight = 'bold';
        resultsDiv.style.color = '#155F07';
        resultsDiv.style.fontSize = '30px';
        resultsDiv.style.textAlign = 'center';
        resultsDiv.style.display = 'flex';
        resultsDiv.style.justifyContent = 'center';

        fetch(apiUrl)
          .then(response => response.json())
          .then(data => {
            resultsDiv.innerHTML = '';
            if (!data.results || data.results.length === 0) {
              resultsDiv.innerHTML = 'Please try again tomorrow'
              resultsDiv.style.color = '#ff0000';
              return;
            }

              data.results.forEach(recipe => {
              const title = recipe.title;
              const image = recipe.image;
              const sourceUrl = recipe.sourceUrl;
              let calories = '', fat = '', sodium = '', sugar = '';
              if (recipe.nutrition && recipe.nutrition.nutrients) {
                const nutrients = recipe.nutrition.nutrients;
                const calInfo = nutrients.find(n => n.name === 'Calories');
                const fatInfo = nutrients.find(n => n.name === 'Fat');
                const sodiumInfo = nutrients.find(n => n.name === 'Sodium');
                const sugarInfo = nutrients.find(n => n.name === 'Sugar');
                if (calInfo) calories = Math.round(calInfo.amount) + ' ' + calInfo.unit;
                if (fatInfo) fat = Math.round(fatInfo.amount) + ' ' + fatInfo.unit;
                if (sodiumInfo) sodium = Math.round(sodiumInfo.amount) + ' ' + sodiumInfo.unit;
                if (sugarInfo) sugar = Math.round(sugarInfo.amount) + ' ' + sugarInfo.unit;
              }

              const recipeDiv = document.createElement('div');
              recipeDiv.className = 'recipe';
              recipeDiv.innerHTML = `
            <p id="recipe-name">${title}</p>
            <img id="recipe-image" src="${image}" alt="${title}">
            <p class="amount"><strong class="nutrient">Calories:</strong> ${calories}</p>
            <p class="amount"><strong class="nutrient">Fat:</strong> ${fat}</p>
            <p class="amount"><strong class="nutrient">Sodium:</strong> ${sodium}</p>
            <p class="amount"><strong class="nutrient">Sugar:</strong> ${sugar}</p>
            <a href="${sourceUrl}" target="_blank" id="source">Open Recipe</a>
          `;
              resultsDiv.appendChild(recipeDiv);
            });
          })

          .catch(error => {
            console.error('You have reached the daily quota.', error);
            resultsDiv.innerHTML = 'You have reached the daily quota. Please try again tomorrow :)';
          });
      }