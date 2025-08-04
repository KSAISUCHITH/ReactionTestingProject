
var start= new Date().getTime();

function randomcolor(){
    var letters='0123456789ABCDEF'
    var contt='#'
    for(var i=0;i<6;i++){
        contt+=letters[Math.floor(Math.random()*16)]
    }
    return contt;
}
function moveit()
{
    var left;
    var top;
    var wh3;
    left=(Math.random())*300;
    top=(Math.random())*300;
    wh3=(Math.random()*400)+100;
    document.getElementById("square").style.left= left+"px";
    document.getElementById("square").style.top = top+"px";
    document.getElementById("square").style.width = wh3+"px";
    document.getElementById("square").style.height = wh3+"px";
    document.getElementById("square").style.height = wh3+"px";
    document.getElementById("square").style.display="block";
    document.getElementById("square").style.backgroundColor=randomcolor();
    start= new Date().getTime();
}

moveit();
document.getElementById("square").onclick = ()=>{
    document.getElementById("square").style.display="none";
    var end= new Date().getTime();
    var time= (end-start)/1000;
    alert(time+" seconds");
    moveit();
}



