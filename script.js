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