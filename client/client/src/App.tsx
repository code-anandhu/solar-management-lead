import {

  BrowserRouter,
  Routes,
  Route,

} from "react-router-dom";

import Dashboard from "./pages/Dashboard";

import Leads from "./pages/Leads";

import AddLead from "./pages/AddLead";

import EditLead from "./pages/EditLead";

import ViewLead from "./pages/ViewLead";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/leads"
          element={<Leads />}
        />

        <Route
          path="/add"
          element={<AddLead />}
        />


        <Route
          path="/view/:id"
          element={<ViewLead />}
        />

        <Route
          path="/edit/:id"
          element={<EditLead />}
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;