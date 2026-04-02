export const store = {
    state: {
        category: 'people',
        items: [],
        selectedItem: null,
        loading: false,
        error: null,
        page: 1,
        totalCount: 0,
        searchQuery: '',
        nextPage: null,
        prevPage: null
    },

    listeners: [],

    subscribe(callback) {
        this.listeners.push(callback);
        return () => {
        this.listeners = this.listeners.filter(l => l !== callback);
        };

    },

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.notify();
    },

    notify() {
        this.listeners.forEach(callback => callback(this.state));
    }
};
