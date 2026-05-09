document.addEventListener("DOMContentLoaded", function() {
    // Determine the current path level to correctly fetch navbar.html
    const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    const navPath = isRoot ? 'pages/navbar.html' : 'navbar.html';
    
    // Fetch the navbar component
    fetch(navPath)
        .then(response => {
            if (!response.ok) {
                throw new Error("Navbar file not found");
            }
            return response.text();
        })
        .then(data => {
            let html = data;
            
            // If we are in the root directory, adjust the relative links
            if (isRoot) {
                // Change ../index.html to index.html
                html = html.replace(/href="\.\.\/index\.html"/g, 'href="index.html"');
                
                // Change any internal page links like href="login.html" to href="pages/login.html"
                // Using regex to match href="somepage.html"
                html = html.replace(/href="([a-zA-Z0-9_-]+\.html)"/g, 'href="pages/$1"');
            }
            
            const container = document.getElementById('navbar-container');
            if (container) {
                container.innerHTML = html;
            }
        })
        .catch(error => console.log('Error loading navbar:', error));
});

// Function to toggle mobile menu, used in navbar.html
function toggleMenu() {
    const menu = document.getElementById('nav-menu');
    if (menu) {
        menu.classList.toggle('open');
    }
}
