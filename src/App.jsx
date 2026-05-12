import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Activites from "./pages/Activites";
import VolumeHoraire from "./pages/VolumeHoraire";
import Paiements from "./pages/Paiements";
import Profil from "./pages/Profil";
import Evaluations from "./pages/Evaluations";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/activites"
          element={<Activites />}
        />

        <Route
          path="/volume-horaire"
          element={<VolumeHoraire />}
        />

        <Route
          path="/paiements"
          element={<Paiements />}
        />

        <Route
          path="/profil"
          element={<Profil />}
        />


        <Route
          path="/evaluations"
          element={<Evaluations />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;