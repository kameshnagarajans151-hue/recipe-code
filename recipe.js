/**
 * RecipeJS - Functional Programming Edition
 * Features: Encapsulation (IIFE), Recursion, Event Delegation, 
 * and Higher-Order Array Methods.
 */

const RecipeApp = (() => {
    // ============================================
    // PRIVATE: DATA (The State)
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
                "Bring salted water to a boil.",
                "Cook spaghetti until al dente.",
                {
                    text: "Prepare the carbonara base",
                    substeps: ["Whisk eggs in a bowl", "Add grated cheese", "Add plenty of cracked pepper"]
                },
                "Fry pancetta until crispy.",
                "Combine pasta and egg mixture off the heat to prevent scrambling."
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
                "Marinate chicken in yogurt and spices for 30 mins.",
                "Grill chicken until charred.",
                {
                    text: "Make the Masala Sauce",
                    substeps: [
                        "Sauté onions and ginger-garlic paste",
                        "Add tomato puree and simmer",
                        {
                            text: "Finish the texture",
                            substeps: ["Stir in heavy cream", "Add butter for richness"]
                        }
                    ]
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
            ingredients: ["500g Flour", "300g Cold Butter", "Sugar", "Yeast", "Milk"],
            steps: [
                "Mix dough and let rest.",
                {
                    text: "The Laminating Process",
                    substeps: ["Roll dough into a rectangle", "Place butter block in center", "Fold and chill (repeat 3 times)"]
                },
                "Shape into triangles and roll.",
                "Proof for 2 hours.",
                "Bake at 200°C until golden brown."
            ]
        },
        {
            id: 4,
            title: "Greek Salad",
            time: 15,
            difficulty: "easy",
            description: "Fresh vegetables, feta cheese, and olives.",
            category: "salad",
            ingredients: ["Cucumber", "Tomatoes", "Feta", "Kalamata Olives", "Red Onion"],
            steps: ["Chop vegetables into chunks.", "Mix in a large bowl.", "Add feta block on top.", "Drizzle with olive oil and oregano."]
        },
        {
            id: 5,
            title: "Beef Wellington",
            time: 120,
            difficulty: "hard",
            description: "Beef fillet coated with mushroom duxelles wrapped in pastry.",
            category: "meat",
            ingredients: ["Beef Fillet", "Puff Pastry", "Mushrooms", "Prosciutto", "Egg Wash"],
            steps: [
                "Sear the beef on all sides.",
                "Make mushroom duxelles by sautéing finely chopped mushrooms until dry.",
                "Wrap beef in prosciutto and duxelles.",
                "Encase in puff pastry and chill.",
                "Bake until pastry is golden."
            ]
        },
        {
            id: 6,
            title: "Vegetable Stir Fry",
            time: 20,
            difficulty: "easy",
            description: "Colorful mixed vegetables in a savory sauce.",
            category: "vegetarian",
            ingredients: ["Broccoli", "Bell Peppers", "Carrots", "Soy Sauce", "Ginger"],
            steps: ["Heat wok with oil.", "Add hard vegetables first (carrots, broccoli).", "Add peppers and ginger.", "Pour soy sauce and toss on high heat."]
        },
        {
            id: 7,
            title: "Pad Thai",
            time: 30,
            difficulty: "medium",
            description: "Thai stir-fried rice noodles with shrimp and tamarind.",
            category: "noodles",
            ingredients: ["Rice Noodles", "Shrimp", "Tamarind Paste", "Peanuts", "Bean Sprouts"],
            steps: [
                "Soak noodles in lukewarm water.",
                {
                    text: "Cook aromatics",
                    substeps: ["Fry garlic and shallots", "Add shrimp until pink"]
                },
                "Add noodles and Pad Thai sauce.",
                "Scramble an egg on the side of the pan and fold in."
            ]
        },
        {
            id: 8,
            title: "Margherita Pizza",
            time: 60,
            difficulty: "medium",
            description: "Classic Italian pizza with mozzarella, tomatoes, and basil.",
            category: "pizza",
            ingredients: ["Pizza Dough", "San Marzano Tomatoes", "Fresh Mozzarella", "Basil", "Olive Oil"],
            steps: [
                "Stretch dough thinly.",
                "Spread crushed tomatoes evenly.",
                "Add mozzarella slices.",
                "Bake at highest oven temperature.",
                "Top with fresh basil and olive oil."
            ]
        }
    ];

    // ============================================
    // PRIVATE: STATE & DOM REFERENCES
    // ============================================
    let currentFilter = 'all';
    let currentSort = 'none';

    const recipeContainer = document.querySelector('#recipe-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sortButtons = document.querySelectorAll('.sort-btn');

    // ============================================
    // PRIVATE: RECURSIVE LOGIC (The Brain)
    // ============================================
    const renderSteps = (steps, level = 0) => {
        const listClass = level === 0 ? 'steps-list' : 'substeps-list';
        let html = `<ol class="${listClass}">`;

        steps.forEach(step => {
            if (typeof step === 'string') {
                html += `<li>${step}</li>`;
            } else {
                // RECURSIVE CALL: Function calls itself for nested substeps
                html += `<li>
                    <strong>${step.text}</strong>
                    ${step.substeps ? renderSteps(step.substeps, level + 1) : ''}
                </li>`;
            }
        });

        html += `</ol>`;
        return html;
    };

    // ============================================
    // PRIVATE: TEMPLATE & RENDERING
    // ============================================
    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card" data-id="${recipe.id}">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <p>${recipe.description}</p>
                
                <div class="card-actions">
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">📋 Show Steps</button>
                    <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">🥗 Ingredients</button>
                </div>
                
                <div class="ingredients-container" data-recipe-id="${recipe.id}">
                    <h4>Ingredients:</h4>
                    <ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
                </div>
                
                <div class="steps-container" data-recipe-id="${recipe.id}">
                    <h4>Cooking Steps:</h4>
                    ${renderSteps(recipe.steps)}
                </div>
            </div>
        `;
    };

    const renderRecipes = (data) => {
        recipeContainer.innerHTML = data.map(createRecipeCard).join('');
    };

    // ============================================
    // PRIVATE: FILTER & SORT LOGIC (Functional)
    // ============================================
    const applyFilter = (data, filter) => {
        if (filter === 'all') return data;
        if (filter === 'quick') return data.filter(r => r.time <= 30);
        return data.filter(r => r.difficulty === filter);
    };

    const applySort = (data, sort) => {
        const copy = [...data];
        if (sort === 'name') return copy.sort((a, b) => a.title.localeCompare(b.title));
        if (sort === 'time') return copy.sort((a, b) => a.time - b.time);
        return data;
    };

    const updateDisplay = () => {
        let filtered = applyFilter(recipes, currentFilter);
        let sorted = applySort(filtered, currentSort);
        renderRecipes(sorted);
    };

    // ============================================
    // PRIVATE: EVENT HANDLERS
    // ============================================
    const handleToggleClick = (event) => {
        if (!event.target.classList.contains('toggle-btn')) return;

        const btn = event.target;
        const { recipeId, toggle } = btn.dataset;
        const containerClass = toggle === 'steps' ? '.steps-container' : '.ingredients-container';
        const container = recipeContainer.querySelector(`${containerClass}[data-recipe-id="${recipeId}"]`);

        if (container) {
            container.classList.toggle('visible');
            const isVisible = container.classList.contains('visible');
            btn.textContent = isVisible ? `Hide ${toggle}` : `Show ${toggle}`;
        }
    };

    const handleFilterSort = (event) => {
        if (event.target.dataset.filter) {
            currentFilter = event.target.dataset.filter;
            filterButtons.forEach(b => b.classList.toggle('active', b === event.target));
        }
        if (event.target.dataset.sort) {
            currentSort = event.target.dataset.sort;
            sortButtons.forEach(b => b.classList.toggle('active', b === event.target));
        }
        updateDisplay();
    };

    // ============================================
    // PUBLIC: INITIALIZATION
    // ============================================
    return {
        init: () => {
            // Event Delegation: One listener on parent for all toggle buttons
            recipeContainer.addEventListener('click', handleToggleClick);
            
            // Listeners for filters and sorts
            document.querySelector('.controls').addEventListener('click', handleFilterSort);
            
            updateDisplay();
            console.log("RecipeApp Initialized!");
        }
    };
})();

// Start the App
RecipeApp.init();