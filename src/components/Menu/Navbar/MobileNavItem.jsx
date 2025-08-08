import { ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"

export default function MobileNavItem({ item, isOpen, onToggle, closeMenu }) {
 
    return (
        <div className="border-b border-gray-200">
            {item.dropdown ? (
                <>
                    <button
                        onClick={onToggle}
                        className="flex items-center justify-between w-full px-4 py-3 text-left text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors duration-200"
                    >
                        <span className="font-medium">{item.name}</span>

                        <ChevronRight
                            className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-90" : "rotate-0"}`}
                        />
                    </button>
                    <div
                        className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
                            } overflow-auto`}
                    >
                        <div className="bg-gray-50 px-4 py-2">
                            {item.layout === "simple" ? (
                                <ul className="space-y-1">
                                    {item.dropdown.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            <Link
                                                onClick={closeMenu}
                                                to={link.href}
                                                className="text-sm text-gray-600 hover:text-primary transition-colors duration-200 block py-1 pl-2"
                                            >
                                                {link.name}
                                                
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : item.layout === "promotional" ? (
                                <>
                                    {/* Promotional section for mobile */}
                                    <div className="mb-4 p-3 bg-blue-50 rounded">
                                        <h4 className="text-sm font-semibold text-gray-900 mb-1">{item.dropdown.promotional.title}</h4>
                                        <p className="text-xs text-gray-600 mb-2">{item.dropdown.promotional.subtitle}</p>
                                        <Link
                                            to={item.dropdown.promotional.cta.href}
                                            className="text-xs text-primary font-medium"
                                            onClick={closeMenu}
                                        >
                                            {item.dropdown.promotional.cta.text} →
                                        </Link>
                                    </div>
                                    {item.dropdown.columns.map((column, columnIndex) => (
                                        <div key={columnIndex} className="mb-4 last:mb-0">
                                            <Link
                                                onClick={closeMenu}
                                                to={column.url}
                                                className="text-sm font-semibold text-gray-900 mb-2 block hover:text-primary"
                                            >
                                                {column.title}
                                            </Link>
                                            <ul className="space-y-1">
                                                {column.links.map((link, linkIndex) => (
                                                    <li key={linkIndex}>
                                                        <Link
                                                            onClick={closeMenu}
                                                            to={link.href}
                                                            className="text-sm text-gray-600 hover:text-primary transition-colors duration-200 block py-1 pl-2"
                                                        >
                                                            {link.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                item.dropdown.columns.map((column, columnIndex) => (
                                    <div key={columnIndex} className="mb-4 last:mb-0">
                                        <h4 className="text-sm font-semibold text-gray-900 mb-2">{column.title}</h4>
                                        {/* <ul className="space-y-1">
                                            {column.links.map((link, linkIndex) => (
                                                <li key={linkIndex}>
                                                    <Link
                                                        onClick={closeMenu}
                                                        to={link.href}
                                                        className="text-sm text-gray-600 hover:text-primary transition-colors duration-200 block py-1 pl-2"
                                                    >
                                                        <div>
                                                            <span>{link.name}</span>
                                                            {link.metric && <span className="text-xs text-green-600 ml-2">({link.metric})</span>}
                                                        </div>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul> */}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </>
            ) : (
                <Link
                    onClick={closeMenu}
                    to={item.href}
                    className="block px-4 py-3 text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors duration-200 font-medium"
                >
                    {item.name}
                </Link>
            )}
        </div>
    )
}
