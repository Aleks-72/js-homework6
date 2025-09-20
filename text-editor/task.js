const text = document.getElementById('editor')
const btn_clear=document.getElementById('btn_clear')
if (localStorage.getItem('text')) {
    text.value=localStorage.getItem('text')
}
text.addEventListener('input', () => {
    localStorage.setItem('text', text.value)
})

btn_clear.addEventListener('click', () => {
    text.value=''
    localStorage.removeItem('text')
})