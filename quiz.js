let a, b, step = 0

function generateQuestion() {
     a= Math.floor(Math.random()*7)-3;
     b= Math.floor(Math.random()*7)-3;

     const c= a*b;
     const d = a+b;

     const question = `x^2 + ${d}x + ${c}`;

     katex.render(question,
    document.getElementById("question"),
    {
        displayMode: true
    }
);
}



