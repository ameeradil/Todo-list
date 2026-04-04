//Read the code, fix the delete button issue


// Algorithms & Data Structure :--
//1/ Page show with input and add button
// 2/ Once user write todo and click add button. To do is displayed with Delete button
// 3/ Button in the very end is for deleting all 



let todos = []

const input = document.querySelector('input')
const addButton = document.querySelector('.add-button')
const container = document.querySelector('.container')

const toDoWrapper = document.createElement('div')

let deleteAllButton = document.createElement('button')
deleteAllButton.innerText = 'Delete All'
deleteAllButton.classList.add('delete-button' ,'button')





addButton.addEventListener('click', () =>{
const newId = todos.length + 1
    todos.push({
        id: newId,
        todo: input.value
})
    toDoWrapper.innerHTML = '' //This step is essential so whenver you add todo it wouldn't repeat itself
    todos.forEach(el => {
    toDoWrapper.innerHTML += `<div class="flex-container">
            <p>${el.todo}</p>
            <button class="button delete-button">Delete</button>
        </div>`
    


    container.appendChild(toDoWrapper)
    
    container.appendChild(deleteAllButton)
    input.value = ''
    })

    

    





    // Delete Button
    const deleteButton = document.querySelector('.delete-button')

    deleteButton.addEventListener('click', ()=>{
        console.log('he')
    })


    // Delete All button
    deleteAllButton.addEventListener('click', ()=>{
    todos = []
    container.innerHTML = ``
    input.value = ''
}) 
})



