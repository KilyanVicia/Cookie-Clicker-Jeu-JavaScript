/*creation de variable*/
    let cookiScore = 0
    let variMultiple = false
    let cookiMultipleScore = 0
    let variObjetDivision = [0, 0, 0, 0]
    let variTemporise = false
    let tempGeneratObjet0 , tempGeneratObjet1
    let objet = [0 ,0 ,0 ,0 ,0 ,0 ,0 ,0]
    let Point0 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    cooki = document.getElementById("logo")
    score = document.getElementById("scorecook")
    multix = document.getElementById("score")
    achatPrix = document.getElementsByClassName("prix")
    tbAchat = document.getElementsByClassName("achat")
    circle = document.getElementsByClassName("cercle")
    sonClik = document.getElementById("myaudio")
/***********************************************************/

/*creation des declancheur*/
    tbAchat[0].addEventListener("click" , achat0)
    tbAchat[1].addEventListener("click" , achat1)
    cooki.addEventListener("click" , cookiClick)
/************************************************************/



function cookiClick(){
    sonClik.pause();
    sonClik.currentTime = 0;
    sonClik.play()
    if(cookiMultipleScore < 50){
        cookiScore ++
    }
    else if(cookiMultipleScore < 100){
        cookiScore = cookiScore + 2 
    }
    else if(cookiMultipleScore < 200){
        cookiScore = cookiScore + 3 
    }
    else{
        cookiScore = cookiScore + 4
    }

    if(variMultiple == true){
        cookiMultipleScore ++
        multix.innerHTML = cookiMultipleScore
        clearTimeout(cookiFoisTemps)
    }
    variMultiple = true
    cookiFoisTemps = setTimeout(() => {
        variMultiple = false
        cookiMultipleScore = 0
        multix.innerHTML = cookiMultipleScore
      }, 1000);
}



//Achat d'objet (Bit)
function achat0(){
    if(((cookiScore >= 200 && Point0[0] == 0) || (cookiScore >= 400 && Point0[1] == 0) || (cookiScore >= 600 && Point0[2] == 0) || (cookiScore >= 800 && Point0[3] == 0) || (cookiScore >= 1000 && Point0[4] == 0)) && Point0[4] == 0 && variTemporise == false){
        new Audio("octet.mp3").play();
        this.style.backgroundColor = "#0b410d"
        setTimeout(() => {
            this.style.backgroundColor = ""
        }, 175);
        variObjetDivision[0] ++
        objet[0] = 1000 / variObjetDivision[0]
        variNbCount = 0
        clearInterval (tempGeneratObjet0)
        cdobjet0()
        variTemporise = true
        
        /*Le prxi qui augmente*/ 
            if(cookiScore >= 200 && Point0[0] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "400$"
                    if(variNbCount == 200){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);  
            
            }
            else if (cookiScore >= 400 && Point0[1] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "600$"
                    if(variNbCount == 400){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
            else if (cookiScore >= 600 && Point0[2] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "800$"
                    if(variNbCount == 600){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
            else if (cookiScore >= 800 && Point0[3] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "1000$"
                    if(variNbCount == 800){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
            else if (cookiScore >= 1000 && Point0[4] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "Plein"
                    if(variNbCount == 1000){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
        pointAchat0()
    }
    else{
        this.style.backgroundColor = "red"
    setTimeout(() => {
        this.style.backgroundColor = ""
    }, 175);
    }
}



//Achat d'objet (Octet)
function achat1(){
    if(((cookiScore >= 200 && Point0[5] == 0) || (cookiScore >= 400 && Point0[6] == 0) || (cookiScore >= 600 && Point0[7] == 0) || (cookiScore >= 800 && Point0[8] == 0) || (cookiScore >= 1000 && Point0[9] == 0)) && Point0[9] == 0 && variTemporise == false){
        new Audio("octet.mp3").play();
        this.style.backgroundColor = "#0b410d"
        setTimeout(() => {
            this.style.backgroundColor = ""
        }, 175);
        variObjetDivision[1] ++
        objet[1] = 2000
        variNbCount = 0
        variTemporise = true
        
        /*Le prxi qui augmente*/ 
            if(cookiScore >= 200 && Point0[0] == 0){
                variNbOctet = 8
                cdobjet1()
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "400$"
                    if(variNbCount == 200){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);  
            
            }
            else if (cookiScore >= 400 && Point0[1] == 0){
                variNbOctet = 16
                clearInterval (tempGeneratObjet1)
                cdobjet1()
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "600$"
                    if(variNbCount == 400){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
            else if (cookiScore >= 600 && Point0[2] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "800$"
                    if(variNbCount == 600){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
            else if (cookiScore >= 800 && Point0[3] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "1000$"
                    if(variNbCount == 800){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
            else if (cookiScore >= 1000 && Point0[4] == 0){
                let lintervalance = setInterval(() => {
                    variNbCount ++
                    cookiScore --
                    achatPrix[0].innerHTML = "Plein"
                    if(variNbCount == 1000){
                        clearInterval(lintervalance)
                        console.log("tete")       
                        setTimeout(() => {
                            variTemporise = false
                        } , 1000)          
                    }    
                }, 1);
            }
        pointAchat1()
    }
    else{
        this.style.backgroundColor = "red"
    setTimeout(() => {
        this.style.backgroundColor = ""
    }, 175);
    }
}


function pointAchat0(){
    if(Point0[0] == 0){
        circle[0].style.backgroundColor = "blue"
        Point0[0] = 1
    }
    else if(Point0[1] == 0){
        circle[1].style.backgroundColor = "blue"
        Point0[1] = 1
    }
    else if(Point0[2] == 0){
        circle[2].style.backgroundColor = "blue"
        Point0[2] = 1
    }
    else if(Point0[3] == 0){
        circle[3].style.backgroundColor = "blue"
        Point0[3] = 1
    }
    else if(Point0[4] == 0){
        circle[4].style.backgroundColor = "blue"
        Point0[4] = 1
    }
}

function pointAchat1(){
    if(Point0[5] == 0){
        circle[5].style.backgroundColor = "blue"
        Point0[5] = 1
    }
    else if(Point0[6] == 0){
        circle[6].style.backgroundColor = "blue"
        Point0[6] = 1
    }
    else if(Point0[7] == 0){
        circle[7].style.backgroundColor = "blue"
        Point0[7] = 1
    }
    else if(Point0[8] == 0){
        circle[8].style.backgroundColor = "blue"
        Point0[8] = 1
    }
    else if(Point0[9] == 0){
        circle[9].style.backgroundColor = "blue"
        Point0[9] = 1
    }
}













function cdobjet0() {
    tempGeneratObjet0 = setInterval(() => {
        cookiScore ++
      }, objet[0]);
} 

function cdobjet1(){
    tempGeneratObjet1 = setInterval(() => {
        cookiScore = cookiScore + variNbOctet
      }, objet[1]);
}









window.onload = function() {
    setInterval(() => {
        score.innerHTML = cookiScore
    } , 0)
}