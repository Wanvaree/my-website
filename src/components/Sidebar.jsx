import { Link } from "react-router-dom";

export function Sidebar(side) {
  return (
    <aside className="w-1/1 bg-gray-100 p-4">
      <nav className="flex flex-col space-y-3">
        <Link to="/"className="hover:bg-gray-200 p2 rounded" >BMI</Link>
        <Link to="/heightweight"className="hover:bg-gray-200 p2 rounded" >Height Weight</Link>
        <Link to="/age"className="hover:bg-gray-200 p2 rounded" >Age Calculator</Link>
      </nav>
    </aside>
  );
}
