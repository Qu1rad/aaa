let isEditMode = false
const formBtn = document.querySelector("button")
const list = document.querySelector("#item-list")
const form = document.querySelector("#item-form")
const input = document.querySelector("#item-input")
const clearBtn = document.querySelector("#clear")
const filter = document.querySelector("#filter")

document.addEventListener("DOMContentLoaded",()=>{
    const items = getItems()
    items.forEach(item=>addItemToDOM(item))
checkUI()
})
// const items = document.getElementsByTagName("li")
form.addEventListener("submit",(e)=>{
    e.preventDefault()                                          
    // console.log(input.value)
    const itemName = input.value

    if(isEditMode){
        const itemToEdit = document.querySelector("li.edit-mode")
        itemToEdit.remove()
        removeItemFromStorage(itemToEdit.innerText)
        isEditMode = false
    }else{
        if(checkIfItemExists(itemName)){
            alert("Товар уже есть")
            return;
        }
    }

    addItemToDOM(itemName)
    
    addItemToStorage(itemName)

    input.value = ""
    checkUI()
})
function addItemToDOM(itemName){
     const li = document.createElement("li") // <li></li>
    // Создаем текстовый узел для вставки в DOM дерево
    const itemNameTextNode = document.createTextNode(itemName)
    // element.appendChild - Положить что-то внутри элемента
    li.appendChild(itemNameTextNode)
    const button = createbutton("remove-item btn-link text-red")
    li.appendChild(button)
    list.appendChild(li)
}
function addItemToStorage(itemName){
   const items = getItems()
    items.push(itemName)
    localStorage.setItem("shop-items",JSON.stringify(items))
}
function getItems(){
     let items;

    if(localStorage.getItem("shop-items")===null){
        items = []
    }else{
        items = JSON.parse(localStorage.getItem("shop-items"))
    }
    return items
}
clearBtn.addEventListener("click",()=>{
    
    if(confirm("Вы уверены что хотите отчистить все?")){
        list.innerHTML = ""
        localStorage.clear()
        isEditMode = false
        checkUI()
    }
})
list.addEventListener("click",(e)=>{
    if(e.target.closest("button.remove-item")){
        removeItem(e.target.closest("li"))  
     
    }else if (e.target.closest("li")){
        setItemToEdit(e.target.closest("li"))
    }

})
function setItemToEdit(item){
    isEditMode = true
    // item.style.color = "green"
    const liItems = document.querySelectorAll("li")
    liItems.forEach(li=>li.classList.remove("edit-mode"))
    item.classList.add("edit-mode")

    input.value = item.innerText
    formBtn.style.backgroundColor = "green"
    formBtn.innerHTML =  `<i class="fa-solid fa-pen"></i> Изменить`
}
function removeItem(item){
    if(confirm(`Вы уверены что хотите удалить ${item.innerText}?`)){
      // e.target.parentElement.parentElement.remove()
       const li = item
       li.remove()
       removeItemFromStorage(item.innerText)
       isEditMode = false
       checkUI()
    }
}
function removeItemFromStorage(itemName){
    let items = getItems()
    items = items.filter(item=>item!==itemName)
    localStorage.setItem("shop-items",JSON.stringify(items))

}
filter.addEventListener("input",(e)=>{
    const text = e.target.value.toLowerCase()
    console.log(text)
    const items = document.querySelectorAll("li")
    items.forEach((li)=>{
        const liText = li.innerText.toLowerCase()
        if(liText.indexOf(text)!==-1){
            li.style.display = "flex"
        }else{
            li.style.display = "none"
        }
    })
})
// Утилитная функция для создания кнопки
function createbutton(classes){
    const button = document.createElement("button")
    // Вставляем классы в атрибут class (<button class="...">)
    button.className= classes
    // Создаем иконку с классами для крестика
    const icon = createIcon("fa-solid fa-xmark")
    // Вставляем иконку внутри кнопки
    button.appendChild(icon) // <button> <i></i></button>
    
    return button
}

// Создай функцию createIcon
function createIcon(classes){
    const icon = document.createElement("i")
    icon.className= classes
    return icon
}
function checkUI(){
    const items = document.querySelectorAll("li")
    console.log(items)
    if(items.length === 0){
        clearBtn.style.display = "none"
        filter.style.display = "none"
    }else{
        clearBtn.style.display = "block"
        filter.style.display = "block"
    }
    
    if(!isEditMode){
        formBtn.style.backgroundColor = "#333333"
    formBtn.innerHTML =  `<i class="fa-solid fa-plus"></i> Добавить`
    }
}
function checkIfItemExists(itemName){
    const items = getItems()
    if(items.includes(itemName)){
        return true

    }else{
        return false
    }
}