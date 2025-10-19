import Header from "./Components/Header.jsx";
import MainContent from "./Components/MainContent.jsx";
import Footer from "./Components/Footer.jsx";

export default function App() {
  return (
    <div className="page">
      <div className="card">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </div>
  );
}
