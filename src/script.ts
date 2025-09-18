let images: { id: number; url: string }[] = [
    { id: 1, url: "../assets/p1.jpg" }, 
    { id: 2, url: "../assets/p2.jpg" },
    { id: 3, url: "../assets/p3.jpg" },
    { id: 4, url: "../assets/p4.jpg" },
  ];
interface IProjects {
    id: number;
    title: string;
    description: string;
    techStack: string[];
    link: string;
    image: { id: number; url: string };
}
let projects: IProjects[] = [
    {
        id: 0,
        title: "Portfolio0",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "React Native"], 
        link: "#",
        image: images[0]
    } ,
    {
        id: 1,
        title: "Portfolio1",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "Node js"], 
       link: "#",
       image: images[1]
    } ,
    {
        id: 2,
        title: "Portfolio2",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "React js"], 
       link: "#",
       image: images[2]
    } ,
    {
        id: 3,
        title: "Portfolio3",
        description: "This is my portfolio website",
        techStack: ["HTML", "CSS", "next js"], 
       link: "#",
       image: images[3]
    } 
]

const selected = document.getElementById("tech") as HTMLSelectElement;
const projectList = document.querySelector(".project-list") as HTMLElement;
const burgerBtn = document.getElementById("burgerBtn") as HTMLSelectElement;
const drower =document.querySelector(".drower") as HTMLElement;
// Function to render projects
function renderProjects(projectsToRender: IProjects[]) {
  projectList.innerHTML = "";
  projectsToRender.forEach((project: IProjects) => {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");
    projectCard.style.backgroundImage = `url(${project.image.url})`;
    projectCard.innerHTML = `
      <div class="overlay">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <span class="tech">${project.techStack.join(" • ")}</span>
        <a href="${project.link}" target="_blank">View Project</a>
      </div>
    `;
    projectList.appendChild(projectCard);
  });
}

// Initial render of all projects
renderProjects(projects);

// Filter projects on dropdown change
selected.addEventListener("change", (e) => {
  const selectedValue = (e.target as HTMLSelectElement).value;
  
  // If "All" is selected, show all projects
  if (selectedValue === "All") {
    renderProjects(projects);
    return;
  }
  
  const filteredProjects = projects.filter((project) =>
    project.techStack.some(tech => 
      tech.toLowerCase() === selectedValue.toLowerCase())
  );
  
  renderProjects(filteredProjects);
});

/////////////////////////////////////////////
// burgerBtn.addEventListener("click",()=>{
//   drower.style.display="flex"
// })