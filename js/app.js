import { store } from './state/store.js';
import { handlers } from './events/handlers.js';
import { searchHandlers } from './events/search.js';
import { renderList } from './ui/renderList.js';
import { renderDetail } from './ui/renderDetail.js';
import { renderStatus } from './ui/renderStatus.js';
import { initStarfield } from './utils/starfield.js';
import { $ } from './utils/dom.js';

/**
 * Galaxy Explorer - App Entry Point
 */
function init() {
    // Initialize Starfield Background
    initStarfield('starfield');

    // Subscribe UI to State Changes
    store.subscribe((state) => {
        renderStatus(state);
        renderList(state);
        renderDetail(state);
    });

    // Event Listeners
    setupEventListeners();

    // Initial Data Fetch
    handlers.handleCategoryChange('people');
}

function setupEventListeners() {
    // Category Navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            
            // Update active state
            navButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            handlers.handleCategoryChange(category);
        });
    });

    // Search Input
    const searchInput = $('#search-input');
    searchInput.addEventListener('input', (e) => {
        searchHandlers.handleSearch(e.target.value);
    });

    // Close Detail
    const closeBtn = $('#close-detail');
    closeBtn.addEventListener('click', () => {
        handlers.handleCloseDetail();
    });

    // Keyboard Accessibility
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            handlers.handleCloseDetail();
        }
    });
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
