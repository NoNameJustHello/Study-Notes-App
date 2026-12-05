const body = document.body;
const header = document.getElementById("title");
let index = Number(localStorage.getItem("index") ?? 2);



function newContainer(){
    const container = document.createElement("div");
    container.classList.add("container");
    index += 1 ;
    container.dataset.id = index;
    container.textContent = "Untitled"
    body.append(container);
    localStorage.setItem("addedContainers", index)
    localStorage.setItem("index", index)
    update()
}

function update(){
    document.querySelectorAll(".container").forEach(function (container){
        const id = container.dataset.id;
        const savedName = localStorage.getItem("boxName-" + id) ?? "Untitled";
        if (container.textContent !== savedName){
            container.textContent = savedName
        }
    });
}
body.addEventListener("click", (e) => {
    const container = e.target.closest(".container");
    if (container) window.location.href = 'notebook.html?id=' + container.dataset.id;
});
window.addEventListener("pageshow", () => {
    document.querySelectorAll(".container").forEach(c => c.remove())
    for (let i = 1; i <= index; i++){
        const container = document.createElement("div")
        container.classList.add("container");
        container.dataset.id = i;
        body.append(container)}
    update()
});

async function loadData(params) {
    const response = await fetch ("./data/data.json")
    if (!response.ok){
        th
    }
}



