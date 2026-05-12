import DashboardLayout from "../layouts/DashboardLayout";

import jsPDF from "jspdf";

import * as XLSX from "xlsx";

import { saveAs } from "file-saver";

function Paiements() {

  // TELECHARGEMENT PDF
  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "RÉCAPITULATIF DES PAIEMENTS",
      20,
      20
    );

    doc.setFontSize(13);

    doc.text(
      "Nom : TAPE SIE",
      20,
      45
    );

    doc.text(
      "Département : Informatique",
      20,
      55
    );

    doc.text(
      "Heures validées : 42h",
      20,
      75
    );

    doc.text(
      "Heures supplémentaires : 12h",
      20,
      85
    );

    doc.text(
      "Total heures : 54h",
      20,
      95
    );

    doc.text(
      "Montant total : 1 000 000 FCFA",
      20,
      115
    );

    doc.text(
      "Merci pour votre travail.",
      20,
      145
    );

    doc.save(
      "recapitulatif-paiement.pdf"
    );

  };

  // TELECHARGEMENT EXCEL
  const downloadExcel = () => {

    const data = [

      {
        Nom: "TAPE SIE",

        Departement: "Informatique",

        Heures_Validees: "42h",

        Heures_Supplementaires: "12h",

        Total_Heures: "54h",

        Montant: "1 000 000 FCFA",
      },

    ];

    const worksheet =
      XLSX.utils.json_to_sheet(data);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Paiements"
    );

    const excelBuffer = XLSX.write(
      workbook,
      {
        bookType: "xlsx",
        type: "array",
      }
    );

    const fileData = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
      }
    );

    saveAs(
      fileData,
      "recapitulatif-paiement.xlsx"
    );

  };

  return (

    <DashboardLayout>

      <div className="w-full space-y-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>

            <h1 className="text-3xl font-bold text-slate-800">
              💰 Paiements
            </h1>

            <p className="text-slate-500 mt-2">
              Gestion des paiements et téléchargements
            </p>

          </div>

          <div className="flex gap-4">

            {/* PDF */}
            <button
              onClick={downloadPDF}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-2xl shadow-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Télécharger PDF
            </button>

            {/* EXCEL */}
            <button
              onClick={downloadExcel}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl shadow-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              Télécharger Excel
            </button>

          </div>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-blue-500 text-white p-6 rounded-3xl shadow-xl">

            <p className="text-lg">
              Heures validées
            </p>

            <h2 className="text-4xl font-bold mt-3">
              42h
            </h2>

          </div>

          <div className="bg-purple-500 text-white p-6 rounded-3xl shadow-xl">

            <p className="text-lg">
              Heures supplémentaires
            </p>

            <h2 className="text-4xl font-bold mt-3">
              12h
            </h2>

          </div>

          <div className="bg-orange-500 text-white p-6 rounded-3xl shadow-xl">

            <p className="text-lg">
              Montant total
            </p>

            <h2 className="text-4xl font-bold mt-3">
              1 000 000 FCFA
            </h2>

          </div>

        </div>

        {/* DETAILS */}
        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-2xl font-bold text-slate-800 mb-8">
            📄 Détails du paiement
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between border-b pb-4">

              <span className="text-slate-600">
                Enseignant
              </span>

              <strong>
                TAPE SIE
              </strong>

            </div>

            <div className="flex justify-between border-b pb-4">

              <span className="text-slate-600">
                Département
              </span>

              <strong>
                Informatique
              </strong>

            </div>

            <div className="flex justify-between border-b pb-4">

              <span className="text-slate-600">
                Heures validées
              </span>

              <strong>
                42h
              </strong>

            </div>

            <div className="flex justify-between border-b pb-4">

              <span className="text-slate-600">
                Heures supplémentaires
              </span>

              <strong>
                12h
              </strong>

            </div>

            <div className="flex justify-between border-b pb-4">

              <span className="text-slate-600">
                Total heures
              </span>

              <strong>
                54h
              </strong>

            </div>

            <div className="flex justify-between pt-4">

              <span className="text-2xl font-bold text-slate-800">
                Total à payer
              </span>

              <strong className="text-3xl text-green-600">
                1 000 000 FCFA
              </strong>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );
}

export default Paiements;