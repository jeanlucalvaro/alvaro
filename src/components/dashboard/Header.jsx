import { Bell } from 'lucide-react'

function Header() {
  return (

    <header className="bg-white h-24 shadow-sm px-8 flex items-center justify-between">

      <div>

        <h1 className="text-3xl font-bold text-slate-800">
          Tableau de bord Enseignant
        </h1>

        <p className="text-slate-500 mt-1">
          Bienvenue sur votre espace pédagogique
        </p>

      </div>

      <div className="flex items-center gap-5">

        <button className="relative bg-slate-100 p-3 rounded-full hover:bg-slate-200 transition">

          <Bell size={22} />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>

        </button>

        <div className="flex items-center gap-3">

          <img
            src="https://i.pravatar.cc/100"
            alt="profil"
            className="w-12 h-12 rounded-full border-2 border-blue-500"
          />

          <div>
            <h3 className="font-bold">
              TAPE SIE
            </h3>

            <p className="text-sm text-slate-500">
              Maître-Assistant
            </p>
          </div>

        </div>

        <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl shadow transition">
          Déconnexion
        </button>

      </div>

    </header>
  )
}

export default Header