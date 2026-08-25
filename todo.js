// READYSTATECHANGE
document.addEventListener("readystatechange",(event) =>{
    if(event.target.readyState === "complete")
    {
        console.log("completed");
        initApp();
    }
})
const initApp = () =>
{
    const newTask   = document.getElementById("newtask");
    const addBtn    = document.getElementById("addbtn");
    const taskList  = document.getElementById("tasklist");
    

    addBtn.addEventListener("click",function(){
         
        const taskText = newTask.value.trim();
        if(taskText === "")
        {
            alert("Please enter a task");
            return;
        }
        
        
        const newList = document.createElement("li");
        newList.innerHTML = `<input type ="checkbox"> 
                             <span>${taskText}</span> 
                             <button class="deleteBtn">🗑️</button>`;

        const checkbox =newList.querySelector('input[type="checkbox"]');
        const text =newList.querySelector("span");

        checkbox.addEventListener("change", function(){
            if(checkbox.checked){
                text.style.textDecoration = "line-through";
            }
            else{
                text.style.textDecoration = "none";
            }
        });


        taskList.appendChild(newList);
        newTask.value="";

    });
    
    taskList.addEventListener("click", (event) =>{
        if(event.target.classList.contains("deleteBtn")){
            event.target.parentElement.remove();
        }
    });
    
    
}
