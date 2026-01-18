function myFlat(arr, depth = 0, result = []){
   if(depth <= 0){
    result.push(arr);
    return result
   }else{
    for(const item of arr){
        if(Array.isArray(item)){
            myFlat(item, depth - 1, result);
        }else{
            result.push(item)
        }
    }
    return result;
   }
}

let arr = [1, 2, 3, [4, 5, [65, 2]], [4, 5]];

let result = myFlat(arr, 10);

console.log(result);