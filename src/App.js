import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Routes from "./routes/Routes";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes />
      <Footer />
    </div>
  );
}

export default App;
