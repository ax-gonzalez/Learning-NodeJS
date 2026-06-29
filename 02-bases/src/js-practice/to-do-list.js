const readline = require('node:readline/promises'); //vamos a usar ASYNC/AWAIT , vamos a tener que aprender esta madre xD

const {stdin: input, stdout: output } = require ('node:process'); //procesos de entrada y salida cadenas (suposicion)

const rl = readline.createInterface({input, output}); //creacion de interfaz para usarlo
let task = []; // creacion del array vacio para las tareas

// TODO: CORREGIR Y VERIFICAR MI GRAMATICA EN INGLES 

//bienvenida
console.log('Welcome to the TODO-LIST-APP By: me... Axel Dev. ^u^');

//Menu
console.log(`
[1] Add task
[2] Delete task
[3] Update task
[4] Show all tasks
[5] Search Task 
  `)


async function selectOption() {
  let cicle = true;
  while(cicle){
    try{
      const option = Number(await rl.question("Choose an option: ")); // aqui estoy encerrando solamente el rl.question , el await es el que se encarga de devolverme esa promesa , asi que , deberia de convertir el await osea la promesa en un Number
      if(Number.isNaN(option)){
        console.log('please enter a valid number');
        continue; // no se q mrda es continue
      }
      else{
        //habia puesto rl.close() por aqui, peroo no se cierra el rl.close pq todavia estamos leyendo datos de entrada
        cicle = false;
        return option; // tengo que retornar option para que se pase a la variable que manipulara el menu
      }
    }catch(err){
     throw new Error(err);
    }
  }
}

async function main() {
  let option = await selectOption();
  switch (option) {
    case 1:
      addTask();
      break;
  
    case "delete":
      console.log("Deleting task...");
      break;
  
    case "list":
      console.log("Showing tasks...");
      break;
  }  
}


 
//ciclo iterando 
async function addTask() {
let cicle = true;
while(cicle){
  const pattern = /^quit$/i
  const answer = await rl.question('What task would you like to add?: ');
    if(pattern.test(answer)){
      cicle = false;
      rl.close();
    }
    else{
      task.push(answer)
  
      console.log(`you responded: ${answer}`);
      
      console.log(task);
    }
  }
}


main();

//TODO: YA LO HABIA RESULETO AYER , ME AYUDO CHATSIIIIIPT, ASI QUE BUENO TE TOCA MAÑANA (OSEA HOY XD) RESOLVERLO PAPI , TU PUEDES, UN PASO A LA VEZ. -AXEL G