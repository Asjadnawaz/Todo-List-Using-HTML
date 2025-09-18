let addButton = document.getElementById('button');
let inputElement = document.getElementById('input');
const containner = document.getElementById('list-container');

addButton.addEventListener('click', () => {
    const box = document.createElement('div');
    box.className = 'box';
    box.innerHTML = `
        <div class="flex gap-9 rounded-2xl items-center bg-orange-700 py-2 px-3">
        <h1 class="font-semibold text-white">${inputElement.value}</h1>
        <button class="bg-red-700 hover:bg-red-800  cursor-pointer p-2 font-semibold rounded-xl text-white text-sm shadow-sm shadow-white remove">Remove</button>
        </div>
    
    `
    if(inputElement.value){
    containner.appendChild(box);
    } else {
        alert('Please Enter a Value to add')
    }

  
})


containner.addEventListener('click', (e) => {
   if (e.target.classList[8]){
        e.target.closest('.box').remove();
   }
})