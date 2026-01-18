let arr = [1, 2, 3, 4];

// let res = arr.reduce(((acc, curr, i, arr) => acc + curr), 5);

Array.prototype.myReduce = function(callback, initialValue){
    let acc = initialValue;

    for(let i = 0; i < this.length; i++){
        acc = acc ? callback(acc, this[i], i, this) : this[i]
        //currentValue, index, array
    }
    return acc;
}

let res2 = arr.myReduce((acc, curr, i, arr) => acc + curr, 3);

console.log({res2});

