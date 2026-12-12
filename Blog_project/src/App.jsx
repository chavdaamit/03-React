import MainRoutes from "./routes/MainRoutes";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar />

      <main className="container my-4 flex-grow-1">
        <MainRoutes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
