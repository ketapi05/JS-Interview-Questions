Array.prototype.myIncludes = function (findValue){
     for(let i = 0; i < this.length; i++){
        if(this[i] === findValue){
            return true;
        }
    }
    return false;
}


let arr = [1, 2, 3];
let ans1 = arr.includes(2);
let ans2 = arr.myIncludes(6);

console.log(ans2, "answer")

