const KECSKE="kepek/kecske2.png";
const KAPOSZTA="kepek/kaposzta.png";
const FARKAS="kepek/farkas.png";

const BALLISTA=[KECSKE, FARKAS];
const CSONAKLISTA=[];
const JOBBLISTA=[KAPOSZTA];
let irany=true /*true - a csónak a bal oldalon van, false - a csónak a jobb oldalon van*/
/*megfogom a html elemeket*/
const BALPARTELEM=document.querySelector("#bal p");
const JOBBPARTELEM=document.querySelector("#jobb p");
const CSONAKELEM=document.querySelector("#csonak");
const BALGOMB=document.querySelector(".balra");
const JOBBGOMB=document.querySelector(".jobbra");

BALGOMB.addEventListener("click", function(){
    irany=true;
    CSONAKELEM.stlye.backgroundPosition = "left";
    CSONAKELEM.style.justifyContent="left";

})

JOBBGOMB.addEventListener("click", function(){
    irany=false;
    CSONAKELEM.stlye.
})

function megjelenit(lista=[], szuloElem="", hely=""){
    let htmlSzoveg="";
    for (let index = 0; index < lista.length; index++) {
        htmlSzoveg+= `<img src="${lista[index]}" alt="" id="${hely}_${index}"></img>`;
        
    }
    console.log(htmlSzoveg);
    
    szuloElem.innerHTML=htmlSzoveg;
        
}

function init(){
megjelenit(CSONAKLISTA, CSONAKELEM, "cs");
megjelenit(BALLISTA, BALPARTELEM, "b");
megjelenit(JOBBLISTA, JOBBPARTELEM, "j");
esemenykezelok()}

init()

function esemenykezelok(){
    const KEPELEMEK=document.querySelectorAll("img");
    console.log(KEPELEMEK)
    for (let index = 0; index < KEPELEMEK.length; index++) {
        KEPELEMEK[index].addEventListener("click", function(event){
            console.log(event.target.id);
            let hely=event.target.id.split("_")[0];
            let i=event.target.id.split("_")[1];
            console.log(hely, 1);
            switch (hely) {
                case "b":
                    CSONAKLISTA.push(BALLISTA[i]);
                    BALLISTA.splice(i, 1);
                    break;
                case "cs":
                    if (irany) {
                    JOBBLISTA.push(CSONAKLISTA[i]);
                    CSONAKLISTA.splice(i, 1);
                    }else{
                    CSONAKLISTA.push(JOBBLISTA[i]);
                    JOBBLISTA.splice(i, 1);
                    }

                default:
                    break;
            }
            init()
        })
        
    }
        
    }
