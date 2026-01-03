import Link from "next/link";
import path from "path";

const NavLink = ({ icon, label , path}) => {
  return (
    <div>
      <li className="hover:bg-gray-500/5 transition-all">
        <Link
          href={path ? path : '/'}
          className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group "
        >
          {icon}
          <span className="ms-3">{label}</span>
        </Link>
      </li>
    </div>
  );
};

export default NavLink;
