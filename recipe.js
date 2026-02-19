// 1. DATA (State stays same)
const recipes = [
    { id: 1, title: "Classic Spaghetti Carbonara", time: 25, difficulty: "easy", description: "A creamy Italian pasta dish.", category: "pasta" },
    { id: 2, title: "Chicken Tikka Masala", time: 45, difficulty: "medium", description: "Tender chicken in spiced sauce.", category: "curry" },
    { id: 3, title: "Homemade Croissants", time: 180, difficulty: "hard", description: "Buttery, flaky French pastries.", category: "baking" },
    { id: 4, title: "Greek Salad", time: 15, difficulty: "easy", description: "Fresh vegetables and feta.", category: "salad" },
    { id: 5, title: "Beef Wellington", time: 120, difficulty: "hard", description: "Beef wrapped in puff pastry.", category: "meat" },
    { id: 6, title: "Vegetable Stir Fry", time: 20, difficulty: "easy", description: "Quick savory vegetables.", category: "vegetarian" },
    { id: 7, title: "Pad Thai", time: 30, difficulty: "medium", description: "Thai stir-fried rice noodles.", category: "noodles" },
    { id: 8, title: "Margherita Pizza", time: 60, difficulty: "medium", description: "Classic mozzarella and basil.", category: "pizza" }
];

// 2. STATE MANAGEMENT
let currentFilter = 'all';
let currentSort = 'none';

// 3. DOM REFERENCES
const recipeContainer = document.querySelector('#recipe-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

// 4. PURE FILTER FUNCTIONS
const applyFilter = (data, filterType) => {
    if (filterType === 'all') return data;
    if (filterType === 'quick') return data.filter(r => r.time <= 30);
    return data.filter(r => r.difficulty === filterType);
};

// 5. PURE SORT FUNCTIONS
const applySort = (data, sortType) => {
    const copy = [...data]; // Copy to avoid mutation
    if (sortType === 'name') return copy.sort((a, b) => a.title.localeCompare(b.title));
    if (sortType === 'time') return copy.sort((a, b) => a.time - b.time);
    return data;
};

// 6. RENDER FUNCTIONS
const createRecipeCard = (recipe) => `
    <div class="recipe-card">
        <h3>${recipe.title}</h3>
        <div class="recipe-meta">
            <span>⏱️ ${recipe.time} min</span>
            <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
        </div>
        <p>${recipe.description}</p>
    </div>
`;

const renderRecipes = (data) => {
    recipeContainer.innerHTML = data.map(createRecipeCard).join('');
};

const updateDisplay = () => {
    let filtered = applyFilter(recipes, currentFilter);
    let sorted = applySort(filtered, currentSort);
    renderRecipes(sorted);
};

// 7. EVENT HANDLERS
const updateActiveUI = (buttons, activeValue, dataAttr) => {
    buttons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset[dataAttr] === activeValue);
    });
};

const setupEventListeners = () => {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentFilter = e.target.dataset.filter;
            updateActiveUI(filterButtons, currentFilter, 'filter');
            updateDisplay();
        });
    });

    sortButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentSort = e.target.dataset.sort;
            updateActiveUI(sortButtons, currentSort, 'sort');
            updateDisplay();
        });
    });
};

// 8. INITIALIZE
setupEventListeners();
updateDisplay();