import Link from "next/link";
import SearchBar from "./searchbar";
import { Bell, HomeIcon, ShoppingCart } from "lucide-react";
import Logo from "./logo";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center border-b border-gray-200 pb-4">
      {/* Left */}
      <Logo />
      {/* Right */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="">
          <HomeIcon className="size-4 text-gray-600" />
        </Link>

        <Bell className="size-4 text-gray-600" />
        <ShoppingCart className="size-4 text-gray-600" />
        <Link href="/sign-in">Sign In</Link>
      </div>
    </nav>
  );
};

export default Navbar;
