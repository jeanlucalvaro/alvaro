import {
  LayoutDashboard,
  BookOpen,
  Clock3,
  Wallet,
  User,
  FolderOpen,
  ClipboardCheck,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import logo from "../../assets/uvci-logo.png";

function Sidebar() {

  const menuItems = [

    {
      name: "Dashboard",
      path: "/",
      icon: <LayoutDashboard size={20} />,
    },

    {
      name: "Activités",
      path: "/activites",
      icon: <BookOpen size={20} />,
    },

    {
      name: "Volume horaire",
      path: "/volume-horaire",
      icon: <Clock3 size={20} />,
    },

    {
      name: "Paiements",
      path: "/paiements",
      icon: <Wallet size={20} />,
    },

    {
      name: "Profil",
      path: "/profil",
      icon: <User size={20} />,
    },


    {
      name: "Évaluations",
      path: "/evaluations",
      icon: <ClipboardCheck size={20} />,
    },

  ];

  return (

    <div className="w-72 min-h-screen bg-slate-900 text-white p-6">

      {/* LOGO */}
      <div className="flex flex-col items-center mb-10">

        <div className="w-24 h-24 rounded-full bg-white p-2 shadow-2xl flex items-center justify-center">

          <img
            src={logo}
            alt="Logo UVCI"
            className="w-full h-full object-contain rounded-full"
          />

        </div>

        <h1 className="text-2xl font-bold mt-4">
          UVCI (UNIVERSITÉ VIRTUELLE DE CÔTE D'IVOIRE)
        </h1>

      </div>

      {/* MENU */}
      <div className="space-y-3">

        {menuItems.map((item, index) => (

          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-4 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "bg-blue-600 shadow-lg"
                  : "hover:bg-slate-800"
              }`
            }
          >

            {item.icon}

            <span>
              {item.name}
            </span>

          </NavLink>

        ))}

      </div>

    </div>

  );
}

export default Sidebar;