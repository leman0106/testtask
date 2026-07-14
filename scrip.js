const themeButton = document.getElementById("themeButton");
const addProjectButton = document.getElementById("addProjectButton");
const projectList = document.getElementById("projectList");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

addProjectButton.addEventListener("click", function () {
    const projectName = prompt("Nhập tên dự án:");

    if (projectName === null || projectName.trim() === "") {
        return;
    }

    const newProject = document.createElement("div");
    newProject.className = "project-card";

    newProject.innerHTML = `
        <h3>${projectName}</h3>
        <p>Dự án mới vừa được thêm vào giao diện.</p>
        <span>Đang thực hiện</span>
    `;

    projectList.appendChild(newProject);
});