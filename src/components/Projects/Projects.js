import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/project1.PNG";
import chatify from "../../Assets/Projects/project2.webp";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/project3.PNG";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Tag samurai"
              description="Permudah pengelolaan Aset Perusahaan Anda, dengan 3 Produk Unggulan Tag Samurai seperti Fixed Asset Management, Supply Asset Management dan Inventory Management. teknologi multiservice dooker dan monggo db sebagai database"
             
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="MegaPutra Sistem"
              description="Program yang dibuat dengan standar iso ntuk menunjang kegiatan semua user dari hulu ke hilir TEknologi yang di gunakan Nodejs sebagai backend dan reactjs sebagai frontend"
             
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Website Barber"
              description="Web untuk keperluan barbershop dengan reactjs "
            
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
