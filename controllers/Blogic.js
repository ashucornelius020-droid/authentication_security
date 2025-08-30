class AuthControls {
  redirect(auth) {
    if (auth == false) {
      window.location.href = "login.html";
      return;
    }
  }

  addClassList(lists, classlist) {
    lists.forEach((list) => {
      list.classList.add(classlist);
    });
  }

  removeClassList(lists, classlist) {
    lists.forEach((list) => {
      list.classList.remove(classlist);
    });
  }
}

const _authcontrols = new AuthControls();
export default _authcontrols;
