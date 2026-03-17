let todos = JSON.parse(localStorage.getItem("todos")) || [];
let dad = document.getElementById("todo-list");

const reload = () => {

    dad.innerHTML = "";

    todos = JSON.parse(localStorage.getItem("todos")) || [];

    if (todos.length > 0) {

        todos.forEach((todo, index) => {

            let li = document.createElement("li");

            let checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = todo.done;

            if (todo.done) {
                li.style.textDecoration = "line-through";
                li.style.color = "#888";
            }

            checkbox.addEventListener("change", () => {

                todos[index].done = checkbox.checked;

                localStorage.setItem("todos", JSON.stringify(todos));

                reload();

            });

            li.appendChild(checkbox);
            li.append(` Công việc: ${todo.text}`);

            dad.appendChild(li);

        });

    } else {

        let li = document.createElement("li");
        li.innerHTML = "Hiện tại chưa thấy công việc nào được hiện hành";
        dad.appendChild(li);

    }
}

reload();

document.querySelector(".add").addEventListener("click", () => {

    let inputValue = document.getElementById("Text").value;

    if (inputValue.trim() === "") return;

    let newObject = {
        text: inputValue,
        done: false
    };

    todos.push(newObject);

    localStorage.setItem("todos", JSON.stringify(todos));

    reload();

});

window.addEventListener("load", reload);