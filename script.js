const recherche_de_variete = document.getElementById("recherche");
recherche_de_variete.onchange = function(){
    const varite_choici = recherche_de_variete.value;
    if(varite_choici == "Poivron rouge en forme de cœur"){
        document.getElementById("red_poivron").scrollIntoView({ behavior: "smooth" });
    }
    else if(varite_choici == "Poivron jaune charnu et côtelé"){
        document.getElementById("yello_poivon").scrollIntoView({ behavior: "smooth" });
    }
    else if(varite_choici == "Poivron orange long et conique"){
        document.getElementById("orange_poivron").scrollIntoView({ behavior: "smooth" });
    }
    else if(varite_choici == "Poivron jaune allongé et charnu"){
        document.getElementById("yello_alonge_poivron").scrollIntoView({ behavior: "smooth" });
    }
}