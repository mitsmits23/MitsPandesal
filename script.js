function startInquiry() {
    let email = prompt("Please enter your email so we can contact you:");
    if (email) {
        alert("Success! We will send our price list to: " + email);
    }
}

// Simple scroll effect for the navbar
window.onscroll = function() {
    let nav = document.querySelector(".glass-nav");
    if (window.pageYOffset > 50) {
        nav.style.padding = "10px 10%";
        nav.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
    } else {
        nav.style.padding = "20px 10%";
        nav.style.boxShadow = "none";
    }
};