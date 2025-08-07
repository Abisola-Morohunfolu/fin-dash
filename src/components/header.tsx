import Logo from "../assets/logo.png";
import Menu from "../assets/menu.svg?react";
import Search from "../assets/search.svg?react";
import Grid from "../assets/app-grid.svg?react";
import Avatar from "../assets/profile.png";

const Header = () => {
  return (
    <header className="py-3">
      <div className="flex items-center justify-between mx-auto">
        <div className="flex items-center">
          <button className="p-2 hover:bg-gray-100 rounded">
            <Menu className="w-6 h-6 text-gray-600" />
          </button>

          <div className="">
            <img src={Logo} alt="Fintrack" className="object-contain" />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Search className="w-6 h-6 text-gray-600" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Grid className="w-6 h-6 text-gray-600" />
          </button>

          <button className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 hover:border-gray-300 transition-colors">
            <img
              src={Avatar}
              alt="Profile"
              className="w-full h-full object-contain"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
