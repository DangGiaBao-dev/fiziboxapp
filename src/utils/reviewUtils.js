/**
 * Extracts the final active price for a product, prioritizing sale price over regular price.
 * The product object is expected to have a 'Sales' array and a 'Prices' array from the API.
 * @param {object} product - The product object from the GraphQL query.
 * @returns {number} The final price (sale or regular), or 0 if not found.
 */

// Helper: Generate a consistent color from a string (name)
export const getColorFromName = (name) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    // Use HSL for nice pastel colors
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 70%, 70%)`;
};

const vowels = [
    'A', 'Ă', 'Â', 'E', 'Ê', 'I', 'O', 'Ô', 'Ơ', 'U', 'Ư', 'Y',
    'a', 'ă', 'â', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u', 'ư', 'y'
];

export const getFirstConsonantOfLastWord=(fullName)=> {
    if (!fullName) return '';
    const onlyLetters = fullName.replace(/[^A-Za-zÀ-ỹ\s]/g, '').trim();
    const words = onlyLetters.split(/\s+/);
    const lastWord = words[words.length - 1];
    for (let i = 0; i < lastWord.length; i++) {
        const char = lastWord[i];
        if (!vowels.includes(char)) {
            return char.toUpperCase();
        }
    }
    return lastWord[0] ? lastWord[0].toUpperCase() : '';
}
export const getActivePrice = (product) => {
    // Check for an active sale price first.
    if (product.Sales && product.Sales.length > 0) {
        // The query 'Sales(filters: { isActive: { eq: true } })' already ensures it's active.
        // In SaleProduct, the sale price is in a field named 'Price'.
        return product.Sales[0].Price;
    }

    // If no sale price, check for a regular active price.
    if (product.Prices && product.Prices.length > 0) {
        // In ProductPrice, the regular price is in a field named 'Value'.
        return product.Prices[0].Value;
    }

    // Return 0 as a fallback if no price is found.
    return 0;
};

/**
 * Extracts the original (non-sale) price for displaying a strikethrough.
 * @param {object} product - The product object from the GraphQL query.
 * @returns {number|null} The original price, or null if not applicable.
 */
export const getOriginalPrice = (product) => {
    // Only show an original price if there is an active sale.
    if (product.Sales && product.Sales.length > 0 && product.Prices && product.Prices.length > 0) {
        return product.Prices[0].Value;
    }
    return null;
};

/**
 * Calculates the average rating for a product.
 * @param {Array<{Value: number, Quantity: number}>} ratings - The array of rating objects.
 * @returns {{average: number, totalRatings: number}} The average rating and total count.
 */
export const calculateAverageRating = (ratings) => {
    if (!ratings || ratings.length === 0) {
        return { average: 0, totalRatings: 0 };
    }

    let totalWeight = 0;
    let totalRatings = 0;

    ratings.forEach(rating => {
        totalWeight += rating.Value * rating.Quantity;
        totalRatings += rating.Quantity;
    });

    const average = totalRatings > 0 ? totalWeight / totalRatings : 0;

    return {
        average: parseFloat(average.toFixed(1)), // Return average to one decimal place
        totalRatings,
    };
};

/**
 * Extracts the primary image URL from a product's images array.
 * @param {Array<{Thumb: string}>} images 
 * @returns {string|null} The URL of the first image, or null.
 */
export const getPrimaryImage = (images) => {
    if (images && images.length > 0) {
        return `http://pos.fizibox.com/api/images/resize/${images[0].documentId}?height=350`;
    }
    return null; // Or a placeholder image URL
}