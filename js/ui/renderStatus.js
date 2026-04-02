import { $ } from '../utils/dom.js';

export const renderStatus = (state) => {
    const container = $('#status-container');
    container.innerHTML = '';
    
    if (state.loading) {
        const loader = document.createElement('div');
        loader.className = 'loader';
        container.appendChild(loader);
        return;
    }
    
    if (state.error) {
        const error = document.createElement('p');
        error.className = 'error-msg';
        error.textContent = state.error;
        container.appendChild(error);
        return;
    }
    
    if (!state.loading && state.items.length === 0) {
        const empty = document.createElement('p');
        empty.textContent = 'No data found in this sector of the galaxy.';
        container.appendChild(empty);
    }
};
