// Load shared partials and highlight the active navigation item.
document.addEventListener('DOMContentLoaded', () => {
    const includeElements = Array.from(document.querySelectorAll('[data-include]'));

    const includePromises = includeElements.map(async (placeholder) => {
        const includePath = placeholder.getAttribute('data-include');
        if (!includePath) {
            return;
        }

        try {
            const response = await fetch(includePath);
            if (!response.ok) {
                throw new Error(`Failed to load ${includePath}`);
            }
            const markup = await response.text();
            placeholder.outerHTML = markup;
        } catch (error) {
            console.error(error);
            placeholder.outerHTML = '';
        }
    });

    Promise.all(includePromises).then(() => {
        const currentPage = document.body.dataset.page;
        if (!currentPage) {
            return;
        }

        const activeLink = document.querySelector(`#menu-nav a[data-nav="${currentPage}"]`);
        if (activeLink && activeLink.parentElement) {
            activeLink.parentElement.classList.add('active');
        }
    });
});
