let text = document.querySelector(".entry");
let insertButton = document.querySelector(".btn-enter");
let clearButton = document.querySelector(".btn-clear");
let editButton = document.querySelector(".btn-edit");
let list = document.querySelector(".list");

let arrayList = [];

function renderList() {
    list.innerHTML = "";

    arrayList.forEach(todo => {
        const listItem = document.createElement("li");
        listItem.textContent = todo;
        list.appendChild(listItem);
    });
}

insertButton.addEventListener("click", function(){
    const todo = text.value.trim();
    if (!todo) return;

    arrayList.push(todo);
    renderList();
    text.value = "";
})
clearButton.addEventListener("click", function(){
    arrayList = [];
    renderList();
})
list.addEventListener('mouseover', (event) => {
    if (event.target.tagName === 'LI') {
        event.target.style.color = 'red';
    }
})
list.addEventListener('mouseout', (event) => {
    if (event.target.tagName === 'LI') {
        event.target.style.color = 'black';
    }
})
