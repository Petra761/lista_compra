let input = document.getElementById("newItemInput")
const btnAgregar = document.getElementById("addItemBtn")

const lista =document.getElementById("itemsList")

btnAgregar.addEventListener('click', () => {
    let item = document.createElement('li')
    item.textContent = input.value
    item.value = ''
    let btnEliminar = document.createElement('button')
    btnEliminar.textContent = 'X'
    let btnTachar = document.createElement('button')
    btnTachar.textContent = './'

    item.appendChild(btnTachar)
    item.appendChild(btnEliminar)
    lista.appendChild(item)

    btnTachar.addEventListener("click", () => {
        item.style.textDecoration = 'line-through'
    })

    btnEliminar.addEventListener("click", () => {
        item.remove()
    })
})