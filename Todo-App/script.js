let userItem = document.querySelector("#inputValue");
let addButton = document.querySelector("#btn");
let containerOfList = document.querySelector(".todo-lists-elem");

//getting data from local storage
const gettingLocalStorageList = () => {
    return JSON.parse(localStorage.getItem("key"));//getting items
}

const addTodoListToLocalStorageAfterRemoving = (l) => {
    return localStorage.setItem("key", JSON.stringify(l))
}

let localStorageTodoList = gettingLocalStorageList() || [];

const addTodoList = (e) => {
    e.preventDefault(); // use to handle a default problem of form
    //function running else showing empty array
    if (userItem.value !== "" && !localStorageTodoList.includes(userItem.value)) {
        localStorageTodoList.push(userItem.value.trim());//addding value
        localStorageTodoList = [...new Set(localStorageTodoList)];//making unique value removing double value
        // console.log(localStorageTodoList);
        localStorage.setItem("key", JSON.stringify(localStorageTodoList));//adding array data to local storage


        let items = document.createElement("div");
        containerOfList.append(items);
        items.classList = "main-todo-div"
        items.innerHTML = `<li>${userItem.value}</li> 
    <button class="deleteBtn">Delete</button>`;//smart work
        userItem.value = "";
    }

}


const showTodoList = () => {
    localStorageTodoList.forEach((elem) => {
        let items = document.createElement("div");
        containerOfList.append(items);
        items.classList = "main-todo-div"
        items.innerHTML = `<li>${elem}</li> 
        <button class="deleteBtn">Delete</button>`;//smart work
    });
    }
    
    showTodoList();
    
    const removingItem = (e) => {
        let elemTarget = e.target;
        let siblingElem = elemTarget.previousElementSibling.innerText;
        console.log(siblingElem);

        const parentElement = elemTarget.parentElement;
        

        localStorageTodoList = localStorageTodoList.filter((elemTodo) => {
            return elemTodo !== siblingElem;
        });
        addTodoListToLocalStorageAfterRemoving(localStorageTodoList);
        parentElement.remove();
    };
    
    containerOfList.addEventListener("click", (elem) => {
        elem.preventDefault();
        if(elem.target.classList.contains("deleteBtn")){
        removingItem(elem);
    }
    })

addButton.addEventListener("click", (e) => {
    addTodoList(e);
})

