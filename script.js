function route(e) {
  e.preventDefault();
  window.history.pushState({}, "", e.target.href);
  render();
}

function render() {
  const path = window.location.pathname;
  const app = document.getElementById("app");

  if (path === "/") {
    app.innerHTML = `<div class="card"><h2>Home</h2><p>Welcome</p></div>`;
  }
  else if (path === "/products") {
    app.innerHTML = `<h2>Products</h2><div class="product">Product 1</div>`;
  }
  else if (path === "/about") {
    app.innerHTML = `<div class="card"><h2>About</h2><p>About us</p></div>`;
  }
  else if (path === "/contact") {
    app.innerHTML = `<div class="card"><h2>Contact</h2><p>Contact here</p></div>`;
  }
}

window.onpopstate = render;
render();