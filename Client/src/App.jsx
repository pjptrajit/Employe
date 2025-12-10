import {Routes, Route} from "react-router-dom";
import { Home } from "./pages/Home";
import { Employe } from "./pages/Employe";
import { Header } from "./component/Header";
import EditEmploye from "./pages/EditEmploye";

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employe" element={<Employe />} />
        <Route path="/editEmploye" element={<EditEmploye />} />
      </Routes>
    </div>
  )
}

export default App