function addTask()
{
    let task = document.getElementById("task");

    let list = document.getElementById("list");

    if(task.value == "")
    {
        alert("Please enter a task."); //Gives pop up
    }

    else
    {
        let item = document.createElement("li");//creates list

        item.innerText = task.value;

        let button = document.createElement("button");

        button.innerText = "Delete";

        button.className = "delete";

        button.onclick = function()
        {
            item.remove();//for deletion purpose of items
        }

        item.appendChild(button);//it is used for the delete button beside the tasks

        list.appendChild(item);

        task.value = "";
    }
}