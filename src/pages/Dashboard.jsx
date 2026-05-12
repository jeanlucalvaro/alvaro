import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

import {
  BookOpen,
  Clock3,
  Wallet,
  Bell,
  CalendarDays,
} from "lucide-react";

function Dashboard() {

  const activites = [
    {
      cours: "Base de données",
      date: "07 Mai 2026",
      statut: "Validé",
    },

    {
      cours: "Développement Web",
      date: "08 Mai 2026",
      statut: "En attente",
    },

    {
      cours: "Réseaux",
      date: "09 Mai 2026",
      statut: "Validé",
    },
  ];

  return (

    <DashboardLayout>

      <div className="space-y-8">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">

          <div>

            <h1 className="text-4xl font-bold text-slate-800">
              📊 Tableau de bord
            </h1>

            <p className="text-slate-500 mt-2">
              Bienvenue dans votre espace enseignant
            </p>

          </div>

          <div className="flex items-center gap-4">

            <button className="relative bg-white p-4 rounded-2xl shadow">

              <Bell className="text-slate-700" />

              <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full"></span>

            </button>

            <div className="bg-white px-5 py-3 rounded-2xl shadow flex items-center gap-3">

              <img
                src="https://i.pravatar.cc/100"
                alt="profil"
                className="w-12 h-12 rounded-full"
              />

              <div>

                <h3 className="font-bold text-slate-700">
                  TAPE SIE
                </h3>

                <p className="text-sm text-slate-500">
                  Enseignant
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-blue-500 text-white p-6 rounded-3xl shadow-xl">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-lg">
                  Activités
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  24
                </h2>

              </div>

              <BookOpen size={45} />

            </div>

          </div>

          <div className="bg-green-500 text-white p-6 rounded-3xl shadow-xl">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-lg">
                  Volume horaire
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  42h
                </h2>

              </div>

              <Clock3 size={45} />

            </div>

          </div>

          <div className="bg-purple-500 text-white p-6 rounded-3xl shadow-xl">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-lg">
                  Heures supp
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  12h
                </h2>

              </div>

              <CalendarDays size={45} />

            </div>

          </div>

          <div className="bg-orange-500 text-white p-6 rounded-3xl shadow-xl">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-lg">
                  Paiements
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  1.3M
                </h2>

              </div>

              <Wallet size={45} />

            </div>

          </div>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* ACTIVITES */}
          <div className="xl:col-span-2 bg-white rounded-3xl shadow-xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold text-slate-800">
                Activités récentes
              </h2>

              <Link
  to="/activites"
  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition-all duration-300"
>
  Voir tout
</Link>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-900 text-white">

                  <tr>

                    <th className="p-4">
                      Cours
                    </th>

                    <th>
                      Date
                    </th>

                    <th>
                      Statut
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {activites.map((item, index) => (

                    <tr
                      key={index}
                      className="border-b text-center hover:bg-slate-50 transition"
                    >

                      <td className="p-4">
                        {item.cours}
                      </td>

                      <td>
                        {item.date}
                      </td>

                      <td>

                        <span
                          className={`px-4 py-1 rounded-full text-white text-sm ${
                            item.statut === "Validé"
                              ? "bg-green-500"
                              : "bg-orange-500"
                          }`}
                        >
                          {item.statut}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* SIDEBAR DROITE */}
          <div className="space-y-6">

            {/* PROGRESSION */}
            <div className="bg-white rounded-3xl shadow-xl p-6">

              <h2 className="text-2xl font-bold mb-5 text-slate-800">
                Progression
              </h2>

              <div className="space-y-5">

                <div>

                  <div className="flex justify-between mb-2">

                    <span>
                      Volume annuel
                    </span>

                    <span>
                      75%
                    </span>

                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-4">

                    <div className="bg-blue-500 h-4 rounded-full w-3/4"></div>

                  </div>

                </div>

                <div>

                  <div className="flex justify-between mb-2">

                    <span>
                      Activités validées
                    </span>

                    <span>
                      90%
                    </span>

                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-4">

                    <div className="bg-green-500 h-4 rounded-full w-[90%]"></div>

                  </div>

                </div>

              </div>

            </div>

            {/* CALENDRIER */}
            <div className="bg-white rounded-3xl shadow-xl p-6">

              <h2 className="text-2xl font-bold mb-5 text-slate-800">
                Calendrier
              </h2>

              <div className="space-y-4">

                <div className="bg-slate-100 p-4 rounded-2xl">

                  <p className="font-semibold">
                    Réunion pédagogique
                  </p>

                  <p className="text-sm text-slate-500 mt-1">
                    10 Mai 2026
                  </p>

                </div>

                <div className="bg-slate-100 p-4 rounded-2xl">

                  <p className="font-semibold">
                    Soutenance
                  </p>

                  <p className="text-sm text-slate-500 mt-1">
                    15 Mai 2026
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
}

export default Dashboard;