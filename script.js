const container = document.getElementById("container");

// Create grid
function createGrid(size) {
    container.innerHTML = ""; // clear old grid

    const squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        const div = document.createElement("div");
        div.classList.add("square");

        div.style.width = `${squareSize}px`;
        div.style.height = `${squareSize}px`;

        // Hover effect
        div.addEventListener("mouseover", () => {
            div.style.backgroundColor = "black";
        });

        container.appendChild(div);
    }
}

// Change grid size
function changeGrid() {
    let size = prompt("Enter number of squares per side (max 100):");

    if (size > 100) {
        alert("Max is 100!");
        return;
    }

    createGrid(size);
}

// Default grid
createGrid(16);