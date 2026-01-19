// ===== PARAGRAPH SELECTION =====
const para = document.getElementsByClassName('para');

para[0].textContent = "THIS is now updated paragraph";
para[1].style.color = "green";

console.log(para);

// ===== querySelectorAll =====
const para2 = document.querySelectorAll('.para');

para2[0].textContent = "THIS is now updated paragraph";
para2[1].style.color = "green";

para2.forEach((ele) => {
    console.log(ele.textContent);
});

// ===== BUTTON EVENTS =====
const button = document.querySelector('.btn');

function message() {
    alert("You have clicked the button");
}

button.addEventListener('click', message);

// ===== KEYUP EVENT (CORRECT ELEMENT) =====
const input = document.querySelector('.input');

input.addEventListener('keyup', function (event) {
    console.log(event.key);
});
const form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stops page reload

    console.log("Form submitted ");

    alert("Submit event triggered!");
});
// ===== FORM SUBMISSION EVENT =====
<form id="myForm">
    <input type="text" placeholder="Enter name">
    <button type="submit">Submit</button>
</form>
