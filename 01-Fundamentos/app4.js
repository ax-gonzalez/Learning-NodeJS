//EVENTLOOP

console.log('Inicio de programa'); //1

setTimeout( () => {
    console.log('Primer Timeout');//6
}, 3000 );


setTimeout( () => {
    console.log('Segundo Timeout');// 4
}, 0 );


setTimeout( () => {
    console.log('Tercer Timeout'); //7
}, 3000 );


console.log('Fin de programa'); //2




console.log('tarea ejecutada'); //3

setTimeout(()=> {
console.log("HOla perrita")  //5
},1);