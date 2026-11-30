import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Inicio from "./pages/Inicio";
import Seguimiento from "./pages/Seguimiento";
import Login from "./pages/Login";
import Despacho from "./pages/Despacho";
import Reparto from "./pages/Reparto";
import Admin from "./pages/Admin";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/seguimiento" element={<Seguimiento />} />
        <Route path="/login" element={<Login />} />
        <Route path="/despacho" element={<Despacho />} />
        <Route path="/reparto" element={<Reparto />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;