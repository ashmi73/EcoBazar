
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Filter from "./Filter"


const ShopBanner = () => {
    return (
        <>
            <section>
                <div className="w-full h-[7.5rem] relative">
                    {/* Rotated background image */}
                    <div className="absolute inset-0 w-full h-full">
                        <div className="bg-banner bg-left object-cover w-full h-full rotate-180" />
                    </div>
                    {/* Breadcrumb Text */}
                    <div className="absolute top-1/2 left-10 transform -translate-y-1/2 z-10 flex items-center space-x-2 text-sm">
                        <Link to="/" className="text-gray-300 hover:text-white flex items-center">
                            <Home className="w-5 h-5" />
                        </Link>
                        <span className="text-gray-300">{'>'}</span>
                        <Link to="/categories" className="text-gray-300 hover:text-white">
                            Categories
                        </Link>
                        <span className="text-gray-300">{'>'}</span>
                        <span className="text-green-500">Vegetables</span>
                    </div>
                </div>
            </section>
            <Filter />
        </>
    )
}

export default ShopBanner