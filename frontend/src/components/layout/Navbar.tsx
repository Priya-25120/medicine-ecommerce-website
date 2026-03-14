import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Plus,
  LogIn,
} from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { SignInButton } from "@/components/ui/signin.tsx";
import { cn } from "@/lib/utils.ts";
import { useCart } from "@/components/providers/cart.tsx";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function CartBadge() {
  const { totalItems } = useCart();
  if (!totalItems) return null;
  return (
    <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none px-1">
      {totalItems > 99 ? "99+" : totalItems}
    </span>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    // Check login status from localStorage
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/shop?q=${encodeURIComponent(search.trim())}`);
      setSearch("");
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#0d7377] text-white text-center text-xs py-2 px-4">
        <span className="font-medium">
          Free shipping on orders over $50 | Licensed US Pharmacy | 24/7 Customer Support{" "}
          <a href="tel:1-800-HEALTH" className="underline font-semibold">
            1-800-HEALTH
          </a>
        </span>
      </div>

      {/* Main Navbar */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-[#eef5f3]/95 backdrop-blur-sm border-b border-[#0d7377]/10 transition-shadow duration-200",
          scrolled ? "shadow-md" : "shadow-sm"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="flex items-center justify-center w-9 h-9 bg-primary rounded-lg">
                <Plus className="w-5 h-5 text-white" strokeWidth={3} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-bold text-[#0d7377] tracking-tight">
                  HealthMeds
                </span>
                <span className="text-[10px] font-semibold text-gray-600 tracking-widest uppercase">
                  USA
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    location.pathname === link.href
                      ? "text-primary bg-secondary"
                      : "text-foreground/70 hover:text-primary hover:bg-secondary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Search Bar (desktop) */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-sm items-center"
            >
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search medicines, vitamins..."
                  autoComplete="off"
                  className="pl-9 pr-3 h-10 text-sm bg-[#eef5f3] border-0 rounded-lg focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary placeholder:text-gray-500"
                />
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              {/* Cart */}
              <Link to="/cart">
                <Button
                  size="icon"
                  className="relative bg-transparent hover:bg-secondary text-foreground shadow-none"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <CartBadge />
                </Button>
              </Link>

              {/* Auth */}
              <Link to="/account">
                <Button size="icon" className="relative bg-transparent hover:bg-secondary text-foreground shadow-none">
                  <User className="w-5 h-5" />
                </Button>
              </Link>
              {!isLoggedIn && (
                <Link to="/account" className="hidden sm:block">
                  <Button variant="ghost" className="text-foreground hover:text-primary gap-2">
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </Button>
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <Button
                size="icon"
                className="lg:hidden bg-transparent hover:bg-secondary text-foreground shadow-none"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t bg-white overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                {/* Mobile Search */}
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search medicines..."
                    autoComplete="off"
                    className="pl-9 h-10 bg-[#eef5f3] border-0 rounded-lg text-sm focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary placeholder:text-gray-500"
                  />
                </form>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={cn(
                        "px-3 py-2.5 text-sm font-medium rounded-md transition-colors",
                        location.pathname === link.href
                          ? "text-primary bg-secondary"
                          : "text-foreground/70 hover:text-primary hover:bg-secondary"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="pt-2">
                  <SignInButton />
                </div>

                <div className="flex gap-2 pt-2">
                  <Link to="/account" className="flex-1">
                    <Button size="sm" className="w-full">
                      <User className="w-4 h-4 mr-2" />
                      My Account
                    </Button>
                  </Link>
                  <Link to="/cart">
                    <Button size="sm" variant="ghost" className="gap-1">
                      <ShoppingCart className="w-4 h-4" />
                      Cart
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
