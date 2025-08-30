import _authcontrols from "./Blogic.js";

const authenticated = JSON.parse(localStorage.getItem("auth")) || false;

// animations static animations
const icons_xl = document.querySelectorAll(".icons_xl");
const tabs = document.querySelectorAll(".tabs");
const logout = document.querySelector('.logout');


logout.addEventListener('click', function () {
  localStorage.removeItem('auth');
  _authcontrols.redirect(false);
})

for (let index = 0; index < tabs.length; index++) {
  const tab = tabs[index];
  tab.addEventListener("click", () => {
    const tabcontrol = tab.querySelector(".tab_control");
    const allcontrols = document.querySelectorAll('.tab_control');
    _authcontrols.addClassList(allcontrols, 'hidden')
    tabcontrol.classList.remove("hidden");
  });
}

icons_xl.forEach((icon, index, icons) => {
  icon.onclick = () => {
    _authcontrols.removeClassList(tabs, "active_tab");
    icon.classList.add("active_tab");
  };
});

if (authenticated == false) {
  window.location.href = "login.html";
} else {
  const userName = document.querySelector(".user_name");
  userName.textContent = ", " + authenticated.firstname;

  const user_names = document.querySelector(".user_names");
  user_names.textContent = authenticated.firstname + " " + authenticated.secondname;

  // const h2 = document.querySelector('h2');
  // h2.textContent = authenticated.email;

  //   const signOut = document.querySelector("button");

  //   signOut.onclick = function () {
  //     localStorage.removeItem("auth");
  //     window.location.href = "login.html";
  //   };
}
