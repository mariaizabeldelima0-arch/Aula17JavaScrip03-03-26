function verificaAprovacao ()
{
   let nota =  document.getElementById("nota").value;
    console.log ("Nota inserida: ", nota);

    if(nota >=7)
    {
        document.getElementById("resultado").innerHTML = "Aluna Aprovada!";
        alert("Aluna Aprovada!");
    }

    else{
        document.getElementById("resultado").innerHTML = "Aluna Reprovada!";
        alert("Aluna Reprovada!");
    }
   

}