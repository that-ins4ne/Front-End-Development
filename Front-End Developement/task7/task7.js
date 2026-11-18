const services = [
    { title: "Web Design", text: "Creating beautiful and responsive layouts using modern frameworks.", icon: "🎨" },
    { title: "App Development", text: "Building robust applications for mobile and desktop platforms.", icon: "📱" },
    { title: "Data Analytics", text: "Extracting insights from data to drive business decisions.", icon: "📊" }
];

const cardContainer = document.getElementById('card-container');

function loadComponents() {
    services.forEach(item => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';

        col.innerHTML = `
            <div class="card h-100 p-3 shadow-sm">
                <div class="card-body text-center">
                    <div class="display-4 mb-3">${item.icon}</div>
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text text-muted">${item.text}</p>
                    <button class="btn btn-outline-primary btn-sm">Learn More</button>
                </div>
            </div>
        `;

        cardContainer.appendChild(col);
    });
}
document.addEventListener('DOMContentLoaded', loadComponents);