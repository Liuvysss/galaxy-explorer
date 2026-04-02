import { store } from '../state/store.js';
import { swapiService } from '../api/swapiService.js';

export const handlers = {
    async handleCategoryChange(category) {
        store.setState({ 
            category, 
            page: 1, 
            searchQuery: '', 
            loading: true, 
            error: null,
            selectedItem: null 
        });
        
        try {
            const data = await swapiService.fetchCategory(category);
            store.setState({
                items: data.results,
                totalCount: data.count,
                nextPage: data.next,
                prevPage: data.previous,
                loading: false
            });
        } catch (error) {
            store.setState({ error: 'Failed to fetch data. Please try again.', loading: false });
        }
    },

    async handlePageChange(direction) {
        const { category, page, searchQuery } = store.state;
        const newPage = direction === 'next' ? page + 1 : page - 1;
        
        store.setState({ loading: true, error: null });
        
        try {
            const data = await swapiService.fetchCategory(category, newPage, searchQuery);
            store.setState({
                items: data.results,
                page: newPage,
                nextPage: data.next,
                prevPage: data.previous,
                loading: false
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (error) {
            store.setState({ error: 'Failed to fetch page. Please try again.', loading: false });
        }
    },

    async handleItemSelect(item) {
        store.setState({ selectedItem: item });
        // Detail view is handled by the subscriber in app.js
    },

    handleCloseDetail() {
        store.setState({ selectedItem: null });
    }
};
