import { CONFIG } from '../config.js';

export const swapiService = {
    async fetchCategory(category, page = 1, search = '') {
        let url = `${CONFIG.API_BASE_URL}/${category}/?page=${page}`;
        if (search) {
            url = `${CONFIG.API_BASE_URL}/${category}/?page=${page}&search=${encodeURIComponent(search)}`;
        }
        
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error('Fetch error:', error);
            throw error;
        }
    },

    async fetchDetail(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Network response was not ok');
            return await response.json();
        } catch (error) {
            console.error('Fetch detail error:', error);
            throw error;
        }
    }
};
