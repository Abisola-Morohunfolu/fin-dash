const Navbar = () => {
  return (
    <aside className="w-64 bg-white py-6 pr-2">
      <nav className="space-y-1">
        {["Dashboard", "Transactions", "Reports", "Settings"].map(
          (item, idx) => (
            <a
              key={idx}
              href="#"
              className={`block px-4 py-2 rounded-[99999px] hover:bg-gray-100 font-medium text-sm ${
                item === "Dashboard" ? "bg-gray-100 font-medium" : ""
              }`}
            >
              {item}
            </a>
          )
        )}
      </nav>
    </aside>
  );
};

export default Navbar;
