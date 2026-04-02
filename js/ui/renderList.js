import { $, createElement } from '../utils/dom.js';
import { handlers } from '../events/handlers.js';

export const renderList = (state) => {
    const listContainer = $('#data-list');
    const paginationContainer = $('#pagination-container');
    const searchCount = $('#search-results-count');
    
    listContainer.innerHTML = '';
    paginationContainer.innerHTML = '';
    
    if (state.loading || state.error) {
        searchCount.textContent = '';
        return;
    }

    searchCount.textContent = state.totalCount > 0 ? `Found ${state.totalCount} results` : '';

    state.items.forEach(item => {
        const card = createElement('div', { 
            className: 'card',
            onClick: () => handlers.handleItemSelect(item)
        }, 
            createElement('h3', {}, item.name || item.title)
        );
        listContainer.appendChild(card);
    });

    // Render Pagination
    if (state.totalCount > 10) {
        const prevBtn = createElement('button', {
            className: 'page-btn',
            disabled: !state.prevPage,
            onClick: () => handlers.handlePageChange('prev')
        }, 'Previous');

        const nextBtn = createElement('button', {
            className: 'page-btn',
            disabled: !state.nextPage,
            onClick: () => handlers.handlePageChange('next')
        }, 'Next');

        paginationContainer.appendChild(prevBtn);
        paginationContainer.appendChild(nextBtn);
    }
};
