let arr = [1, 2, 3, 4];

// let arr1 = arr.filter((el) => el % 2 == 0);

// console.log({arr1});

// making my own filter method
Array.prototype.myFilter = function(callback){
    let arr = [];
    for(let i = 0; i < this.length; i++){
        if(callback(this[i], i , this)){
            arr.push(this[i]);
        }
    }
    return arr;
}

let arr2 = arr.myFilter((el) => el % 2 == 0);
console.log(arr2)
