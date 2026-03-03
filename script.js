async function fetchPage(url) {
    const mainDisplay = document.getElementById('content-area');
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Page not found');
        const html = await response.text();
        mainDisplay.innerHTML = html;
    } catch (error) {
        mainDisplay.innerHTML = "<h2>Error: Could not load the guide.</h2>";
    }
}


function toggleAccordion(id) {
    const submenu = document.getElementById(id);
    const parent = submenu.parentElement;
    
    // Toggle active class
    const isActive = parent.classList.contains('active');
    
    // Close all other accordions first (optional - remove if you want multiple open)
    document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
    });

    // If it wasn't active, open it
    if (!isActive) {
        parent.classList.add('active');
    }
}