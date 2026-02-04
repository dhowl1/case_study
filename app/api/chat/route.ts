import { NextResponse } from 'next/server';
import { PRODUCTS, MODELS, TROUBLESHOOTING_KB } from '@/lib/data/mock-db';
import * as Tools from '@/lib/agent/tools';
import { searchProducts } from '@/lib/agent/tools';

export async function POST(req: Request) {
    try {
        const { message, context } = await req.json() as { message: string, context: any };
        let userQuery = message.toLowerCase();

        const hasReferralWord = userQuery.includes("this") || userQuery.includes("it") || userQuery.includes("the part");

        const installIntent = userQuery.includes("install") || userQuery.includes("how to") || userQuery.includes("instructions");

        const partQueryMatch = userQuery.match(/(?:part|number|#|id)(?:\s+number|(?:\s*#))?\s+([a-z0-9]+)/i) || userQuery.match(/(?:ps|wpw|w)[0-9]+/i);

        const findPart = (str: string) => PRODUCTS.find(p => p.partNumber === str.toUpperCase() || str.toUpperCase().includes(p.partNumber));

        if (installIntent) {
            let potentialPart = partQueryMatch ? (partQueryMatch[1] || partQueryMatch[0]) : null;

            if (!potentialPart && hasReferralWord && context?.previousPart) {
                potentialPart = context.previousPart;
            }

            const product = potentialPart ? findPart(potentialPart) : null;

            if (product) {
                const buyingIntent = userQuery.includes("buy") || userQuery.includes("get") || userQuery.includes("purchase") || userQuery.includes("replace") || userQuery.includes("need") || userQuery.includes("price");

                return NextResponse.json({
                    content: `**Installation Tips for ${product.name} (${product.partNumber}):**\n\n` + product.installationTips.map(step => `- ${step}`).join("\n"),
                    product: {
                        id: product.id,
                        title: product.name,
                        price: product.price,
                        partNumber: product.partNumber,
                        inStock: product.inStock,
                        imageUrl: product.imageUrl,
                        shouldDisplay: !!buyingIntent
                    }
                });
            }
        }

        const compatibilityMatch = userQuery.match(/(?:compatible|fit|model|with|for)(?:.*)(?:\s+)([a-z0-9-]+)/i);
        if (compatibilityMatch) {
            let modelNum = compatibilityMatch[1].toUpperCase();
            if (modelNum === 'MODEL' || modelNum === 'NUMBER' || modelNum === 'NUMBE') {
                const parts = userQuery.split(/\s+/);
                const index = parts.map(p => p.toUpperCase().replace(/[^A-Z0-9]/g, '')).lastIndexOf(modelNum);
                if (index > 0) {
                    modelNum = parts[index - 1].toUpperCase().replace(/[^A-Z0-9-]/g, ''); // strip punctuation
                }
            }

            if (['THE', 'MY', 'A', 'AN', 'THIS', 'IS', 'WITH', 'NUMBER', 'NUMBE'].includes(modelNum)) {
            } else {
                const model = MODELS.find(m => m.modelNumber === modelNum);

                const partMatch = userQuery.match(/(?:part|number|#)\s*([a-z0-9]+)/i) || userQuery.match(/(?:ps|wpw|w)[0-9]+/i);
                let partNum = partMatch ? (partMatch[1] || partMatch[0]).toUpperCase() : null;

                if (partNum && ['COMPATIBLE', 'FIT', 'WORK', 'IS', 'THIS', 'THE', 'A', 'AN', 'OF', 'FOR', 'TO'].includes(partNum)) {
                    partNum = null;
                }

                if (!partNum && hasReferralWord && context?.previousPart) {
                    console.log(`[Context] Using ${context.previousPart} for compatibility check`);
                    partNum = context.previousPart;
                }

                if (!model) {
                    if (userQuery.includes("compatible") || userQuery.includes("fit")) {
                        return NextResponse.json({
                            content: `I couldn't find connection information for model ${modelNum}. Please double check the model number.`
                        });
                    }
                } else {
                    if (partNum) {
                        const isCompatible = model.compatibleParts.includes(partNum);
                        return NextResponse.json({
                            content: isCompatible
                                ? `Yes! Part ${partNum} is fully compatible with your ${model.brand} ${model.type} (${modelNum}).`
                                : `No, it looks like part ${partNum} is NOT listed as compatible with model ${modelNum}.`
                        });
                    }

                    return NextResponse.json({
                        content: `I see you're asking about model ${modelNum}. Which part would you like to check compatibility for?`
                    });
                }
            }
        }

        const cleanQuery = userQuery.replace(/(?:find|show|me|search|for|a|an|the|part|price|cost|of|how|much|is|do|you|have|product|products|parts)\s+/g, " ").trim();
        const explicitSearchIntent = userQuery.includes("search") || userQuery.includes("find") || userQuery.includes("show") || userQuery.includes("price");

        if (partQueryMatch || (explicitSearchIntent && cleanQuery.length > 2)) {
            const potentialPart = partQueryMatch ? (partQueryMatch[1] || partQueryMatch[0]) : cleanQuery;

            // Try searching
            let results: any[] = [];
            if (partQueryMatch) {
                const p = findPart(potentialPart);
                if (p) results = [p];
            } else {
                results = searchProducts(cleanQuery);
            }

            if (results.length > 0) {
                const p = results[0];
                const countMsg = results.length > 1 ? `I found ${results.length} parts matching "${cleanQuery}". ` : "";
                return NextResponse.json({
                    content: `${countMsg}Here is the best match: ${p.name} (Part #${p.partNumber}).`,
                    product: {
                        id: p.id,
                        title: p.name,
                        price: p.price,
                        partNumber: p.partNumber,
                        inStock: p.inStock,
                        imageUrl: p.imageUrl
                    }
                });
            }
        }
        const kbMatch = TROUBLESHOOTING_KB.find(entry =>
            entry.keywords.some(keyword => userQuery.includes(keyword))
        );

        if (kbMatch) {
            const buyingIntent = userQuery.includes("buy") || userQuery.includes("get") || userQuery.includes("purchase") || userQuery.includes("replace") || userQuery.includes("part") || userQuery.includes("need");

            let product = undefined;
            if (kbMatch.suggestedPart && buyingIntent) {
                const p = PRODUCTS.find(prod => prod.partNumber === kbMatch.suggestedPart);
                if (p) {
                    product = {
                        id: p.id,
                        title: p.name,
                        price: p.price,
                        partNumber: p.partNumber,
                        inStock: p.inStock,
                        imageUrl: p.imageUrl,
                        shouldDisplay: !!buyingIntent
                    };
                }
            }

            return NextResponse.json({
                content: `${kbMatch.advice}${product && product.shouldDisplay ? "\n\nI found a part that might fix this:" : ""}`,
                product: product
            });
        }

        if (cleanQuery.length > 2 && !explicitSearchIntent) {
            const results: any[] = searchProducts(cleanQuery);
            if (results.length > 0) {
                const p = results[0];
                return NextResponse.json({
                    content: `I found a part that matches "${cleanQuery}": ${p.name}.`,
                    product: {
                        id: p.id,
                        title: p.name,
                        price: p.price,
                        partNumber: p.partNumber,
                        inStock: p.inStock,
                        imageUrl: p.imageUrl
                    }
                });
            }
        }

        return NextResponse.json({
            content: "I can help with installation guides, compatibility checks, find items within PartSelect inventory, and troubleshooting. Try asking 'How do I install part PS11752778?' or 'Is my ice maker broken?'"
        });

    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
