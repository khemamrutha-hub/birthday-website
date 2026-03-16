let step = 1;

let steps = [
"Ready for the birthday adventure? 😎",
"Smile right now 😁",
"Remember our funniest moment 😂",
"Think about your favorite food 🍕",
"Do a small dance 💃",
"Say I am awesome and not a shyboyyy 😎",
"Guess who made this website? 😏",
"It’s your amazing cousin!",
"blink your eyes 5 times",
"Halfway there 🎉",
"Best memory this year?",
"Send a selfie no cheating😜",
"pinch your cheekssss",
"Almost there!",
"3 steps left!, (tell what makes you happy)",
"2 steps left!, (tell me one secret that you havn't told",
"Get ready...",
"Last step...",
"🎉 HAPPY 19th BIRTHDAY!!! 🎂"
];

let backgrounds = [
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxj2VqDJ01opPqx0Mj4VV8cR2Yt1j2MpRUag&s",
"https://img.freepik.com/free-vector/stay-home-prevent-coronavirus_1308-42491.jpg?semt=ais_hybrid&w=740&q=80",
"https://t4.ftcdn.net/jpg/01/02/92/45/360_F_102924592_wIe2EY3j3cYxTDWI8SlfqjA9HN2f0qOm.jpg",
"https://img.freepik.com/free-vector/hand-drawn-panda-pattern_23-2150617070.jpg?semt=ais_hybrid&w=740&q=80",
"https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/202210/aa959aa3d8790d3a44f7f20f16adfa01.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxj2VqDJ01opPqx0Mj4VV8cR2Yt1j2MpRUag&s",
"https://img.freepik.com/free-vector/stay-home-prevent-coronavirus_1308-42491.jpg?semt=ais_hybrid&w=740&q=80",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdp925EcQHTq6zWc_QnOxvlRo1kvHgIsmNfQ&s",
"https://i.fbcd.co/products/resized/resized-750-500/shy-cartoon-panda-preview-1-64dfb02d06fadc28b38e91e2aef40d7f5f17ded213904828d3070b2d62cc3079.jpg",
"https://img.freepik.com/free-vector/hand-drawn-panda-pattern_23-2150617070.jpg?semt=ais_hybrid&w=740&q=80",
"https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/202210/aa959aa3d8790d3a44f7f20f16adfa01.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxj2VqDJ01opPqx0Mj4VV8cR2Yt1j2MpRUag&s",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdp925EcQHTq6zWc_QnOxvlRo1kvHgIsmNfQ&s",
"https://i.fbcd.co/products/resized/resized-750-500/shy-cartoon-panda-preview-1-64dfb02d06fadc28b38e91e2aef40d7f5f17ded213904828d3070b2d62cc3079.jpg",
"https://img.freepik.com/free-vector/hand-drawn-panda-pattern_23-2150617070.jpg?semt=ais_hybrid&w=740&q=80",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxj2VqDJ01opPqx0Mj4VV8cR2Yt1j2MpRUag&s",
"https://img.freepik.com/free-vector/stay-home-prevent-coronavirus_1308-42491.jpg?semt=ais_hybrid&w=740&q=80",
"https://t4.ftcdn.net/jpg/01/02/92/45/360_F_102924592_wIe2EY3j3cYxTDWI8SlfqjA9HN2f0qOm.jpg",
"https://t3.ftcdn.net/jpg/02/09/76/06/360_F_209760617_u3SUOcA0AnYRzonwJy98CAWdpSC24zgp.jpg"
];

function nextStep(){

if(step < 19){

document.getElementById("stepTitle").innerText = "Step " + (step+1);
document.getElementById("stepText").innerText = steps[step];

document.body.style.backgroundImage = `url(${backgrounds[step]})`;

step++;

}

}