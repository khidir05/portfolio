import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdOutlineClose } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";

const navItems = ["home", "about", "experience", "education", "projects", "contact"];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!showMenu) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowMenu(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showMenu]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    setShowMenu(false);

    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }

    const elem = document.getElementById(id);
    if (elem) {
      // Menambahkan offset agar tidak tertutup navbar
      const top = elem.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleLogoClick = () => {
    setShowMenu(false);
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <nav className="w-full shadow-lg backdrop-blur-md h-20 lg:h-[10vh] sticky top-0 z-50 bg-bodyColor/90 px-4 border-b border-gray-800">
        <div className="mx-auto max-w-6xl px-4 lg:px-8 h-full flex items-center justify-between gap-4">
          <motion.button
            type="button"
            onClick={handleLogoClick}
            aria-label="Go to top of homepage"
            className="cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
          >
            <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-12" src="/assets/images/dir.png" alt="logo" />
          </motion.button>
          
          <div className="hidden md:inline-flex items-center gap-4 lg:gap-7">
            <ul className="flex font-mono text-[13px] gap-4 lg:gap-7">
              {navItems.map((id, i) => (
                <li key={id}>
                  <a
                    href={`/#${id}`}
                    onClick={(e) => handleScroll(e, id)}
                    className="text-textLight hover:text-textGreen transition-colors duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen rounded"
                  >
                    <motion.span className="inline-block" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}>
                      <span className="text-textGreen">0{i}.</span> {id.charAt(0).toUpperCase() + id.slice(1)}
                    </motion.span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
                <Link
                  to="/certificates"
                  className={`inline-flex items-center justify-center px-4 py-2.5 rounded font-mono text-[13px] border transition-colors duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen ${
                    location.pathname === "/certificates"
                      ? "bg-textGreen/15 border-textGreen text-textGreen"
                      : "border-textGreen/60 text-textLight hover:border-textGreen hover:text-textGreen hover:bg-textGreen/10"
                  }`}
                >
                  Certificates
                </Link>
              </motion.div>
              {/* Update: Link Resume */}
              <motion.a
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                href="/file/me.pdf"
                download="Resume_Khidir"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded text-textGreen font-mono text-[13px] border border-textGreen hover:bg-textGreen/10 transition-colors duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
              >
                Resume
              </motion.a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowMenu(true)}
            aria-label="Open navigation menu"
            className="md:hidden flex flex-col gap-[6px] cursor-pointer group p-2 min-w-[44px] min-h-[44px] items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
          >
            <span className="w-7 h-[2px] bg-textGreen transition-all group-hover:w-5"></span>
            <span className="w-7 h-[2px] bg-textGreen"></span>
            <span className="w-7 h-[2px] bg-textGreen transition-all group-hover:w-5"></span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {showMenu && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-bodyColor/80 md:hidden backdrop-blur-sm">
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }} className="absolute right-0 top-0 w-[75%] max-w-sm h-full bg-[#112240] flex flex-col items-center p-8 shadow-2xl overflow-y-auto">
              <button
                type="button"
                onClick={() => setShowMenu(false)}
                aria-label="Close navigation menu"
                className="self-end cursor-pointer p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-textGreen"
              >
                <MdOutlineClose className="text-4xl text-textGreen hover:rotate-90 transition-transform duration-300" />
              </button>
              <ul className="flex flex-col gap-7 text-center mt-12">
                {navItems.map((id, i) => (
                  <li key={id}>
                    <a
                      href={`/#${id}`}
                      onClick={(e) => handleScroll(e, id)}
                      className="text-lg font-mono text-textLight hover:text-textGreen transition-colors inline-block py-1"
                    >
                      <span className="text-textGreen block mb-1 text-sm">0{i}.</span> 
                      {id.toUpperCase()}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10 pb-6 flex flex-col gap-3 w-full max-w-[220px]">
                <Link
                  to="/certificates"
                  onClick={() => setShowMenu(false)}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] border border-textGreen/70 rounded text-textLight font-mono hover:text-textGreen hover:border-textGreen hover:bg-textGreen/10 transition-colors"
                >
                  Certificates PDF
                </Link>
                {/* Update: Link Resume Mobile */}
                <a
                  href="/file/me.pdf"
                  download="Resume_Khidir"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setShowMenu(false)}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] border border-textGreen rounded text-textGreen font-mono hover:bg-textGreen/10 transition-colors"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;