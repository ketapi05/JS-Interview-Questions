let arr = [1, 2, 3, 4, 5];

// Making my own map method
Array.prototype.myMap = function(callback){
    let arr = [];
    for(let i = 0; i < this.length; i++){
        arr.push(callback(this[i], i, this));
    }
    return arr;
}

let arr2 = arr.myMap((el) => el * 2)

console.log((arr2));

