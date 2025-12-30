import "./App.css";
import { Route, Routes } from "react-router-dom";
// Attraction components
import CreateAttraction from "./components/Attraction/CreateAttraction";
import EditAttraction from "./components/Attraction/EditAttraction";
import ListAttraction from "./components/Attraction/ListAttraction";
import ViewAttraction from "./components/Attraction/ViewAttraction";
// Common & Layout
import Header from "./components/Common/Header";
import Footer from "./components/Common/Footer";
import Home from "./components/Layout/Home";

function App() {
  return (
    <div className="App">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/edit-attraction/:id" element={<EditAttraction />} />
          <Route path="/view-attraction/:id" element={<ViewAttraction />} />
          <Route path="/create-attraction" element={<CreateAttraction />} />
          <Route path="/list-attraction" element={<ListAttraction />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;