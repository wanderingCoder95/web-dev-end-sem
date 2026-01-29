//Display Details
function displayDetails() {
    const name = document.getElementById("name").value;
    const roll = parseInt(document.getElementById("number2").value);

    if( !name || !roll){
        alert('Kindly fill all the details');
        return;
    }

    const output = document.getElementById("output");
    output.innerHTML = `<p>Welcome ${name} Roll:${roll}</p>`
}

//Reverse text
function reverseText() {
    const reversableText = document.getElementById("reversableText").value;
    const output = document.getElementById("output2");
    let newReverse = "";
    for (let i = reversableText.length - 1; i >= 0; i--) {
        newReverse += reversableText[i]
    }
    output.innerHTML = `<p>${newReverse}</p>`
}

//Color Div
const circle = document.getElementById("circularDiv");
const colors = ["red", "green", "blue", "yellow"]
let index = 0
function changeColor() {
    index = (index + 1) % colors.length;
    circle.style.backgroundColor = `${colors[index]}`;
}

//Image Slider
let counter = 0
const imageArray = ["project_cover_image.jpeg", "education.png", "email.jpg", "img.jpg"]
setInterval(() => {
    counter = (counter + 1) % imageArray.length;
    document.getElementById("slide-image").src = imageArray[counter];
}, 1000);//Images change after every 1s
