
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

    return { a, b };
}

function checkAnswer(a, b) {
    let answ1 = String(document.getElementById("answer1").value);
    let answ2 = String(document.getElementById("answer2").value);

    const answer1 = `y=${a>0? "x+" + a:a<0? "x"+ a: ""}`;
    const answer2 = `y=${b>0? "x+" + b:b<0? "x"+ b: ""}`;
    if (
        (answer1 === answ1 && answer2 === answ2) || (answer1 === answ2 && answer2 === answ1)
    ){
        document.getElementById("feedback").textContent = "Correct!";
    } else {
        document.getElementById("feedback").textContent = `Incorrect.`;
    }
}

const { a, b } = generateQuestion();

