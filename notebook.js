
const id = new URLSearchParams(window.location.search).get("id");
const input = document.getElementById("title");
input.value = localStorage.getItem("boxName-" + id) ?? "Untitled"

input.addEventListener("keydown", (e)=>{
    if (e.key==="Enter") {
        input.blur()
        localStorage.setItem('boxName-' + id, input.value)
        console.log(localStorage.getItem("boxName-" +id))
        window.location.href = "index.html"
    }
    })

let obj = {
    "id" : id,
    "title" : input.value,
    "cards" : [{
            "front" : "TEst",
            "back" : "UNT"
        },
        {
            "front" : "Tube",
            "back" : "bullet"        }]
}

console.log(obj.id)
