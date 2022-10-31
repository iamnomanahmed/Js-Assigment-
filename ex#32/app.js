let currentusernme =['noman', 'ahmed', 'hassan', 'sufyan']
let newUser = ['noman', 'hassan','farid','ali']
 
let similarities =  currentusernme.filter((element) => newUser.includes(element));

let difference = currentusernme.filter(x => !newUser.includes(x));
console.log(similarities);
console.log(difference);

similarities.map(n=>{
    console.log(`${n} Sorry this Username is not Available`);
    n.toLowerCase()
})

difference.map(d=>{
    console.log(`${d} This USERNAME is Available`);
    d.toLowerCase();
})