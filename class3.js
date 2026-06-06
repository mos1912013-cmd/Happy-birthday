// الوصول للعناصر
let title = document.getElementById("mainTitle");
let text = document.getElementById("mainText");
let body = document.getElementById("myBody");

// وظائف العنوان h1
function changeH1Color(color) {
    title.style.color = color;
}

let h1Size = 32; // الحجم الافتراضي تقريباً
function changeH1Size(action) {
    if(action === 'up') {
        h1Size += 5;
    } else {
        h1Size -= 5;
    }
    title.style.fontSize = h1Size + "px";
}

// وظائف النص p
function changePColor(color) {
    text.style.color = color;
}

function resetPStyle() {
    text.style.color = "black";
    text.style.fontSize = "16px";
    text.style.fontWeight = "normal";
}

// وظائف الخلفية
function changeBg(bgColor) {
    body.style.backgroundColor = bgColor;
}
