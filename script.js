let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function save() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
    let c = document.getElementById("category").value;
    let a = document.getElementById("amount").value;

    if(c && a) {
        expenses.push({
            category: c,
            amount: parseFloat(a),
            angle: Math.random()*360
        });

        save();
        render();
    }
}

function render() {
    let list = document.getElementById("list");
    let total = 0;
    list.innerHTML = "";

    expenses.forEach((e, i) => {
        total += e.amount;

        let li = document.createElement("li");
        li.innerHTML = `${e.category} - ₹${e.amount}`;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

let canvas = document.getElementById("orbitCanvas");
let ctx = canvas.getContext("2d");

function draw() {
    ctx.clearRect(0,0,400,400);

    ctx.beginPath();
    ctx.arc(200,200,20,0,2*Math.PI);
    ctx.fillStyle="yellow";
    ctx.fill();

    expenses.forEach(e=>{
        let r = 60 + e.amount*0.3;
        let x = 200 + r*Math.cos(e.angle);
        let y = 200 + r*Math.sin(e.angle);

        ctx.beginPath();
        ctx.arc(x,y,8,0,2*Math.PI);
        ctx.fillStyle="cyan";
        ctx.fill();

        e.angle += 0.02;
    });

    requestAnimationFrame(draw);
}

render();
draw();