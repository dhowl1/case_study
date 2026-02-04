export interface Product {
    id: string;
    partNumber: string;
    name: string;
    price: number;
    inStock: boolean;
    category: 'Refrigerator' | 'Dishwasher' | 'Range' | 'Washer';
    description: string;
    imageUrl: string;
    installationTips: string[];
}

export interface Model {
    modelNumber: string;
    brand: string;
    type: 'Refrigerator' | 'Dishwasher' | 'Range' | 'Washer';
    compatibleParts: string[]; // List of PartNumbers
}

export const PRODUCTS: Product[] = [
    {
        id: "p1",
        partNumber: "PS11752778",
        name: "Refrigerator Water Filter",
        price: 49.99,
        inStock: true,
        category: "Refrigerator",
        description: "Genuine OEM water filter for Whirlpool refrigerators. Reduces chlorine taste and odor.",
        imageUrl: "https://www.partselect.com/images/parts/whirlpool/ps11752778.jpg",
        installationTips: [
            "Locate the filter cover in the upper right corner of the refrigerator interior.",
            "Pull the cover open and remove the old filter by turning it counter-clockwise.",
            "Insert the new filter and turn clockwise until it snaps into place.",
            "Flush 3 gallons of water through the system before use."
        ]
    },
    {
        id: "p2",
        partNumber: "WPW10190965",
        name: "Refrigerator Ice Maker Assembly",
        price: 129.00,
        inStock: true,
        category: "Refrigerator",
        description: "Complete ice maker assembly for various Whirlpool and Maytag models.",
        imageUrl: "",
        installationTips: [
            "Unplug the refrigerator before starting.",
            "Remove the ice bucket.",
            "Disconnect the wire harness and remove the mounting screws.",
            "Install the new unit in reverse order."
        ]
    },
    {
        id: "p3",
        partNumber: "W10872845",
        name: "Dishwasher",
        price: 185.50,
        inStock: false,
        category: "Dishwasher",
        description: "Main circulation pump for Whirlpool dishwashers.",
        imageUrl: "",
        installationTips: ["Requires removing the dishwasher from the cabinet."]
    },
    {
        id: "p4",
        partNumber: "WB44K10005",
        name: "Range Oven Bake Element",
        price: 34.25,
        inStock: true,
        category: "Range",
        description: "Heating element for GE electric ovens.",
        imageUrl: "",
        installationTips: ["Unplug range", "Remove screws at back of oven", "Pull element forward"]
    },
    {
        id: "p5",
        partNumber: "285785",
        name: "Washer Clutch Assembly",
        price: 42.00,
        inStock: true,
        category: "Washer",
        description: "Clutch assembly for Whirlpool direct drive washers.",
        imageUrl: "",
        installationTips: ["complex repair, requires removing cabinet"]
    }
];

export const MODELS: Model[] = [
    {
        modelNumber: "WDT780SAEM1",
        brand: "Whirlpool",
        type: "Dishwasher",
        compatibleParts: ["WPW10563793"]
    },
    {
        modelNumber: "WRX735SDBM00",
        brand: "Whirlpool",
        type: "Refrigerator",
        compatibleParts: ["PS11752778", "WPW10190965"]
    },
    {
        modelNumber: "JBP35",
        brand: "GE",
        type: "Range",
        compatibleParts: ["WB44K10005"]
    }
];

export const TROUBLESHOOTING_KB = [
    {
        keywords: ["ice maker", "not making ice", "broken ice", "no ice"],
        symptom: "Ice Maker issues",
        suggestedPart: "WPW10190965",
        advice: "Common causes for ice maker failure include a frozen fill tube, defective water inlet valve, or a broken ice maker assembly. If the temperature is below 10°F (-12°C) and water is reaching the unit, the ice maker assembly itself likely needs replacement."
    },
    {
        keywords: ["leaking", "water on floor", "puddle"],
        symptom: "Leaking",
        suggestedPart: null,
        advice: "Leaking can be caused by a blocked defrost drain, cracked water supply lines, or a worn door gasket. Check for ice buildup at the bottom of the freezer."
    },
    {
        keywords: ["filter", "replace filter", "water taste", "bad taste"],
        symptom: "Water Filter replacement",
        suggestedPart: "PS11752778",
        advice: "It is recommended to replace your water filter every 6 months to ensure clean, safe drinking water."
    },
    {
        keywords: ["heating", "cold oven", "not baking", "oven won't heat"],
        symptom: "Oven not heating",
        suggestedPart: "WB44K10005",
        advice: "If your electric oven isn't heating, the bake element is the most common culprit. visually inspect it for breaks or blisters."
    }
];
