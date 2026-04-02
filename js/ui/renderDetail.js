import { $, createElement } from '../utils/dom.js';
import { formatters } from '../utils/formatters.js';

export const renderDetail = (state) => {
    const detailSection = $('#detail-section');
    const detailContent = $('#detail-content');
    const mainContent = $('.main-content');
    
    if (!state.selectedItem) {
        detailSection.classList.add('hidden');
        mainContent.classList.add('no-detail');
        return;
    }

    detailSection.classList.remove('hidden');
    mainContent.classList.remove('no-detail');
    detailContent.innerHTML = '';

    const item = state.selectedItem;
    
    const header = createElement('div', { className: 'detail-header' },
        createElement('h2', {}, item.name || item.title)
    );

    const infoGrid = createElement('div', { className: 'detail-info' });

    // Filter out internal SWAPI fields and arrays for simple display
    const displayKeys = Object.keys(item).filter(key => {
        const value = item[key];
        return typeof value === 'string' && 
               !value.startsWith('http') && 
               !['created', 'edited', 'url'].includes(key);
    });

    displayKeys.forEach(key => {
        const itemRow = createElement('div', { className: 'info-item' },
            createElement('span', { className: 'info-label' }, formatters.getLabel(key)),
            createElement('span', { className: 'info-value' }, formatters.formatValue(key, item[key]))
        );
        infoGrid.appendChild(itemRow);
    });

    detailContent.appendChild(header);
    detailContent.appendChild(infoGrid);
};
