import { Toaster } from "react-hot-toast";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { PartyProvider } from "./context/PartyContext";
import Assistant from "./pages/Assistant";
import Expenses from "./pages/Expenses";
import Games from "./pages/Games";
import Home from "./pages/Home";
import Memory from "./pages/Memory";

function App() {
  return (
    <PartyProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/games" element={<Games />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/assistant" element={<Assistant />} />
              <Route path="/memory" element={<Memory />} />
            </Routes>
          </Layout>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.2)",
              },
            }}
          />
        </div>
      </Router>
    </PartyProvider>
  );
}

export default App;
