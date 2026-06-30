// ======================================
// LẤY CÁC THÀNH PHẦN
// ======================================

const loginPage = document.getElementById("loginPage");
const giftPage = document.getElementById("giftPage");
const letterPage = document.getElementById("letterPage");
const cakePage = document.getElementById("cakePage");
const finishPage = document.getElementById("finishPage");
const endPage = document.getElementById("endPage");

const letterContent = document.getElementById("letterContent");
const typing = document.getElementById("typing");


// ======================================
// MẬT KHẨU
// ======================================

const PASSWORD = "0207";   // <-- Đổi mật khẩu tại đây


// ======================================
// KIỂM TRA MẬT KHẨU
// ======================================

function checkPassword(){

    const pass = document.getElementById("password").value.trim();

    if(pass === PASSWORD){

        loginPage.classList.remove("active");

        giftPage.classList.add("active");

    }else{

        document.getElementById("error").innerHTML =
        "❌ Sai mật khẩu rồi nè ❤️";

    }

}


// ======================================
// MỞ HỘP QUÀ
// ======================================

function openGift(){

    const lid = document.querySelector(".lid");

    lid.style.transform =
    "translateY(-70px) rotate(-15deg)";

    setTimeout(()=>{

        giftPage.classList.remove("active");

        letterPage.classList.add("active");

    },1000);

}


// ======================================
// NỘI DUNG THƯ
// ======================================

const message = `

Happy Birthday Trúc ❤️

Hôm nay là một ngày thật đặc biệt.

Anh chỉ mong em luôn vui vẻ,
luôn mạnh khỏe,
luôn gặp thật nhiều may mắn.

Mong rằng tuổi mới
sẽ mang đến cho em
thật nhiều tiếng cười.

Cảm ơn em
đã dành thời gian
xem món quà nhỏ này.

Hy vọng em sẽ luôn hạnh phúc.

❤️ Happy Birthday ❤️

`;
// ======================================
// MỞ PHONG THƯ
// ======================================

function openLetter(){

    document.querySelector(".letter").style.display="none";

    letterContent.style.display="block";

    typing.innerHTML="";

    typeWriter();

}


// ======================================
// HIỆU ỨNG ĐÁNH CHỮ
// ======================================

let index = 0;

let typingSpeed = 35;

function typeWriter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, typingSpeed);

    }

}


// ======================================
// CHUYỂN SANG BÁNH SINH NHẬT
// ======================================

function showCake(){

    letterPage.classList.remove("active");

    cakePage.classList.add("active");

}


// ======================================
// THỔI NẾN
// ======================================

document.addEventListener("DOMContentLoaded",()=>{

    const flame = document.getElementById("flame");

    if(flame){

        flame.addEventListener("click",blowCandle);

    }

});


// ======================================
// CHUẨN BỊ ĐIỀU ƯỚC
// ======================================

const wishText = document.getElementById("wishText");
// ======================================
// THỔI NẾN
// ======================================

function blowCandle(){

    const flame = document.getElementById("flame");

    // Tắt ngọn lửa
    flame.style.display = "none";

    // Hiện lời nhắn
    wishText.innerHTML =
    "✨ Điều ước của Trúc đang được gửi đến những vì sao...";

    // Tạo trái tim
    createHearts();

    // Sau 3 giây chuyển trang
    setTimeout(() => {

        cakePage.classList.remove("active");

        finishPage.classList.add("active");

        createConfetti();

    },3000);

}


// ======================================
// PHÁO HOA
// ======================================

function createConfetti(){

    for(let i=0;i<120;i++){

        const confetti=document.createElement("div");

        confetti.innerHTML=["🎉","✨","🎊","⭐"][Math.floor(Math.random()*4)];

        confetti.style.position="fixed";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.top="-30px";

        confetti.style.fontSize=(18+Math.random()*18)+"px";

        confetti.style.pointerEvents="none";

        confetti.style.animation="fall 5s linear";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },5000);

    }

}


// ======================================
// TRÁI TIM BAY
// ======================================

function createHearts(){

    const timer=setInterval(()=>{

        const heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";

        heart.style.left=Math.random()*100+"vw";

        heart.style.bottom="-20px";

        heart.style.fontSize=(18+Math.random()*18)+"px";

        heart.style.pointerEvents="none";

        heart.style.animation="heartFly 5s linear";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },5000);

    },250);

    setTimeout(()=>{

        clearInterval(timer);

    },3000);

}


// ======================================
// TRANG KẾT
// ======================================

function finishMessage(){

    finishPage.classList.remove("active");

    endPage.classList.add("active");

}


// ======================================
// ANIMATION CSS
// ======================================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(0) rotate(0deg);

opacity:1;

}

100%{

transform:translateY(110vh) rotate(720deg);

opacity:0;

}

}

@keyframes heartFly{

0%{

transform:translateY(0) scale(1);

opacity:1;

}

100%{

transform:translateY(-110vh) scale(1.6);

opacity:0;

}

}

`;

document.head.appendChild(style);


// ======================================
// ENTER CŨNG MỞ ĐƯỢC MẬT KHẨU
// ======================================

document.getElementById("password").addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        checkPassword();

    }

});


// ======================================
// HOÀN THÀNH
// ======================================

console.log("🎂 Happy Birthday Website Loaded!");