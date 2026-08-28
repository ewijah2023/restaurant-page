import "./style.css";
console.log("hello")

const content = document.querySelector("#content");
const buttons =  document.querySelectorAll("nav button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const page = button.dataset.page;
        
        if (page == "home") {
            showHome();
        }
        if (page === "menu") {
            showMenu();
        }

        if (page === "about") {
            showAbout();
        }
    })

})

function showHome() {
    content.innerHTML = `
    <div class="card">
            <img src="https://images.unsplash.com/photo-1718267050202-9b1b6bfb8545?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
            <h2>Green Tea</h2>
            <p>Relaxing earthy drink</p>
        </div>
        <div class="card">
            <img src="https://images.unsplash.com/photo-1718267050202-9b1b6bfb8545?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
            <h2>Mocha Frappe</h2>
            <p>Rich and creamy blended coffee drink</p>
        </div>
        <div class="card">
            <img src="https://images.unsplash.com/photo-1718267050202-9b1b6bfb8545?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
            <h2>Dark roast</h2>
            <p>Bold flavor to energize your day</p>
        </div>
    <div class="hero-statement">
            <h2>Slow down in today's 24 hour digital world. Your brain will thank you.</h2>
            <p>Freshly brewed coffee and a place to relax</p>
            <button>Visit us!</button>
        </div>
    `;
}

function showMenu() {
    content.innerHTML = `
        <div class="menu">
            <h2>Our Menu</h2>

            <div class="card">
                <h3>Green Tea</h3>
                <p>Relaxing earthy drink</p>
                <p>$4</p>
            </div>

            <div class="card">
                <h3>Mocha Frappe</h3>
                <p>Rich and creamy blended coffee drink</p>
                <p>$6</p>
            </div>

            <div class="card">
                <h3>Dark Roast</h3>
                <p>Bold flavor to energize your day</p>
                <p>$5</p>
            </div>
        </div>
    `;
}

function showAbout() {
    content.innerHTML = `
        <div class="about">
            <h2>About Isabelle's Cafe</h2>
            <p>
                Isabelle's Cafe is a cozy place to slow down,
                enjoy great coffee, and relax.
            </p>
        </div>
    `;
}