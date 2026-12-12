// EDIT THIS FILE to personalise the website. Replace the sample stories and quiz answers.
const memories = [
  {icon:"✉", title:"The beginning", text:"I remember Yash Kumar coming up to you during the freshers night, and asking you to dance with him. I hated that guy, but didn't know you that much. But for some reason, when he asked you to dance with him, I felt a rage building inside me. But fortunately you turned him down, and he went away. And I felt good, even though you were not my baby back then. But maybe our souls were connected through a previous life."},
  {icon:"☾", title:"The silly us", text:"You came to college, just a few days after the freshers party, and felt a bit cold. And I grabbed my raggy jacket from my room for you, and stupidly explained to you how I have been wearing that for so many days. Clearly, I didn't know how to impress a girl. But it made you smile, and all worked out for the best."},
  {icon:"♡", title:"The little things", text:"We started talking, spending time together, sharing memories with each other. And somewhere in between, I started falling in love with your side look, the thing you do with a little smile on your beautiful face. I found it cute and innocent, and it just made me feel something I still can't explain. But it made me want to keep you close to me forever"},
  {icon:"✧", title:"Through the miles", text:"It was supposed to be a simple little prank. But I lost it completely and broke in front of you. Those days were an emotional roller-coaster for me. And that incident just poked it, and I cried for so long in your arms. A stupid thing to say, but it was the best cry I ever had. I still remember my wet face in your overcoat, and you holding my head tightly ."},
  {icon:"∞", title:"We went long distance", text:"College ended, and we forced to live away from each other. We started meeting less and less, from daily to once in 15 days, to once a month, to now, when we meet only a couple times a year. I had always assumed that the long-distance relationship was not for me, because I have never been able to keep touch with people I stopped with physically with. I have lost touch with almost all relatives and friends. But you changed that for me. And I can confidently say, that even if I find someday that I will never be able to meet you, I would still choose to love you till my last day."},
  {icon:"♡♡", title:"And today", text:"And now we have made it official to our parents. Its only a first step towards a forever after, but we are so much ahead where we have come from. The beginning of our relationship was tough, the journey tested us, but all that made us stronger to finish the rest of it the way we want it."}
];

// Personalise these questions and answers. Set correct to the exact answer index (starting at 0).
const quiz = [
  {q:"Where did I see you first on the freshers day", a:["At the big lecture hall","At the mess","At the canteen", "At the hostel"], correct:1, note:"That one day. Who knew? ♡"},
  {q:"Which of these sounds most like us?", a:["Being serious all the time","Making our own little world out of ordinary moments","Teasing each other"], correct:1, note:"Our own little world, always."},
  {q:"If I could revisit one thing, what would I choose?", a:["That first day we met","The first date we went on","The time you said yes to me", "Our first kiss"], correct:0, note:"I'd go back and meet you all over again, but won't change a thing."}
];

document.getElementById("beginBtn").addEventListener("click",()=>document.getElementById("story").scrollIntoView({behavior:"smooth"}));

const modal=document.getElementById("memoryModal");
document.querySelectorAll("[data-memory]").forEach(card=>card.addEventListener("click",()=>{
  const item=memories[Number(card.dataset.memory)];
  document.getElementById("modalCount").textContent=`MEMORY ${String(Number(card.dataset.memory)+1).padStart(2,"0")}`;
  document.getElementById("modalIcon").textContent=item.icon;
  document.getElementById("modalTitle").textContent=item.title;
  document.getElementById("modalText").textContent=item.text;
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
}));
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
document.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

let qIndex=0,score=0,answered=false;
const questionText=document.getElementById("questionText"), answers=document.getElementById("answers"), feedback=document.getElementById("quizFeedback"), next=document.getElementById("nextQuestion");
function renderQuestion(){
  answered=false;const item=quiz[qIndex];
  document.getElementById("quizProgress").textContent=`QUESTION ${qIndex+1} OF ${quiz.length}`;
  document.getElementById("quizScore").textContent=`${score} correct`;
  questionText.textContent=item.q;feedback.textContent="Choose your answer, let's see what you remember.";
  answers.innerHTML="";next.disabled=true;next.textContent=qIndex===quiz.length-1?"See our result →":"Next question →";
  item.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=answer;b.addEventListener("click",()=>{
    if(answered)return;answered=true;const right=i===item.correct;
    if(right){score++;b.classList.add("correct");feedback.textContent=item.note}
    else{b.classList.add("wrong");answers.children[item.correct].classList.add("correct");feedback.textContent="Close! The correct answer is highlighted. Don't worry baby, Our memories are safe with me. ♡"}
    [...answers.children].forEach(x=>x.disabled=true);
    document.getElementById("quizScore").textContent=`${score} correct`;next.disabled=false;
  });answers.appendChild(b)});
}
next.addEventListener("click",()=>{if(!answered)return;if(qIndex<quiz.length-1){qIndex++;renderQuestion()}else{questionText.textContent=`You got ${score} out of ${quiz.length}!`;answers.innerHTML="";feedback.textContent="But the best part is that we're still making new memories. ♡";next.textContent="Start again ↻";next.disabled=false;next.onclick=()=>{qIndex=0;score=0;next.onclick=null;renderQuestion()}}});
renderQuestion();

document.getElementById("surpriseBtn").addEventListener("click",()=>{
  document.getElementById("surpriseMessage").hidden=false;
  document.getElementById("surpriseBtn").textContent="A little promise, just for you ♡";
  document.getElementById("surpriseMessage").scrollIntoView({behavior:"smooth",block:"center"});
});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
