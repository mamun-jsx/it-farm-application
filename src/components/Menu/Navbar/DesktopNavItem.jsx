import { useState } from "react"
import { ChevronDown, ArrowRight, TrendingUp } from "lucide-react"
import { Link } from "react-router-dom"

export default function DesktopNavItem({ item }) {
    const [isHovered, setIsHovered] = useState(false)
    const handleLinkClick = () => {
        setIsHovered(false)
    }

    if (!item.dropdown) {
        return (
            <Link
                onClick={handleLinkClick}
                to={item.href}
                className="flex items-center px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200"
            >
                {item.name}
            </Link>
        )
    }

    const renderDropdownContent = () => {
        switch (item.layout) {
            case "promotional":
                return (
                    <div className="mx-auto w-full max-w-screen-xl px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left promotional section */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.dropdown.promotional.title}</h3>
                            <p className="text-gray-600 mb-4">{item.dropdown.promotional.subtitle}</p>
                            <div className="space-y-2 mb-4">
                                {item.dropdown.promotional.features.map((feature, index) => (
                                    <p key={index} className="text-sm text-gray-700">
                                        {feature}
                                    </p>
                                ))}
                            </div>
                            <Link
                                onClick={handleLinkClick}
                                to={item.dropdown.promotional.cta.href}
                                className="inline-flex items-center px-4 py-2 bg-green-700 text-white rounded-md hover:bg-black transition-colors duration-200 text-sm font-medium"
                            >
                                {item.dropdown.promotional.cta.text}
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </div>

                        {/* Right columns */}
                        <div className="lg:col-span-2 overflow-x-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                                {item.dropdown.columns.map((column, columnIndex) => (
                                    <div key={columnIndex}>
                                        <div className="text-lg font-semibold text-gray-900 mb-4">
                                            <Link to={column.url} className="hover:text-blue-600" onClick={handleLinkClick}>
                                                {column.title}
                                            </Link>
                                        </div>
                                        <div className="space-y-1">
                                            {column.links.map((link, linkIndex) => (
                                                <Link
                                                    onClick={handleLinkClick}
                                                    key={linkIndex}
                                                    to={link.href}
                                                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-2 px-2 rounded"
                                                >
                                                    {link.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case "simple":
                return (
                    <div className="w-64">
                        <div className="space-y-1">
                            {item.dropdown.links.map((link, linkIndex) => (
                                <Link
                                    key={linkIndex}
                                    to={link.href}
                                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-2 px-3 rounded"
                                    onClick={handleLinkClick}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                )

            case "image-columns":
                return (
                    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-[1180px] mx-auto px-4 md:px-6 lg:px-8">
                        {item.dropdown.columns.map((column, columnIndex) => (
                            <div key={columnIndex} className="text-center">
                                <img
                                    src={column.image || "/placeholder.svg"}
                                    alt={column.title}
                                    className="w-full h-24 object-cover rounded-lg mb-4"
                                />
                                {/* <div className="text-lg font-semibold text-gray-900 mb-4">{column.title}</div> */}
                                {/* <div className="space-y-2">
                                    {column.links.map((link, linkIndex) => (
                                        <Link
                                            key={linkIndex}
                                            to={link.href}
                                            className="text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-2 px-2 rounded group"
                                            onClick={handleLinkClick}
                                        >
                                            <div className="flex flex-col">
                                                <span>{link.name}</span>
                                                {link.metric && (
                                                    <span className="text-xs text-green-600 font-medium flex items-center justify-center mt-1">
                                                        <TrendingUp className="h-3 w-3 mr-1" />
                                                        {link.metric}
                                                    </span>
                                                )}
                                            </div>
                                        </Link>
                                    ))}
                                </div> */}
                            </div>
                        ))}
                    </div>
                )

            default:
                return null
        }
    }

    return (
        <div onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <div className="flex items-center px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer group">
                {item.name}
                <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
            </div>

            <div
                className={`absolute left-0 pt-5 transition-all duration-300 ease-in-out transform 
    ${isHovered ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}`}
            >
                <div className="bg-white shadow-lg border border-gray-200 p-8 w-screen">
                    {renderDropdownContent()}
                </div>
            </div>
        </div>
    )
}
