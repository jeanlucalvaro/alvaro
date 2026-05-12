import DashboardLayout from '../layouts/DashboardLayout'

function VolumeHoraire() {

  return (

    <DashboardLayout>

      <div className="space-y-6">

        {/* HEADER */}
        <div className="bg-white rounded-3xl shadow-sm p-8">

          <h1 className="text-3xl font-bold">
            Volume horaire
          </h1>

          <p className="text-slate-500 mt-2">
            Suivi des heures d’enseignement effectuées
          </p>

        </div>

        {/* CARTES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-blue-500 text-white p-6 rounded-3xl shadow-lg">

            <p className="text-lg">
              Heures prévues
            </p>

            <h2 className="text-4xl font-bold mt-3">
              120h
            </h2>

          </div>

          <div className="bg-green-500 text-white p-6 rounded-3xl shadow-lg">

            <p className="text-lg">
              Heures effectuées
            </p>

            <h2 className="text-4xl font-bold mt-3">
              98h
            </h2>

          </div>

          <div className="bg-orange-500 text-white p-6 rounded-3xl shadow-lg">

            <p className="text-lg">
              Heures restantes
            </p>

            <h2 className="text-4xl font-bold mt-3">
              22h
            </h2>

          </div>

        </div>

        {/* BARRE PROGRESSION */}
        <div className="bg-white rounded-3xl shadow-sm p-8">

          <div className="flex justify-between mb-4">

            <h2 className="text-2xl font-bold">
              Progression annuelle
            </h2>

            <span className="font-bold text-blue-600">
              82%
            </span>

          </div>

          <div className="w-full bg-slate-200 rounded-full h-5">

            <div className="bg-blue-600 h-5 rounded-full w-[82%]"></div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  )
}

export default VolumeHoraire