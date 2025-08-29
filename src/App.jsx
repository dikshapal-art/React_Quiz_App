import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap";
import { question } from "./questions";
import { useState } from "react";
import "./App.css"; 
import Theme from "./Theme";

 const lightstyle = {
    backgroundColor: "white",
    color: "black",
  };

  const darkstyle = {
    backgroundColor: "black",
    color: "white",
  };
 
function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [Isclicked, setIsclicked ] = useState(false)
  const [theme, setTheme] = useState(lightstyle);

 


  const handleOptionClick = (option) => {
    if (!Isclicked){
      if (option === question[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }
      setIsclicked(true)
    }
   
  };

  const handleNext = () => {
    setCurrentQuestion(currentQuestion + 1)
    setIsclicked(false)
  }

  const handleRestart = () => {
     setCurrentQuestion(0)
     setScore(0)
     setIsclicked(false)
  };

  const handlePrev = () =>{
    setCurrentQuestion(currentQuestion - 1)
    setScore(score - 1)
  }

  const handleResult = () => {
    alert(`Your score is ${score} out of ${question.length}`)
  }
  

  return (

    <div className="quiz-container" style={theme}>
      <div className="quiz-card">
        <h1 className="mb-4">Quiz App</h1>
          <Theme 
            themestyle={setTheme}
            lightstyle={lightstyle}
            darkstyle={darkstyle}
          />
        <p className="question">{question[currentQuestion].question}</p>

        <div className="options">
          {question[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className="btn btn-outline-secondary option-btn"
              onClick={() => handleOptionClick(option)}
              disabled = {Isclicked}
            >
              
              {option}
            </button>
          ))}
        </div>

        <h2 className="btn btn-dark mt-3" 
        onClick={handleResult}>Check your score</h2>

        <div className="mt-3">
          <button className="btn btn-success me-2" onClick={handleNext}>Next Question</button>
          <button className="btn btn-info me-2" onClick={handlePrev}>Previous question</button>
          <button className="btn btn-warning" onClick={handleRestart}>Restart</button>
        </div>
      </div>
    </div>
  );
}

export default App;
