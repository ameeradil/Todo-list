//There is fourth things I have learned from this project:
// First you should clear the tods before you render them using:  toDoWrapper.innerHTML = ''

// Second: document.querySelector('.button') select only the first button
// So you better use querySelectorAll and loop over this new list

// Third: There is two places to save the Data if you don't want to use database
// a: in Memory ❌ Data disappears on page refresh
// b: in the browser using localStorgae 
// c: in the browser using sessionStorage

// What is the difference between localStorage & sessionStorage?
// localStorage: 🔥 Saves data in the browser permanently (until user clears it)
// sessionStorage: ❌ Data is lost when the tab is closed

// Fourth: to delete something from the list use split array nmethod


// Algorithms & Data Structure :--
//1/ Page show with input and add button
// 2/ Once user write todo and click add button. To do is displayed with Delete button
// 3/ If the user clicked delete button go and get the id of that to do and delete it
// 4/ Button in the very end is for deleting all 



let todos = []

const input = document.querySelector('input')
const addButton = document.querySelector('.add-button')
const container = document.querySelector('.container')

const toDoWrapper = document.createElement('div')

let deleteAllButton = document.createElement('button')
deleteAllButton.innerText = 'Delete All'
deleteAllButton.classList.add('delete-all-button' ,'button')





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
    const deleteButton = document.querySelector('.delete-button') //wrong approach, you are selecting the first one only
    const deleteButtons = document.querySelectorAll('.delete-button')

    
        deleteButtons.forEach((btn, index) => {
            btn.addEventListener('click' , () =>{
                todos.splice(index, 1)
                addButton.click() //rerender the text
            })

        })
    })


    // Delete All button
    deleteAllButton.addEventListener('click', ()=>{
    todos = []
    container.innerHTML = ``
    toDoWrapper.innerHTML = ``
    input.value = ''
}) 




