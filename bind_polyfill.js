let car = {
    name: "ketan",
    age: "23",
}


function printDetails(vehicle, price){
    console.log(`${this.name} of age ${this.age} has purchased a ${vehicle} for ${price}`)
}


Function.prototype.myBind = function(context = {}, ...args){
    if(typeof this !== 'function'){
        throw new Error
    }

    context.fn = this;
    return function(...newargs){
        return context.fn(...args, ...newargs);
    }
}

const newFun1 = printDetails.myBind(car, "truck", "3 crores")
const newFun2 = printDetails.myBind(car)

newFun2("car","22 Lacs")
newFun1(car)




