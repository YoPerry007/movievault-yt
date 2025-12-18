import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Movies', path: '/movies' },
        { name: 'TV Shows', path: '/tv' },
        { name: 'Suggested', path: '/suggested' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-mv-black/95 backdrop-blur-sm' : 'bg-transparent'}`}>
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-mv-red font-bold text-3xl tracking-tighter hover:scale-105 transition-transform">
                    MovieVaul<span className="text-white">t</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-medium transition-colors hover:text-mv-red ${location.pathname === link.path ? 'text-white' : 'text-gray-300'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Search & Mobile Toggle */}
                <div className="flex items-center space-x-4">
                    <Link to="/search" className="text-gray-300 hover:text-white transition-colors">
                        <Search size={24} />
                    </Link>
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-mv-black absolute w-full p-4 flex flex-col space-y-4 border-b border-mv-gray">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-gray-300 hover:text-white hover:pl-2 transition-all block"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
