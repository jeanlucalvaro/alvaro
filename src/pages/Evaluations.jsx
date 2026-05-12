import DashboardLayout from "../layouts/DashboardLayout";

function Evaluations() {

  const evaluations = [

    {
      id: 1,
      cours: "React",
      devoir: 15,
      examen: 10,
      moyenne: 13,
      statut: "Validé",
    },

    {
      id: 2,
      cours: "Base de données",
      devoir: 15,
      examen: 11,
      moyenne: 12.5,
      statut: "En attente",
    },

  ];

  return (

    <DashboardLayout>

      <div>

        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          📝 Évaluations
        </h1>

        <div className="bg-white rounded-2xl shadow p-6 overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-900 text-white">

              <tr>

                <th className="p-4">Cours</th>
                <th>Devoir</th>
                <th>Examen</th>
                <th>Moyenne</th>
                <th>Statut</th>

              </tr>

            </thead>

            <tbody>

              {evaluations.map((item) => (

                <tr
                  key={item.id}
                  className="border-b text-center"
                >

                  <td className="p-4">{item.cours}</td>

                  <td>{item.devoir}</td>

                  <td>{item.examen}</td>

                  <td>{item.moyenne}</td>

                  <td>

                    <span
                      className={`px-4 py-1 rounded-full text-white ${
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

    </DashboardLayout>

  );
}

export default Evaluations;