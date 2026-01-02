import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Chevy Tafsir Alamsyach </span>
            from <span className="purple"> Garut, Indonesia.</span>
          <br />
          I started my journey in programming at the age of 16.
          <br />
          I have always been passionate about how lines of code can shape innovation and bring creative ideas to life.
          <br /><br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Hiking
            </li>
            <li className="about-activity">
              <ImPointRight /> Writer Novel
            </li>
            <li className="about-activity">
              <ImPointRight /> Music
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Programming is an art form in the age of digital expression"{" "}
          </p>
          <footer className="blockquote-footer">Chevy</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
