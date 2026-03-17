let todos = JSON.parse(localStorage.getItem("list-todo")) || [
{ id: "P01", task: "Nghe nhac", isDone: true },
{ id: "P02", task: "Choi game", isDone: true },
{ id: "P03", task: "Hoc bai", isDone: false },
];

let checkInput = document.getElementById("Text");
let checkBtn = document.querySelector(".add");
let checlUl = document.getElementById("todo-list");

const render = () => {
    checlUl.innerHTML ="";

    todos.forEach((element) => {
        let newLi = document.createElement("li");
        newLi.innerHTML= `${element.task}
        <button class="change">Sửa</button>
        `;
        
        let btn = document.querySelector(".change");
        btn.addEventListener("click", () => {
            update(newLi, element.id);
        });
        
        checlUl.appendChild(newLi);
    });
};

//thêm công việc
const addWork = () => {
    let newObject = {
        id: `P0${todos.length + 1}`,
        task: checkInput.value,
        isDone: false
    };

    todos.push(newObject);

    localStorage.setItem("list-todo", JSON.stringify(todos));
    render();
};

//event của button

checkBtn.addEventListener("click", addWork);

const update = (liElement, id) => {
    let index = todos.findIndex(item => item.id === id);
    if (index === -1) return;

    let oldValue = todos[index].task;

    let input = document.createElement("input"); // ✅ sửa documen
    input.value = oldValue;

    liElement.innerHTML = "";
    liElement.appendChild(input);

    input.focus();

    const save = () => {
        let newValue = input.value.trim();
        if (newValue === "") return;

        todos[index].task = newValue;

        localStorage.setItem("list-todo", JSON.stringify(todos));

        liElement.innerHTML = `
            <span>${newValue}</span>
            <button class="change">Sửa</button>
        `;

        liElement.querySelector(".change")
            .addEventListener("click", () => update(liElement, id));
    };


    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") save();
    });

    input.addEventListener("blur", save);
};

update();
render();