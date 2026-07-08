import { Routes, Route } from "react-router-dom";

import Signup from "./components/Signup";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import AddMedicine from "./components/AddMedicine";
import MedicineList from "./components/MedicineList";

function App() {

  const loggedInUser = localStorage.getItem("loggedInUser");

  return (
    <div>

      {loggedInUser && <Navbar />}

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/add" element={<AddMedicine />} />

        <Route path="/medicines" element={<MedicineList />} />

      </Routes>

    </div>
  );
}

export default App;