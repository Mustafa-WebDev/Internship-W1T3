import { useState } from "react";
import "./FaqToggle.css";

const FaqToggle = () => {
  const [isOpen, setIsOpen] = useState(false);

  console.log(isOpen);
  return (
    <div className="faq-container">
      <div
        style={{
          maxWidth: "100%",
          backgroundColor: "lightgrey",
          display: "flex",
          alignItems:"center",
          margin: "5px",
          justifyContent: "space-between",
        }}
      >
        <h3 style={{ padding: "5px" }}>How does this toggle work?</h3>
        <button
        style={{width:"50px",height:"50px",background:"none",border:"0"}}
          onClick={() => {
            setIsOpen((prevState) => !prevState);
          }}
        >
         {isOpen ? <i className="fas fa-arrow-up"></i> : <i className="fas fa-arrow-down"></i>}
        </button>
      </div>
      {isOpen && (
        <div className={`slide-toggle ${isOpen ? "open" : ""}`}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti quibusdam ipsum illo debitis placeat voluptates dolorem ea impedit, nemo quia.
        </div>
      )}
    </div>
  );
};

export default FaqToggle;
