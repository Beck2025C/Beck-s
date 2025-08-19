//Crear una funcion llamada convertirEnPesosMx
//que reciba como parámetro el valor en dolares
//y RETORNE el equivalente en Pesos Mexicanos
convertirEnPesosMx = function(dolares){
    let pesosMexicanos;
    pesosMexicanos = dolares * 18.80;
    return pesosMexicanos;
}

mostrarPesosMx = function(){
    let cmpValor;
    let valor;
    let valorconvert;
    cmpValor = document.getElementById("txtValor");
    valor = cmpValor.value;
    valorconvert = parseFloat(valor);
    let valorpm;

    valorpm = convertirEnPesosMx(valorconvert);

    let resultadoFormateado;
    resultadoFormateado = valorpm.toFixed(3);

    let cmpEquivalente;
    cmpEquivalente = document.getElementById("lblValor");
    cmpEquivalente.innerHTML = resultadoFormateado;

    let cmpMoneda;
    cmpMoneda = document.getElementById("lblMoneda");
    cmpMoneda.innerHTML = (" Pesos Mexicanos ");

    let imgBandera;
    imgBandera = document.getElementById("imgBandera");
    imgBandera.src = "banderaMx.png";
}