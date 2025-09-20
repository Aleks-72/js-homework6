const  modal = document.querySelector('.modal')
if (document.cookie==='') {
    modal.classList.add('modal_active')
} else {
    modal.classList.remove('modal_active')
}

function setCookie(name, value) {
    document.cookie = name +'=' +encodeURIComponent(value)
}

function getCookie(name) {
    let pairs=document.cookie.split('; ')
    console.log(pairs)
    let cookie=pairs.find(el => el.startsWith(name+'='))
    return cookie.substr(cookie.length+1)
}

let modalClose = modal.querySelector('.modal__close')
modalClose.addEventListener('click', () => {
    modal.classList.remove('modal_active');
    setCookie('modal', true);
    console.log(document.cookie)
})