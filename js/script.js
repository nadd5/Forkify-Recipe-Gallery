const API_URL = 'https://forkify-api.herokuapp.com/api/v2/recipes';
async function searchRecipes() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    
    if (!searchTerm) {
        alert('Please enter a recipe to search for!');
        return;
    }
    showLoading();
    hideOtherElements();
    try {
        console.log(`Searching for: ${searchTerm}`);
        const response = await fetch(`${API_URL}?search=${searchTerm}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('API Response:', data);
        hideLoading();
        if (data.status === 'success' && data.data.recipes && data.data.recipes.length > 0) {
            displayRecipes(data.data.recipes);
        } else {
            showNoResults();
        }
    } catch (error) {
        console.error('Error fetching recipes:', error);
        hideLoading();
        showError();
    }
}
function displayRecipes(recipes) {
    const container = document.getElementById('recipesContainer');
    container.innerHTML = ''; 
    recipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        container.appendChild(recipeCard);
    });
}
function createRecipeCard(recipe) {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'col-lg-4 col-md-6 col-sm-12';
    cardDiv.innerHTML = `
        <div class="recipe-card">
            <img src="${recipe.image_url}" 
                 alt="${recipe.title}" 
                 class="recipe-image"
                 onerror="this.src='https://via.placeholder.com/400x200/ff6b35/ffffff?text=Recipe+Image'">
            
            <div class="card-body p-3">
                <span class="publisher-badge">
                    <i class="fas fa-user"></i> ${recipe.publisher}
                </span>
                
                <h5 class="recipe-title">${recipe.title}</h5>
            </div>
        </div>
    `;
    return cardDiv;
}
function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}
function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}
function showNoResults() {
    document.getElementById('noResults').style.display = 'block';
}
function showError() {
    document.getElementById('errorMessage').style.display = 'block';
}
function hideOtherElements() {
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'none';
    document.getElementById('recipesContainer').innerHTML = '';
}
document.getElementById('searchInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        searchRecipes();
    }
});
window.addEventListener('load', function() {
    loadDefaultRecipes();
});
async function loadDefaultRecipes() {
    showLoading();
    hideOtherElements();
    try {
        const response = await fetch(`${API_URL}?search=pasta`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        hideLoading();
        if (data.status === 'success' && data.data.recipes && data.data.recipes.length > 0) {
            displayRecipes(data.data.recipes);
        } else {
            showNoResults();
        }
    } catch (error) {
        console.error('Error loading default recipes:', error);
        hideLoading();
    }
}
window.loadDefaultRecipes = loadDefaultRecipes;
const toggleBtn = document.getElementById('darkModeToggle');
toggleBtn.addEventListener('click', function () {
    console.log('Dark mode button clicked');
    document.body.classList.toggle('dark-mode');
    
    try {
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
    } catch (e) {
        // Fallback if localStorage is not available
        console.log('LocalStorage not available');
    }
});
window.addEventListener('load', function() {
    try {
        const savedDarkMode = localStorage.getItem('darkMode');
        if (savedDarkMode === 'true') {
            document.body.classList.add('dark-mode');
        }
    } catch (e) {
        console.log('LocalStorage not available');
    }
});