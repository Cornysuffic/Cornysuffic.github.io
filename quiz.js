
function generateQuestion() {
     let a, b, step = 0 

     a= Math.floor(Math.random()*7)-3;
     b= Math.floor(Math.random()*7)-3;

     const c= a*b;
     const d = a+b;

     const question = `y = x^2 ${d > 0? "+" + d+"x":d<0? d+"x": ""} ${c > 0? "+" + c :c<0? c:""}`;

     katex.render(question,
    document.getElementById("question"),
    {
        displayMode: true
    }
);
}

function checkAnswer() {
    let user_answer = String(document.getElementById("answer").value);

    const answer = `y=${a>0? "(x+" + a + ")":a<0? "(x"+ a+")": ""}${b>0? "(x+" + a + ")":b<0? "(x"+ b+")": ""}`
    if (
        (answer === user_answer)
    ){
        document.getElementById("feedback").textContent = "Correct!";
    } else {
        document.getElementById("feedback").textContent = `Incorrect.`;
    }
}

generateQuestion();

