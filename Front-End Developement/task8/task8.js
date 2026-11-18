
document.addEventListener('DOMContentLoaded', () => {
    const primaryBtn = document.querySelector('.btn-primary');
    
    primaryBtn.addEventListener('click', () => {
        alert("Sass variables make it easy to manage global styles!");
        console.log("Styling handled via preprocessed SCSS variables.");
    });
});