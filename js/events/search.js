import { store } from '../state/store.js';
import { swapiService } from '../api/swapiService.js';
import { CONFIG } from '../config.js';

let debounceTimer;

export const searchHandlers = {
    handleSearch(query) {
        clearTimeout(debounceTimer);
        
        debounceTimer = setTimeout(async () => {
            const { category } = store.state;
            store.setState({ 
                searchQuery: query, 
                page: 1, 
                loading: true, 
                error: null,
                selectedItem: null 
            });
            
            try {
                const data = await swapiService.fetchCategory(category, 1, query);
                store.setState({
                    items: data.results,
                    totalCount: data.count,
                    nextPage: data.next,
                    prevPage: data.previous,
                    loading: false
                });
            } catch (error) {
                store.setState({ error: 'Search failed. Please try again.', loading: false });
            }
        }, CONFIG.DEBOUNCE_DELAY);
    }
};
