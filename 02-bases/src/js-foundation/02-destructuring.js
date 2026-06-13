console.log(process.env);

const {SHELL, HOME, DESKTOP_SESSION} = process.env; // desestructuracion de env , especificamente quiero el SHELL console.log(process.env);
console.table({SHELL, HOME, DESKTOP_SESSION});

const characters = ['Superman','Flash', 'Batman']; 

const [_,__, batman] = characters; //destructuracion por arrays

console.log(batman);