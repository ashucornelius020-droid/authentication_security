import name from "../functions.js";
const storage = [];
const firstname = document.querySelector('.first-name');
const secondname = document.querySelector('.second-name');
const email = document.querySelector('.email');
const password = document.querySelector('.password');

const months = document.querySelector('.month');
const days = document.getElementById('day');
const years = document.getElementById('year');

const gender = document.querySelectorAll('.gend');


const btnSignUp = document.querySelector('.submit');



// operators

// ! false
// != not equal

// || or
// && and 
// = Assignment operator 
// == comparism operator
// === check 'type'  strongly typed

// if(gender.value == 'male'){
//   const newgender = 'male';
// }
// else{
//   const newgender = 'female';
// }



btnSignUp.addEventListener('click', function () {


  // if(password.value.trim() !== confirmpassword.value.trim()){
  //      alert('password not matched')
  //      return
  // }

  const user = {
    firstname: firstname.value,
    secondname: secondname.value,
    gender: gender.value,
    email: email.value,
    password: password.value,
    month: months.value,
    day: days.value,
    year: years.value,
  }



  storage.push(user);

  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(storage));
  } else {
    const previousValues = JSON.parse(localStorage.getItem('users'));
    const filtedValues = previousValues.filter((userValue) => userValue.email === user.email);

    if (filtedValues.length > 0) {
      alert('email already taken');
    } else {
      previousValues.push(user);
      localStorage.setItem('users', JSON.stringify(previousValues));

    }

    window.location.href = "login.html";


   




  }







});










