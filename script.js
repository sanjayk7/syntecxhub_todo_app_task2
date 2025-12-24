document.addEventListener("DOMContentLoaded", function () {
    let input = document.querySelector("input");
    let button = document.querySelector("button");
    let todoList = document.querySelector(".todo-list ul");

    button.addEventListener("click", function () {
        if (input.value.trim() !== "") {
            let newList = document.createElement("li");
            let span = document.createElement("span");

            span.innerText = input.value;
            newList.appendChild(span);
            let deleteButton = document.createElement("span");
            deleteButton.innerHTML = `<i class="fa-solid fa-xmark"></i>`; 
            deleteButton.className="delete-btn";
            deleteButton.addEventListener("click", function () {
                todoList.removeChild(newList);
            });

            newList.appendChild(deleteButton);
            todoList.appendChild(newList);

            input.value = ""; // clear input
        }
    });
});
