
import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import DesktopNavItem from "./DesktopNavItem"
import MobileMenu from "./MobileMenu"
import { navItems } from "./NavbarData/nav-items"

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [mobileDropdowns, setMobileDropdowns] = useState({})

    const toggleMobileDropdown = (index) => {
        setMobileDropdowns((prev) => ({
            ...prev,
            [index]: !prev[index],
        }))
    }

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
        if (!isMobileMenuOpen) {
            setMobileDropdowns({})
        }
    }

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false)
        setMobileDropdowns({})
    }

    return (
        <nav className="bg-white shadow-md z-50 sticky top-0">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-5">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0">
                        <img src="/logo.png" alt="Company Logo" className="h-10 w-auto" />
                    </Link>

                    {/* Desktop Navigation - Centered */}
                    <div className="hidden md:block">
                        <div className="flex">
                            {navItems.map((item, index) => (
                                <DesktopNavItem closeMenu={closeMobileMenu} key={index} item={item} />
                            ))}
                        </div>
                    </div>

                    {/* Right Side - Phone */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link
                            to="tel:+8801540122046"
                            className="flex items-center text-green-700 hover:text-black transition-colors duration-200"
                        >
                            <Phone className="h-4 w-4 mr-2" />
                            <span className="font-medium hidden lg:block">+880 1540-122046</span>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMobileMenu}
                            className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600 transition-colors duration-200 p-2"
                            aria-label="Toggle mobile menu"
                            type="button"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                mobileDropdowns={mobileDropdowns}
                toggleMobileDropdown={toggleMobileDropdown}
                closeMobileMenu={closeMobileMenu}
            />
        </nav>
    )
}
