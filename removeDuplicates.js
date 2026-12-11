//Remove Duplocates From An String str = "Programming", 

// let str = "Programming";
// let str1 = "GrammersaG";

// function removeDuplicates(str1){
//     return ([...new Set(str1)].join());
// }

// console.log(removeDuplicates(str1));

let str = "Programming";

function removeDuplicates(str){
    let result = "";
    for(let char of str){
        if(!result.includes(char)){
            result += char;
        }
    }
    return result;
}

console.log(removeDuplicates(str));