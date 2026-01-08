const desktop = document.querySelector(".desktop");
const startBtn = document.querySelector("#startBtn");
const startMenu = document.querySelector(".start-menu");
const contextMenu = document.querySelector(".context-menu");

const icons = document.querySelectorAll(".desktop-icon");
const folderIcon = document.querySelector("#folderIcon");
const recycleIcon = document.querySelector("#recycleIcon");

const folderWindow = document.querySelector(".window");
const closeFolder = document.querySelector(".close-folder");

/* START MENU */
startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startMenu.classList.toggle("show");
});

desktop.addEventListener("click", () => {
    startMenu.classList.remove("show");
    contextMenu.style.display = "none";
});

/* RIGHT CLICK */
desktop.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    contextMenu.style.display = "block";
    contextMenu.style.left = e.clientX + "px";
    contextMenu.style.top = e.clientY + "px";
    startMenu.classList.remove("show");
});

/* CONTEXT MENU ACTIONS */
contextMenu.addEventListener("click", (e) => {
    if (e.target.innerText === "Refresh") {
        location.reload();
    }
    if (e.target.innerText === "Customize") {
        alert("Customize clicked");
    }
    contextMenu.style.display = "none";
});

/* ICON SELECTION */
icons.forEach(icon => {
    icon.addEventListener("click", (e) => {
        e.stopPropagation();
        icons.forEach(i => i.classList.remove("active"));
        icon.classList.add("active");
    });
});

/* FOLDER OPEN / CLOSE */
folderIcon.addEventListener("dblclick", () => {
    folderWindow.style.display = "block";
});

closeFolder.addEventListener("click", () => {
    folderWindow.style.display = "none";
});
