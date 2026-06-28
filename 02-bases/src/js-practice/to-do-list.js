const readline = require('node:readline/promises'); //vamos a usar ASYNC/AWAIT , vamos a tener que aprender esta madre xD

const {stdin: input, stdout: output } = require ('node:process'); //procesos de entrada y salida cadenas (suposicion)

const rl = readline.createInterface({input, output}); //creacion de interfaz para usarlo
let task = []; // creacion del array vacio para las tareas

// TODO: CORREGIR Y VERIFICAR MI GRAMATICA EN INGLES 

//bienvenida
console.log('Welcome to the TODO-LIST-APP By: me... Axel Dev. ^u^');

//Menu
console.log(`
  sdasdas
  dsdsa
  dsadas
  dsadsa
  dsadsa
  dsad
  dsadsdada
  dasds
  
  
  `)


async function selectOption() {
  let cicle = true;
  while(cicle){
    try{
      const option = await Number(rl.question("Choose an option: "));
      if(typeof option === 'string'){
        throw new Error('The input would be a number');
      }
      else{
        rl.close();
        cicle = false;
      }
    }catch(err){
     throw new Error(err);
    }
  }
}

async function main() {
  let option = await selectOption();
  switch (option) {
    case "0":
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