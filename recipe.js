/**
 * RecipeJS - Final Version
 * Features: IIFE, Recursion, LocalStorage, Debouncing, Event Delegation
 */

const RecipeApp = (() => {
  'use strict';

  // ============================================
  // PRIVATE: DATA (The Foundation)
  // ============================================
  const recipes = [
    {
      id: 1,
      title: "Classic Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "A creamy Italian pasta dish made with eggs, cheese, and pancetta.",
      category: "pasta",
      ingredients: ["400g spaghetti", "200g pancetta", "4 large eggs", "100g Pecorino Romano", "Black pepper"],
      steps: [
        "Bring a large pot of salted water to boil.",
        "Cook spaghetti according to package directions.",
        {
          text: "Prepare the sauce base",
          substeps: ["Beat eggs in a bowl", "Grate cheese and add to eggs", "Add generous black pepper"]
        },
        "Cook pancetta in a large pan until crispy.",
        "Quickly mix in egg mixture with hot pasta off the heat."
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      time: 45,
      difficulty: "medium",
      description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
      category: "curry",
      ingredients: ["500g Chicken", "Yogurt", "Tikka Spices", "Tomato Puree", "Heavy Cream"],
      steps: [
        "Marinate chicken in yogurt and spices.",
        "Grill chicken until charred.",
        {
          text: "Prepare the Masala",
          substeps: ["Sauté onions and garlic", "Add tomato puree and spices", "Stir in cream"]
        },
        "Combine chicken and sauce."
      ]
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience.",
        category: "baking",
        ingredients: ["Flour", "Cold Butter", "Yeast", "Milk", "Sugar"],
        steps: [
            "Mix dough and let rest.",
            {
                text: "Lamination process",
                substeps: ["Fold butter into dough", "Chill for 30 mins", "Repeat 3 times"]
            },
            "Shape and bake at 200°C."
        ]
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives.",
        category: "salad",
        ingredients: ["Cucumber", "Tomatoes", "Feta", "Olives", "Olive Oil"],
        steps: ["Chop veggies.", "Combine in bowl.", "Top with feta and oil."]
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Beef fillet coated with mushroom duxelles wrapped in pastry.",
        category: "meat",
        ingredients: ["Beef Fillet", "Mushrooms", "Puff Pastry", "Prosciutto", "Egg"],
        steps: [
            "Sear the beef.",
            {
                text: "Assembly",
                substeps: ["Spread mushroom duxelles", "Wrap beef in prosciutto", "Encase in pastry"]
            },
            "Bake until golden."
        ]
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables in a savory sauce.",
        category: "vegetarian",
        ingredients: ["Broccoli", "Peppers", "Soy Sauce", "Ginger", "Garlic"],
        steps: ["Heat oil.", "Stir fry veggies on high heat.", "Add sauce and toss."]
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp and peanuts.",
        category: "noodles",
        ingredients: ["Rice Noodles", "Shrimp", "Tamarind", "Peanuts", "Bean Sprouts"],
        steps: ["Soak noodles.", "Fry shrimp and aromatics.", "Add noodles and sauce."]
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella and basil.",
        category: "pizza",
        ingredients: ["Dough", "Tomatoes", "Mozzarella", "Basil", "Olive Oil"],
        steps: ["Roll dough.", "Add toppings.", "Bake at high heat."]
    }
  ];

  // ============================================
  // PRIVATE: STATE
  // ============================================
  let currentFilter = 'all';
  let currentSort = 'none';
  let searchQuery = '';
  let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];
  let debounceTimer;

  // ============================================
  // PRIVATE: DOM REFERENCES
  // ============================================
  const recipeContainer = document.querySelector('#recipe-container');
  const searchInput = document.querySelector('#search-input');
  const clearSearchBtn = document.querySelector('#clear-search');
  const recipeCountDisplay = document.querySelector('#recipe-count');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const sortButtons = document.querySelectorAll('.sort-btn');

  // ============================================
  // PRIVATE: LOGIC & HELPERS
  // ============================================

  // Recursion for nested steps
  const renderSteps = (steps, level = 0) => {
    const listClass = level === 0 ? 'steps-list' : 'substeps-list';
    let html = `<ol class="${listClass}">`;
    steps.forEach(step => {
      if (typeof step === 'string') {
        html += `<li>${step}</li>`;
      } else {
        html += `<li><strong>${step.text}</strong>${renderSteps(step.substeps, level + 1)}</li>`;
      }
    });
    return html + `</ol>`;
  };

  const createRecipeCard = (recipe) => {
    const isFav = favorites.includes(recipe.id);
    return `
      <div class="recipe-card" data-id="${recipe.id}">
        <button class="favorite-btn ${isFav ? 'favorited' : ''}" data-recipe-id="${recipe.id}">
          ${isFav ? '❤️' : '🤍'}
        </button>
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
          <span>⏱️ ${recipe.time} min</span>
          <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
        </div>
        <p>${recipe.description}</p>
        <div class="card-actions">
          <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">📋 Steps</button>
          <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">🥗 Ingredients</button>
        </div>
        <div class="ingredients-container" data-recipe-id="${recipe.id}">
          <h4>Ingredients</h4>
          <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
        </div>
        <div class="steps-container" data-recipe-id="${recipe.id}">
          <h4>Steps</h4>
          ${renderSteps(recipe.steps)}
        </div>
      </div>`;
  };

  const applyFiltering = () => {
    let results = recipes;

    // Search Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(r => 
        r.title.toLowerCase().includes(q) || 
        r.ingredients.some(i => i.toLowerCase().includes(q))
      );
    }

    // Category/Difficulty Filter
    if (currentFilter !== 'all') {
      if (currentFilter === 'favorites') {
        results = results.filter(r => favorites.includes(r.id));
      } else if (currentFilter === 'quick') {
        results = results.filter(r => r.time <= 30);
      } else {
        results = results.filter(r => r.difficulty === currentFilter);
      }
    }

    // Sort
    if (currentSort === 'name') {
      results.sort((a, b) => a.title.localeCompare(b.title));
    } else if (currentSort === 'time') {
      results.sort((a, b) => a.time - b.time);
    }

    return results;
  };

  const updateDisplay = () => {
    const toDisplay = applyFiltering();
    recipeCountDisplay.textContent = `Showing ${toDisplay.length} of ${recipes.length} recipes`;
    
    if (toDisplay.length === 0) {
      recipeContainer.innerHTML = `<p class="no-results">No recipes found matching your criteria.</p>`;
    } else {
      recipeContainer.innerHTML = toDisplay.map(createRecipeCard).join('');
    }

    // Sync active classes for buttons
    filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === currentFilter));
    sortButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.sort === currentSort));
  };

  // ============================================
  // PRIVATE: EVENT HANDLERS
  // ============================================
  const handleToggle = (e) => {
    if (!e.target.classList.contains('toggle-btn')) return;
    const { recipeId, toggle } = e.target.dataset;
    const container = recipeContainer.querySelector(`.${toggle}-container[data-recipe-id="${recipeId}"]`);
    container.classList.toggle('visible');
    e.target.textContent = container.classList.contains('visible') ? `Hide ${toggle}` : `Show ${toggle}`;
  };

  const handleFavorite = (e) => {
    if (!e.target.classList.contains('favorite-btn')) return;
    const id = parseInt(e.target.dataset.recipeId);
    if (favorites.includes(id)) {
      favorites = favorites.filter(favId => favId !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
    updateDisplay();
  };

  // ============================================
  // PUBLIC API
  // ============================================
  return {
    init: () => {
      // Search with Debounce
      searchInput.addEventListener('input', (e) => {
        clearSearchBtn.style.display = e.target.value ? 'block' : 'none';
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          searchQuery = e.target.value;
          updateDisplay();
        }, 300);
      });

      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        clearSearchBtn.style.display = 'none';
        updateDisplay();
      });

      // Filter/Sort Clicks (Event Delegation on Parent)
      document.querySelector('.controls').addEventListener('click', (e) => {
        if (e.target.dataset.filter) currentFilter = e.target.dataset.filter;
        if (e.target.dataset.sort) currentSort = e.target.dataset.sort;
        updateDisplay();
      });

      // Card Interaction (Event Delegation)
      recipeContainer.addEventListener('click', handleToggle);
      recipeContainer.addEventListener('click', handleFavorite);

      updateDisplay();
      console.log("✅ RecipeApp Ready");
    }
  };
})();

// Start Application
RecipeApp.init();