// document.querySelector(".menu-toggle").addEventListener("click", function () {
//   document.querySelector(".menu").classList.toggle("active");
// });
function acceptCookies() {
      localStorage.setItem('cookiesAccepted', 'true');
      document.getElementById('cookie-banner').style.display = 'none';
    }

    window.onload = function () {
      if (!localStorage.getItem('cookiesAccepted')) {
        document.getElementById('cookie-banner').style.display = 'block';
      }
    }