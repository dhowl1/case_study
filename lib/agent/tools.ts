import { PRODUCTS, MODELS, TROUBLESHOOTING_KB, Product } from '@/lib/data/mock-db';

// Tool 1: Compatibility Checker
export function checkCompatibility(partNumber: string, modelNumber: string) {
    const part = partNumber.toUpperCase();
    const model = MODELS.find(m => m.modelNumber === modelNumber.toUpperCase());

    if (!model) {
        return {
            foundModel: false,
            // User requested simple "not compatible" if info not found
            message: `No, part ${part} does not appear to be compatible with model ${modelNumber}.`
        };
    }

    const isCompatible = model.compatibleParts.includes(part);
    return {
        foundModel: true,
        isCompatible,
        brand: model.brand,
        type: model.type,
        message: isCompatible
            ? `Yes! Part ${part} is compatible with your ${model.brand} ${model.type}.`
            : `No, part ${part} does not appear to be compatible with model ${modelNumber}.`
    };
}

// Tool 2: Product Search (Enhanced with Fuzzy/Keyword match)
export function searchProducts(query: string) {
    const q = query.toLowerCase();

    // Exact Part Number match
    const exactMatch = PRODUCTS.find(p => p.partNumber === q.toUpperCase());
    if (exactMatch) return [exactMatch];

    // Split query into individual terms for "AND" logic
    // e.g. "oven element" matches "Range Oven Bake Element" (contains "oven" AND "element")
    const terms = q.split(/\s+/).filter(t => t.length > 0);

    return PRODUCTS.filter(p => {
        const textToSearch = `${p.name} ${p.description} ${p.category} ${p.partNumber}`.toLowerCase();
        // Check if EVERY term exists in the product text
        return terms.every(term => textToSearch.includes(term));
    });
}

// Tool 3: Troubleshooting Advisor
export function troubleshoot(query: string) {
    const q = query.toLowerCase();
    return TROUBLESHOOTING_KB.find(entry =>
        entry.keywords.some(k => q.includes(k))
    );
}

// Tool 4: Installation Guide
export function getInstallationTips(partNumber: string) {
    const product = PRODUCTS.find(p => p.partNumber === partNumber.toUpperCase());
    return product ? product.installationTips : null;
}
