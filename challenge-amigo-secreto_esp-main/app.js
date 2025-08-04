//variable tipo array para almacenar los nombres de los maigos
let amigos=[];

//funcion para limpiar campo de texto,igualando el value de id amigo a un espacio en blanco
function limpiarCampoTexto(){
    document.querySelector('#amigo').value='';
}
//funcion para agregar amigos
//se guarda el valor introducido por el usuario en una variable
//importante usar .value para obtener el valor y poder hacer la comparacion
//si el campo está vacio muestra un alert
//de lo contrario hace un push al array amigos y limpia el campo de texto
function agregarAmigo() {
    let nombreIngresado=document.getElementById('amigo').value.trim();
    if (nombreIngresado===""){
        alert('Por favor, inserte un nombre');
        return;
    }
    amigos.push(nombreIngresado);
    actualizarAmigos();
    console.log(amigos);
    limpiarCampoTexto();    
}
//funcion actualizar lista de amigos
//se crea una variable lista y se iguala al elemento con el id lista amigos en el doc html
//se limpia la lista antes de actualizar con innerHTML=""
//se inicia un bucle for con una variable i iniciada en 0 que se incrementará siempre que sea manor
//al valor del tamaño de nuestro arreglo
//se crea una variable item que a sus vez representara a los elementos li en el html
//su contenido en texto serán los nombre del array ahora guardados en i
//appendChild(item) agrega el li a los ul y ol en el hmtl
function actualizarAmigos(){
    const lista=document.getElementById("listaAmigos");
    lista.innerHTML="";

    for(let i=0; i<amigos.length; i++){
        
        const item=document.createElement("li");
        item.textContent=amigos[i];
        lista.appendChild(item);

    }

}
function sortearAmigo(){
    if (amigos.length===0){
        alert("No hay amigos para sortear");
        return;
    }

    const sorteo=Math.floor(Math.random()*amigos.length);
    const amigoSorteado=amigos[sorteo];

    document.getElementById("resultado").innerHTML=`El amigo secreto es: <strong>${amigoSorteado}</strong>`;
         
}
