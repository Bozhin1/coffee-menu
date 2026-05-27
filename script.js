//  JavaScript: масив об'єктів
const items = [
    {
        id: 1,
        name: "Капучино Класичне",
        price: 65,
        volume: "250 мл",
        calories: 120,
        category: "Кава",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80",
        description: "Ідеальний баланс еспресо та збитого молока."
    },
    {
        id: 2,
        name: "Флет Вайт",
        price: 75,
        volume: "200 мл",
        calories: 100,
        category: "Кава",
        image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=500&q=80",
        description: "Подвійний шот еспресо з тонкою молочною пінкою."
    },
    {
        id: 3,
        name: "Матча Латте",
        price: 85,
        volume: "300 мл",
        calories: 140,
        category: "Чай",
        image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=500&q=80",
        description: "Японський зелений чай з гарячим молоком."
    },
    {
        id: 4,
        name: "Круасан з мигдалем",
        price: 90,
        volume: "150 г",
        calories: 350,
        category: "Десерти",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80",
        description: "Хрусткий круасан із солодкою мигдалевою начинкою."
    },
    {
        id: 5,
        name: "Чізкейк Нью-Йорк",
        price: 110,
        volume: "180 г",
        calories: 420,
        category: "Десерти",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80",
        description: "Класичний сирний десерт на пісочній основі."
    },
    {
        id: 6,
        name: "Сирники зі сметаною",
        price: 130,
        volume: "250 г",
        calories: 380,
        category: "Сніданки",
        image: "https://images.unsplash.com/photo-1626200419189-3b58e80eb5c3?w=500&q=80",
        description: "Домашні сирники, подаються з фермерською сметаною."
    }
];

// Глобальні змінні для збереження поточного стану
let currentCategory = "Усі";
let currentSort = "default";

// Функція рендерингу 
function renderCards(data) {
    const container = document.getElementById("cards-container");
    container.innerHTML = ""; // очищаємо контейнер

    data.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-12 col-md-6 col-lg-4 mb-4"; // Grid-система

        // Додатковий компонент: Badges (значки всередині карток)
        col.innerHTML = `
            <div class="card h-100">
                <img src="${item.image}" class="card-img-top" alt="${item.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text">${item.description}</p>
                    
                    <div class="mb-3 mt-auto">
                        <span class="badge bg-primary">${item.category}</span>
                        <span class="badge bg-warning text-dark">${item.calories} ккал</span>
                        <span class="badge bg-info text-dark">${item.volume}</span>
                    </div>
                    
                    <h5 class="text-success">${item.price} грн</h5>
                </div>
            </div>
        `;
        container.appendChild(col);
    });

    console.table(data);
    console.log("Відрендерено карток:", data.length);
}

// Головна функція оновлення відображення
function updateView() {
    let result = [...items];

    // Застосовуємо фільтр
    if (currentCategory !== "Усі") {
        result = result.filter(item => item.category === currentCategory);
    }

    // Застосовуємо сортування
    if (currentSort === "price-asc") result.sort((a, b) => a.price - b.price);
    if (currentSort === "price-desc") result.sort((a, b) => b.price - a.price);
    if (currentSort === "cal-asc") result.sort((a, b) => a.calories - b.calories);
    if (currentSort === "cal-desc") result.sort((a, b) => b.calories - a.calories);

    renderCards(result);
}

// DOMContentLoaded (Відновлення значень та ініціалізація)
document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Відновлення теми ---
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-bs-theme", savedTheme);
    
    document.getElementById("themeToggle").addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-bs-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-bs-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        console.log("Тема змінена на:", newTheme);
    });

    // --- 2. Ініціалізація фільтрів ---
    const categories = ["Усі", ...new Set(items.map(item => item.category))];
    const controls = document.getElementById("controls");
    
    // Відновлення фільтру з localStorage
    currentCategory = localStorage.getItem("selectedCategory") || "Усі";

    categories.forEach(cat => {
        const btn = document.createElement("button");
        // Якщо це збережена категорія - робимо кнопку активною
        btn.className = cat === currentCategory 
            ? "btn btn-primary" 
            : "btn btn-outline-primary";
        btn.textContent = cat;
        
        btn.addEventListener("click", (e) => {
            // Знімаємо active з усіх, додаємо на натиснуту
            Array.from(controls.children).forEach(b => b.className = "btn btn-outline-primary");
            e.target.className = "btn btn-primary";
            
            currentCategory = cat;
            localStorage.setItem("selectedCategory", cat);
            console.log("Фільтр:", cat);
            updateView();
        });
        controls.appendChild(btn);
    });

    // --- 3. Ініціалізація сортування  ---
    const sortSelect = document.getElementById("sortSelect");
    currentSort = localStorage.getItem("sortOrder") || "default";
    sortSelect.value = currentSort; // Відновлюємо вибране значення

    sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        localStorage.setItem("sortOrder", currentSort);
        console.log("Сортування:", currentSort);
        updateView();
    });

    // --- 4. Логування стану localStorage  ---
    console.log("localStorage:", {
        theme: localStorage.getItem("theme"),
        filter: localStorage.getItem("selectedCategory"),
        sort: localStorage.getItem("sortOrder")
    });

    // Фінальний рендер при завантаженні
    updateView();
});
