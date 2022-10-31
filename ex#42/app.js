
let magician = (name)=>{
    name.map((n)=>{
        
       console.log(n);
       


    })
   }

   let greatMagician=(name)=>{
    name.map((n)=>{
        console.log(`${n} GREAT`);
    })
   }
console.log('Orignal');  

magician(['noman','yasir', 'sufya']) 
console.log("GREAT MAGICIAN");
greatMagician(['noman','yasir', 'sufya']) 