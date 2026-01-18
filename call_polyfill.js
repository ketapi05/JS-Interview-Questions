//polyfill for call method
let car1 = {
    name: "ketan",
    price: 2200000,
}

function printDetails( currency){
    console.log(`${this.name} has purchased a car worth price ${currency} ${this.price}`)
}

Function.prototype.myCall = function(context = {}, ...args){
    if(typeof this !== 'function'){
        throw new Error(`${context} is not callable`);
    }

    context.fn = this;
    context.fn(...args);
}

printDetails.myCall(car1, "$")

