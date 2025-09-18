var images = [
    { id: 1, url: "../assets/p1.jpg" },
    { id: 2, url: "../assets/p2.jpg" },
    { id: 3, url: "../assets/p3.jpg" },
    { id: 4, url: "../assets/p4.jpg" },
];
var projects = [
    {
        id: 0,
        title: "Portfolio0",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "React Native"],
        link: "#",
        image: images[0]
    },
    {
        id: 1,
        title: "Portfolio1",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "Node js"],
        link: "#",
        image: images[1]
    },
    {
        id: 2,
        title: "Portfolio2",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "React js"],
        link: "#",
        image: images[2]
    },
    {
        id: 3,
        title: "Portfolio3",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "next js"],
        link: "#",
        image: images[3]
    }
];
var selected = document.getElementById("tech");
var projectList = document.querySelector(".project-list");
var burgerBtn = document.getElementById("burgerBtn");
var drower = document.querySelector(".drower");
// Function to render projects
function renderProjects(projectsToRender) {
    projectList.innerHTML = "";
    projectsToRender.forEach(function (project) {
        var projectCard = document.createElement("div");
        projectCard.classList.add("project-card");
        projectCard.style.backgroundImage = "url(".concat(project.image.url, ")");
        projectCard.innerHTML = "\n      <div class=\"overlay\">\n        <h3>".concat(project.title, "</h3>\n        <p>").concat(project.description, "</p>\n        <span class=\"tech\">").concat(project.techStack.join(" • "), "</span>\n        <a href=\"").concat(project.link, "\" target=\"_blank\">View Project</a>\n      </div>\n    ");
        projectList.appendChild(projectCard);
    });
}
// Initial render of all projects
renderProjects(projects);
// Filter projects on dropdown change
selected.addEventListener("change", function (e) {
    var selectedValue = e.target.value;
    // If "All" is selected, show all projects
    if (selectedValue === "All") {
        renderProjects(projects);
        return;
    }
    var filteredProjects = projects.filter(function (project) {
        return project.techStack.some(function (tech) {
            return tech.toLowerCase() === selectedValue.toLowerCase();
        });
    });
    renderProjects(filteredProjects);
});
/////////////////////////////////////////////
// burgerBtn.addEventListener("click",()=>{
//   drower.style.display="flex"
// })
