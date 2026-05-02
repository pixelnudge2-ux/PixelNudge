import { Link } from "react-router-dom";
import logopixel from "../assets/logopixel.jpg";
const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between">
      <Link to="/" className="flex items-center">
  <img
    src={logopixel}
    alt="Pixel Nudge Logo"
    className="h-10 w-auto object-contain scale-125 origin-left"
  />
</Link>

      <ul className="flex gap-6">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/solutions">Solutions</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/quote">Get Quote</Link></li>
        <li>
          <Link className="bg-primary text-white px-4 py-2 rounded">
            Get Quote
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;