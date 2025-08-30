const btnLogin  = document.querySelector('button')
const email  = document.querySelector('.email')
const password  = document.querySelector('.password');

const users = JSON.parse(localStorage.getItem('users')) || [] ;






 




btnLogin.onclick = function(){
  const usermatch = users.filter(function(user){
    if(user.email === email.value && user.password === password.value){
        return user;
    }
  });


  if(usermatch.length === 0){
    alert("something went wrong");
  }else{
    localStorage.setItem('auth', JSON.stringify(usermatch[0]))
        alert("login successfull");
        setTimeout(() => {
            location.href = 'dashboard.html';
        }, 2000);
  }
}

