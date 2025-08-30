import FaqToggle from "./components/FaqToggle";
import "./App.css";
const App = () => {
  return (
    <>
      <div className="faq-header">
        <h2>Frequently Asked Questions</h2>
      </div>

      <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",flexWrap:"wrap"}}>
      <FaqToggle />
      <FaqToggle />
      <FaqToggle />
      </div>
    </>
  );
};

export default App;
