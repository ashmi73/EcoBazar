import { NavLink, Outlet } from "react-router";
import { FaPhoneVolume } from "react-icons/fa6";
import { preCalldata } from "../Utils/Data";
import { navItems } from "../Utils/Data";
import Header from "../component/Header";
import TopBar from "../component/TopBar";
import Subscribe from "../component/Subscribe";
import Footer from "../component/Footer";
import { useEffect, useRef, useState } from "react";

const MainLayOut = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);
  return (
    <div>
      <TopBar />
      <Header />
  <div className="bg-[#333333] border-b-2 border-purple-500">
  <nav className="container mx-auto flex items-center justify-between h-[3rem] px-4 md:px-6">
    <ul className="flex gap-6">
      {navItems.map((item, index) => (
        <li key={index}>
          <NavLink
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "text-white font-semibold"
                : "text-[#999999] hover:text-white"
            }
          >
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>

    <div className="flex items-center gap-2 text-white text-sm md:text-base">
      <FaPhoneVolume className="h-5" />
      <span>{preCalldata.title}</span>
    </div>
  </nav>
</div>



      <main>
        <Outlet />
      </main>
      <Subscribe />
      <Footer />
    </div>
  );
}



export default MainLayOut;