import Link from "next/link";
import { ShoppingCart, Search, Menu } from "lucide-react";

export function Header() {
    return (
        <header className="bg-brand-blue text-white shadow-md">
            {/* Top Utility Bar (Hidden on mobile for simplicity, or simplified) */}
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo Area */}
                <Link href="/" className="flex items-center gap-2">
                    {/* Simple Text Logo for now, or SVG if we had one. Using text to match style. */}
                    <div className="font-bold text-2xl tracking-tighter">
                        <span className="text-white">Part</span>
                        <span className="text-brand-orange">Select</span>
                    </div>
                </Link>

                {/* Search Bar (Visual only for now) */}
                <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
                    <input
                        type="text"
                        placeholder="Search for parts, models, or questions..."
                        className="w-full pl-4 pr-12 py-2 rounded text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    />
                    <button className="absolute right-0 top-0 h-full px-4 bg-brand-accent rounded-r hover:bg-opacity-90 transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-6 text-sm font-semibold">
                    <button className="hidden sm:flex items-center gap-1 hover:text-brand-orange transition-colors">
                        Select Protocol
                    </button>
                    <div className="flex items-center gap-2 cursor-pointer hover:text-brand-orange transition-colors">
                        <ShoppingCart className="w-6 h-6" />
                        <span className="hidden sm:inline">0 items</span>
                    </div>
                    <button className="md:hidden">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Navigation Bar */}
            <nav className="bg-brand-blue-dark hidden md:block">
                <div className="container mx-auto px-4">
                    <ul className="flex items-center gap-8 py-2 text-sm font-medium">
                        <li className="cursor-pointer hover:text-brand-orange">Refrigerator Parts</li>
                        <li className="cursor-pointer hover:text-brand-orange">Dishwasher Parts</li>
                        <li className="cursor-pointer hover:text-brand-orange">Washer Parts</li>
                        <li className="cursor-pointer hover:text-brand-orange">Dryer Parts</li>
                        <li className="cursor-pointer hover:text-brand-orange">Range Parts</li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}
