import { Phone } from "lucide-react"
import { Link } from "react-router-dom"
import MobileNavItem from "./MobileNavItem"
import { navItems } from "./NavbarData/nav-items"

export default function MobileMenu({
    isOpen,
    mobileDropdowns,
    toggleMobileDropdown,
    closeMobileMenu,
}) {
    return (
        <div
            className={`md:hidden bg-white border-t border-gray-200 transition-all duration-300 ease-in-out ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                }`}
        >
            {/* Mobile Phone */}
            {/* <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                <Link
                    to="tel:843-353-6383"
                    className="flex items-center text-green-700 hover:text-black transition-colors duration-200"
                >
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="font-medium">843-353-6383</span>
                </Link>
            </div> */}

            {/* Mobile Navigation Items with Scrollable Container */}
            <div className="py-2 max-h-96 overflow-y-auto">
                {navItems.map((item, index) => (
                    <MobileNavItem
                        key={index}
                        item={item}
                        isOpen={mobileDropdowns[index] || false}
                        onToggle={() => item.dropdown && toggleMobileDropdown(index)}
                        closeMenu={closeMobileMenu}
                    />
                ))}
            </div>
        </div>
    )
}
