//polyfill for apply method

let car1 = {
    name: "ketan",
    price: 2200000,
}

function printDetails( currency){
    console.log(`${this.name} has purchased a car worth price ${currency} ${this.price}`)
}

Function.prototype.myApply = function(context = {}, ...args){
    if(!Array.isArray(args)){
        throw new Error(`CreateListFromArrayLike called on non-object.`);
    }
    if(typeof this !== 'function'){
        throw new Error(`${context} is not callable`);
    }

    context.fn = this;
    context.fn(...args);
}

printDetails.myApply(car1, ["$"])