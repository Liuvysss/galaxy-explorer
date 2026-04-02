export const formatters = {
    capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
    
    formatValue: (key, value) => {
        if (value === 'unknown' || value === 'n/a') return 'Unknown';
        
        // Add units where appropriate
        if (key === 'height') return `${value} cm`;
        if (key === 'mass') return `${value} kg`;
        if (key === 'diameter') return `${value} km`;
        if (key === 'population') return parseInt(value).toLocaleString();
        if (key === 'cost_in_credits') return `${parseInt(value).toLocaleString()} credits`;
        
        return value;
    },

    getLabel: (key) => {
        return key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
};
