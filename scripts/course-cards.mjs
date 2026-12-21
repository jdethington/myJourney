// ------------- Web Certificate & Courses -------------------------
import { courses, certificates } from "../data/courses.mjs";
import { projects } from "../data/projects.mjs";

createCourseButton(courses);
createProjectButton(projects);

//  --------------------  Certificate Button Selected ------------------------
const certificateButton = document.querySelector(".cert-card");
certificateButton.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  certificateButton.querySelectorAll("button").forEach((btn) => {
    btn.classList.remove("button-selected");
    btn.setAttribute("aria-pressed", "false");
  });
  button.classList.add("button-selected");
  button.setAttribute("aria-pressed", "true");
});

/*  --------------------  Certificate filters ------------------------ */
const allCourses = document.querySelector("#all");
allCourses.addEventListener("click", () => {
  createCourseButton(courses);
  showCertificate("");
});

const wcpCourses = document.querySelector("#wcp");
wcpCourses.addEventListener("click", () => {
  createCourseButton(
    courses.filter(
      (course) => course.certificate == "Web & Computer Programming",
    ),
  );
  showCertificate("Web & Computer Programming");
});

const wdCourses = document.querySelector("#wd");
wdCourses.addEventListener("click", () => {
  createCourseButton(
    courses.filter((course) => course.certificate == "Web Development"),
  );
  showCertificate("Web Development");
});

const sdCourses = document.querySelector("#sd");
sdCourses.addEventListener("click", () => {
  createCourseButton(
    courses.filter((course) => course.certificate == "Software Development"),
  );
  showCertificate("Software Development");
});

function showCertificate(name) {
  const cert = certificates.find((c) => c.certificate === name);
  document.querySelector("#certInfo").innerHTML = cert
    ? `
        <h3>${cert.certificate} ${cert.completed ? `— completed ${cert.completedDate}` : "— in progress"}</h3>
        ${cert.employment ? `<p><strong>Employment: </strong>${cert.employment}</p>` : ""}
        <div><strong>Outcomes: </strong>
        <ul>${cert.outcome.map((o) => `<li>${o}</li>`).join("")}</ul></div>`
    : "";
}

/* ------------- CREATE A BUTTON FOR EACH COURSE DISPLAYED ----------------- */
function createCourseButton(filteredCourses) {
  document.querySelector("#courses").innerHTML = "";
  let completed = 0;
  let total = 0;
  let remaining = 0;

  filteredCourses.forEach((course) => {
    const courseCard = document.createElement("button");
    total += 1;
    if (course.completed) {
      courseCard.innerHTML = `<strong>&#10004; ${course.subject} ${course.number}</strong><br>${course.title}`;
      completed += 1;
    } else {
      courseCard.innerHTML = `<strong>${course.subject} ${course.number}</strong><br>${course.title}`;
      remaining += 1;
    }
    //  --------------------  add modal ------------------------
    courseCard.addEventListener("click", () => {
      displayCourseDetails(course);
    });
    //  --------------------  add button ------------------------
    document.querySelector("#courses").appendChild(courseCard);
  });
  //  --------------------  add end Summary ------------------------
  const endCert = document.querySelector("#courseSummary");
  endCert.innerHTML = `${completed} completed<br>${remaining} remaining`;
  // endCert.innerHTML = `${completed} completed out of ${total}<br>${remaining} remaining`;
}

/* ------------- CREATE A BUTTON FOR EACH Project DISPLAYED ----------------- */
function createProjectButton(filteredProjects) {
  document.querySelector("#projects").innerHTML = "";

  filteredProjects.forEach((project) => {
    const projectCard = document.createElement("button");
    projectCard.innerHTML = `<strong> ${project.name}</strong>`;
    //  --------------------  add modal ------------------------
    projectCard.addEventListener("click", () => {
      displayProjectDetails(project);
    });
    //  --------------------  add button ------------------------
    document.querySelector("#projects").appendChild(projectCard);
  });
}

/* ---------- MODAL Course Details ---------- */
const courseDetails = document.querySelector("#modal");

function displayCourseDetails(course) {
  courseDetails.innerHTML = "";
  courseDetails.innerHTML = `
    <button id="closeModal">X</button>
    <h2>${course.subject} ${course.number} - ${course.title}</h2>
    <p><strong>Certificate</strong>: ${course.certificate}</p>
    <p><strong>Description</strong>: ${course.description}</p>
    <p><strong>Learning Outcome</strong>:<br>- ${course.learningOutcome.join("<br>- ")}</p>
    <p><strong>Technologies</strong>: ${course.technology.join(", ")}</p>  
    <p><strong>Completed</strong>: ${course.completed ? course.completedDate : "Not completed"}</p>
    `;
  courseDetails.showModal();
  courseDetails
    .querySelector("#closeModal")
    .addEventListener("click", () => courseDetails.close());
}

/* ---------- MODAL Project Details ---------- */
const projectDetails = document.querySelector("#projectModal");

function displayProjectDetails(project) {
  projectDetails.innerHTML = "";
  projectDetails.innerHTML = `
    <button id="closeProjectModal">X</button>
    <h2>${project.name}</h2>    
    <p><strong>Description</strong>: ${project.description}</p>
    <p><strong>GitHub</strong>: <a href="${project.github}" target="_blank" rel="noopener">GitHub repository for ${project.name}</a></p>
   ${project.website.startsWith("http") ? `<p><strong>Website</strong>: <a href="${project.website}" target="_blank" rel="noopener">${project.websiteDescription}</a></p>` : ""}
    `;
  projectDetails.showModal();
  projectDetails
    .querySelector("#closeProjectModal")
    .addEventListener("click", () => {
      projectDetails.close();
    });
}
