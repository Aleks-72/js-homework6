const form = document.forms.signin__form
const signin = document.querySelector('.signin')
const welcome = document.querySelector('.welcome')
const exit = document.querySelector('.exit')

if (localStorage.getItem('user')) {
    signin.classList.remove('signin_active')
    welcome.classList.add('welcome_active')
    exit.classList.add('exit_active')
    exit.addEventListener('click', (e) => {
        e.preventDefault();
        signin.classList.add('signin_active')
        welcome.classList.remove('welcome_active')
        exit.classList.remove('exit_active')
        document.getElementById('user_id').textContent=''
        localStorage.removeItem('user')
    })
    document.getElementById('user_id').textContent=localStorage.getItem('user')
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const xhr = new XMLHttpRequest()
    xhr.addEventListener('readystatechange', () => {
        if (xhr.readyState === xhr.DONE) {
            if ((JSON.parse(xhr.responseText)).success) {
                signin.classList.remove('signin_active')
                welcome.classList.add('welcome_active')
                exit.classList.add('exit_active')
                exit.addEventListener('click', (e) => {
                    e.preventDefault();
                    signin.classList.add('signin_active')
                    welcome.classList.remove('welcome_active')
                    exit.classList.remove('exit_active')
                    document.getElementById('user_id').textContent=''
                    localStorage.removeItem('user')
                })
                document.getElementById('user_id').textContent=(JSON.parse(xhr.responseText)).user_id
                localStorage.setItem('user', (JSON.parse(xhr.responseText)).user_id)
            } else {
                alert('Неверный логин/пароль');
            }
        }
    })

    let formData = new FormData(document.forms.signin__form)
    xhr.open("POST", "https://students.netoservices.ru/nestjs-backend/auth")
    xhr.send(formData)
    form.reset()
})