
$(document).ready(function () {

    $(".out").click(function (val) {

        val.preventDefault();
       

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("email");

        window.location.href = "index.html";

    });

});
