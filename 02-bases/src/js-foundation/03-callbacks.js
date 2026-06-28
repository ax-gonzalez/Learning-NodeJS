const user = [
    {
        id : 1,
        name : 'Ariana Grande'
    },
    {
        id : 2,
        name : 'Juan Carlos'
    }
]


function getUserById(id, callback){
    const userFound = user.find((usuario)=>{
        return usuario.id === id;
    });

    console.log({userFound});
}


getUserById(id, (err,user) => {
if(err){
    throw new Error(`User not found with id ${id}`)
}
});