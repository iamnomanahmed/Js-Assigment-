let cars =(brand,model,carname)=>{
    let car= {
        brand,
        model,
        carname
    }
    return car;
}


console.log(cars('Toyota', '2022', 'Corolla'));
console.log(cars('Toyota', '2016', 'Vitz'));
console.log(cars('Honda', '2011', 'City'));
