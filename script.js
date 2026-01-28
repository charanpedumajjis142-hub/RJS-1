// Sample recipes data with images
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        image: "https://images.unsplash.com/photo-1563378629-93568bb94557?w=300&h=200&fit=crop",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta",
        cuisine: "Italian"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce served with rice.",
        category: "curry",
        cuisine: "Indian"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        image: "https://images.unsplash.com/photo-1541177462-8ca0573c8ba9?w=300&h=200&fit=crop",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking",
        cuisine: "French"
    },
    {
        id: 4,
        title: "Greek Salad",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad",
        cuisine: "Greek"
    },
    {
        id: 5,
        title: "Beef Wellington",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=300&h=200&fit=crop",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat",
        cuisine: "English"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        image: "https://images.unsplash.com/photo-1559847844-5315695dadae?w=300&h=200&fit=crop",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian",
        cuisine: "Chinese"
    },
    {
        id: 7,
        title: "Pad Thai",
        image: "https://images.unsplash.com/photo-1559069741-418b0c9f6cac?w=300&h=200&fit=crop",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles",
        cuisine: "Thai"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=200&fit=crop",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza",
        cuisine: "Italian"
    },
    {
        id: 9,
        title: "Guacamole & Chips",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
        time: 10,
        difficulty: "easy",
        description: "Fresh homemade guacamole served with crispy tortilla chips.",
        category: "appetizer",
        cuisine: "Mexican"
    },
    {
        id: 10,
        title: "Chocolate Chip Cookies",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop",
        time: 35,
        difficulty: "easy",
        description: "Soft, chewy cookies loaded with chocolate chips and vanilla flavor.",
        category: "baking",
        cuisine: "American"
    },
    {
        id: 11,
        title: "Caesar Salad",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop",
        time: 20,
        difficulty: "easy",
        description: "Crisp romaine lettuce, croutons, parmesan cheese, and Caesar dressing.",
        category: "salad",
        cuisine: "American"
    },
    {
        id: 12,
        title: "Sushi Rolls",
        image: "https://images.unsplash.com/photo-1578021046026-483fa99ffad7?w=300&h=200&fit=crop",
        time: 45,
        difficulty: "medium",
        description: "Fresh sushi rolls with rice, seaweed, and choice fillings.",
        category: "seafood",
        cuisine: "Japanese"
    }
];

// DOM Selection - Get containers where recipes will be displayed
const recipeContainer = document.getElementById('recipe-container');

// Modal for recipe details
const modal = document.createElement('div');
modal.id = 'recipe-modal';
modal.innerHTML = `
    <div class="modal-content">
        <span class="close-btn">&times;</span>
        <div id="modal-body"></div>
    </div>
`;
document.body.appendChild(modal);

// Function to create HTML for a single recipe card
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}" onclick="openRecipeModal(${recipe.id})">
            <div class="recipe-image" style="background-image: url('${recipe.image}')"></div>
            <div class="recipe-content">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>${recipe.cuisine} • ⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <p>${recipe.description}</p>
            </div>
        </div>
    `;
};

// Function to render recipes to the DOM
const renderRecipes = (recipesToRender) => {
    const recipeCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');
    
    recipeContainer.innerHTML = recipeCardsHTML;
};

// Filter functions
const filterByDifficulty = (difficulty) => {
    if (difficulty === 'all') return recipes;
    if (difficulty === 'quick') return recipes.filter(recipe => recipe.time <= 30);
    return recipes.filter(recipe => recipe.difficulty === difficulty);
};

const searchRecipes = (query) => {
    if (!query) return recipes;
    const lowerQuery = query.toLowerCase();
    return recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(lowerQuery) ||
        recipe.description.toLowerCase().includes(lowerQuery) ||
        recipe.cuisine.toLowerCase().includes(lowerQuery) ||
        recipe.category.toLowerCase().includes(lowerQuery)
    );
};

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    renderRecipes(recipes);

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            const filteredRecipes = filterByDifficulty(filter);
            renderRecipes(filteredRecipes);
            
            // Scroll to recipes section
            document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search functionality
    document.getElementById('search-btn').addEventListener('click', function() {
        const query = document.getElementById('search-input').value.trim();
        const searchedRecipes = searchRecipes(query);
        renderRecipes(searchedRecipes);
        
        if (searchedRecipes.length === 0) {
            document.getElementById('recipe-container').innerHTML = '<p>No recipes found matching your search.</p>';
        }
    });

    // Search on Enter key
    document.getElementById('search-input').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            document.getElementById('search-btn').click();
        }
    });

    // Modal close functionality
    modal.querySelector('.close-btn').addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Smooth scrolling navigation
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});

// Modal functions
function openRecipeModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    document.getElementById('modal-body').innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" style="width: 100%; border-radius: 10px; margin-bottom: 20px;">
        <h2>${recipe.title}</h2>
        <div style="display: flex; justify-content: space-between; align-items: center; margin: 10px 0; padding: 10px; background: #f8f9fa; border-radius: 5px;">
            <span><strong>Cuisine:</strong> ${recipe.cuisine}</span>
            <span><strong>Time:</strong> ⏱️ ${recipe.time} min</span>
            <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
        </div>
        <p><strong>Description:</strong> ${recipe.description}</p>
        <h3>Ingredients (sample):</h3>
        <ul>
            <li>Sample ingredient 1</li>
            <li>Sample ingredient 2</li>
            <li>Sample ingredient 3</li>
        </ul>
        <h3>Instructions:</h3>
        <ol>
            <li>Step 1: Prepare your ingredients</li>
            <li>Step 2: Start cooking according to the recipe</li>
            <li>Step 3: Serve and enjoy!</li>
        </ol>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scroll
}