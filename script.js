function procesar(accion){
    let texto = document.getElementById("texto").value;
    let caracteres = document.getElementById("caracteres").value;
    let modulo = document.getElementById("modulo").value;
    let desplazamiento = parseInt(document.getElementById("desplazamiento").value);

    let resultado = "";

    if(modulo === "cesar"){
        resultado = cesar(texto, caracteres, desplazamiento, accion);
    }else{
        resultado = atbash(texto, caracteres);
    }

    document.getElementById("resultado").innerText = resultado;
}

function cesar(texto, caracteres, desplazamiento, accion){
    let resultado = "";
    let longitud = caracteres.length;

    for(let i=0; i<texto.length; i++){
        let char = texto[i];
        let index = caracteres.indexOf(char);

        if(index !== -1){
            if(accion === "cifrar"){
                let nuevoIndex = (index + desplazamiento) % longitud;
                resultado += caracteres[nuevoIndex];
            }else{
                let nuevoIndex = (index - desplazamiento + longitud) % longitud;
                resultado += caracteres[nuevoIndex];
            }
        }else{
            resultado += char;
        }
    }
    return resultado;
}

function atbash(texto, caracteres){
    let resultado = "";
    let longitud = caracteres.length;

    for(let i=0; i<texto.length; i++){
        let char = texto[i];
        let index = caracteres.indexOf(char);

        if(index !== -1){
            let nuevoIndex = longitud - 1 - index;
            resultado += caracteres[nuevoIndex];
        }else{
            resultado += char;
        }
    }
    return resultado;
}
