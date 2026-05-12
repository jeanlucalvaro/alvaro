
import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

function Activites() {

  const [openModal, setOpenModal] = useState(false);

const [files, setFiles] = useState([]);

  const [activities, setActivities] = useState([
    {
      id: 1,
      date: "07/04",
      cours: "Base de données",
      sequence: "Chapitre 3",
      ressource: "Vidéo",
      type: "Création",
      complexite: "Moyenne",
      heures: "10h",
      statut: "Validé",
    },
  ]);

  const [formData, setFormData] = useState({
    date: "",
    cours: "",
    sequence: "",
    ressource: "",
    type: "",
    complexite: "",
    heures: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newActivity = {
      id: Date.now(),
      ...formData,
      statut: "En attente",
    };

    setActivities([newActivity, ...activities]);

    setFormData({
      date: "",
      cours: "",
      sequence: "",
      ressource: "",
      type: "",
      complexite: "",
      heures: "",
    });

    setOpenModal(false);
  };

  return (
    <DashboardLayout>

      <div className="w-full">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <div>

            <h1 className="text-3xl font-bold text-slate-800">
              📚 Activités pédagogiques
            </h1>

            <p className="text-slate-500 mt-2">
              Gestion des cours et activités enseignant
            </p>

          </div>


        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

          <div className="bg-blue-500 text-white p-5 rounded-2xl shadow-lg">
            <p>Heures validées</p>
            <h2 className="text-3xl font-bold mt-2">42h</h2>
          </div>

          <div className="bg-green-500 text-white p-5 rounded-2xl shadow-lg">
            <p>Heures supp</p>
            <h2 className="text-3xl font-bold mt-2">12h</h2>
          </div>

          <div className="bg-purple-500 text-white p-5 rounded-2xl shadow-lg">
            <p>Total</p>
            <h2 className="text-3xl font-bold mt-2">54h</h2>
          </div>

          <div className="bg-orange-500 text-white p-5 rounded-2xl shadow-lg">
            <p>Paiement</p>
            <h2 className="text-3xl font-bold mt-2">
              1 000 000 F
            </h2>
          </div>

        </div>

        {/* TABLEAU */}
        <div className="bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-2xl font-bold mb-6">
            Mes Activités
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-slate-900 text-white">

                <tr>

                  <th className="p-4">Date</th>
                  <th>Cours</th>
                  <th>Séquence</th>
                  <th>Ressource</th>
                  <th>Type</th>
                  <th>Complexité</th>
                  <th>Heures</th>
                  <th>Statut</th>

                </tr>

              </thead>

              <tbody>

                {activities.map((activity) => (

                  <tr
                    key={activity.id}
                    className="border-b text-center hover:bg-slate-50 transition"
                  >

                    <td className="p-4">
                      {activity.date}
                    </td>

                    <td>{activity.cours}</td>

                    <td>{activity.sequence}</td>

                    <td>{activity.ressource}</td>

                    <td>{activity.type}</td>

                    <td>{activity.complexite}</td>

                    <td>{activity.heures}</td>

                    <td>

                      <span
                        className={`px-4 py-1 rounded-full text-white text-sm ${
                          activity.statut === "Validé"
                            ? "bg-green-500"
                            : "bg-orange-500"
                        }`}
                      >
                        {activity.statut}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* BOUTON */}
          <div className="flex justify-end mt-8">

            <button
              onClick={() => setOpenModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              + Ajouter activité
            </button>

          </div>

        </div>

      </div>

      {/* MODAL */}
      {openModal && (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8 overflow-y-auto max-h-[90vh]">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">

              <h2 className="text-3xl font-bold">
                Ajouter une activité
              </h2>

              <button
                onClick={() => setOpenModal(false)}
                className="text-red-500 text-3xl"
              >
                ✕
              </button>

            </div>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="font-semibold">
                    Date
                  </label>

                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    placeholder="07/05"
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  />
                </div>

                <div>
                  <label className="font-semibold">
                    Cours
                  </label>

                  <input
                    type="text"
                    name="cours"
                    value={formData.cours}
                    onChange={handleChange}
                    placeholder="Base de données"
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="font-semibold">
                    Séquence
                  </label>

                  <input
                    type="text"
                    name="sequence"
                    value={formData.sequence}
                    onChange={handleChange}
                    placeholder="Chapitre 2"
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  />
                </div>

                <div>
                  <label className="font-semibold">
                    Ressource
                  </label>

                  <select
                    name="ressource"
                    value={formData.ressource}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  >
                    <option value="">
                      Choisir
                    </option>

                    <option>
                      Vidéo
                    </option>

                    <option>
                      PDF
                    </option>

                    <option>
                      Quiz
                    </option>
<option>TD</option>
<option>Exercice</option>
                  </select>
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                <div>
                  <label className="font-semibold">
                    Type
                  </label>

                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  >
                    <option value="">
                      Choisir
                    </option>

                    <option>
                      Création
                    </option>

                    <option>
                      Mise à jour
                    </option>

                  </select>
                </div>

                <div>
                  <label className="font-semibold">
                    Complexité
                  </label>

                  <select
                    name="complexite"
                    value={formData.complexite}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  >
                    <option value="">
                      Choisir
                    </option>

                    <option>
                      Faible
                    </option>

                    <option>
                      Moyenne
                    </option>

                    <option>
                      Élevée
                    </option>

                  </select>
                </div>

                <div>
                  <label className="font-semibold">
                    Heures
                  </label>

                  <input
                    type="text"
                    name="heures"
                    value={formData.heures}
                    onChange={handleChange}
                    placeholder="5h"
                    className="w-full border rounded-xl p-4 mt-2"
                    required
                  />
                </div>

              </div>
{/* PARCOURIR DOSSIER */}

<div>

  <label className="font-semibold block mb-3">
    Ressources pédagogiques
  </label>

  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all duration-300">

    <input
      type="file"
      multiple
      webkitdirectory="true"
      directory=""
      id="folderUpload"
      className="hidden"
      onChange={(e) => {

        const selectedFiles = Array.from(e.target.files);

        setFiles(selectedFiles);

      }}
    />

    <label
      htmlFor="folderUpload"
      className="cursor-pointer"
    >

      <div className="text-6xl mb-4">
        📁
      </div>

      <h3 className="text-xl font-bold text-slate-700">
        Parcourir un dossier
      </h3>

      <p className="text-slate-500 mt-2">
        Sélectionnez un dossier contenant vos fichiers pédagogiques
      </p>

    </label>

  </div>

</div>

{/* AFFICHAGE DES FICHIERS */}

{files.length > 0 && (

  <div className="bg-slate-50 rounded-2xl p-5 border">

    <div className="flex justify-between items-center mb-4">

      <h3 className="font-bold text-lg">
        📄 Fichiers sélectionnés
      </h3>

      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
        {files.length} fichiers
      </span>

    </div>

    <div className="max-h-56 overflow-y-auto space-y-3">

      {files.map((file, index) => (

        <div
          key={index}
          className="bg-white rounded-xl p-4 shadow-sm flex justify-between items-center hover:bg-slate-50"
        >

          <div className="flex items-center gap-3">

            <span className="text-2xl">
              📄
            </span>

            <div>

              <p className="font-medium text-slate-700">
                {file.name}
              </p>

              <p className="text-sm text-slate-400">
                {(file.size / 1024).toFixed(1)} KB
              </p>

            </div>

          </div>

        </div>

      ))}

    </div>

  </div>

)}
              <div className="flex justify-end gap-4 pt-4">

                <button
                  type="button"
                  onClick={() => setOpenModal(false)}
                  className="bg-slate-200 hover:bg-slate-300 px-6 py-3 rounded-xl"
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-lg"
                >
                  Enregistrer
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default Activites;