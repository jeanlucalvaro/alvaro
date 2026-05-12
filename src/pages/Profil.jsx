import DashboardLayout from "../layouts/DashboardLayout";

function Profil() {

  return (

    <DashboardLayout>

      <div className="space-y-6">

        <h1 className="text-3xl font-bold text-slate-800">
          👤 Profil Enseignant
        </h1>

        <div className="bg-white rounded-2xl shadow p-6">

          <div className="flex items-center gap-6">

            <img
              src="https://i.pravatar.cc/150"
              alt="profil"
              className="w-28 h-28 rounded-full border-4 border-blue-500"
            />

            <div className="space-y-2">

              <p><strong>Nom :</strong> TAPE SIE</p>

              <p><strong>Statut :</strong> Permanent</p>

              <p><strong>Email :</strong> tapesie@uvci.edu.ci</p>

              <p><strong>Téléphone :</strong> +225 07 22 21 40 67</p>

              <p><strong>Département :</strong> Informatique</p>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
}

export default Profil;