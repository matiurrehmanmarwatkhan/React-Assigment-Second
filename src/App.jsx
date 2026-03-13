import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  // Devloper First
  const name = "Mati Ur Rehman";
  const experience = 2;
  const skill = ["HTML", "CSS", "JavaScript", "ReactJs"];
  // Developer Second
  const name2 = "Daniyal Khan";
  const experience2 = 4;
  const skill2 = ["HTML", "Bootstrap", "JavaScript", "TailwindCSS"];
  // Developer Third
  const name3 = "Shahid Khan";
  const experience3 = 1;
  const skill3 = ["Canva", "Figma", "PhotoShop", "Adob"];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div className="developerProfile">
        <div className="developerImage">
          <img src="../public/mati.jpeg" alt="Mati Ur Rehman Profile" />
        </div>
        <div className="developerIntro">
          <h1>Name : {name}</h1>
          <p>I'm Front-end Develpor Also a MERN stack learner</p>
          <p>Experience : {experience} year</p>
          <ul className="developerSkill">
            <li style={{ backgroundColor: "#007bff" }}> {skill[0]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill[1]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill[2]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill[3]} </li>
          </ul>
        </div>
        <button className="btn">Contact me</button>
      </div>
      <div className="developerProfile">
        <div className="developerImage">
          <img src="../public/dani.jpeg" alt="Daniyal Profile" />
        </div>
        <div className="developerIntro">
          <h1>Name : {name2}</h1>
          <p>I'm Front-end Develpor Also a MERN stack learner</p>
          <p>Experience : {experience2} year</p>
          <ul className="developerSkill">
            <li style={{ backgroundColor: "#007bff" }}> {skill2[0]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill2[1]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill2[2]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill2[3]} </li>
          </ul>
        </div>
        <button className="btn">Contact me</button>
      </div>
      <div className="developerProfile">
        <div className="developerImage">
          <img src="../public/shahid.jpeg" alt="shahid profile" />
        </div>
        <div className="developerIntro">
          <h1>Name : {name3}</h1>
          <p>I'm Front-end Develpor Also a MERN stack learner</p>
          <p>Experience : {experience3} year</p>
          <ul className="developerSkill">
            <li style={{ backgroundColor: "#007bff" }}> {skill3[0]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill3[1]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill3[2]} </li>
            <li style={{ backgroundColor: "#007bff" }}> {skill3[3]} </li>
          </ul>
        </div>
        <button className="btn">Contact me</button>
      </div>
    </div>
  );
}

export default App;
