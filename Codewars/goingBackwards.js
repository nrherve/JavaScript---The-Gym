// function squareDigits(n) {
//    let arr = n.toString().split('').map((num)=>Number(num)*Number(num));
//    arr=arr.map(n => String(n)).join('');
//    arr = Number(arr);
//    return arr || null ;
// }


// console.log(unsquareDigits(23));

//_______________________________________________________


// function unsquareDigits(n) {
//     const str = n.toString();
//     const memo = new Map();

//     function solve(index) {
//         if (index === str.length) {
//             return "";
//         }

//         if (memo.has(index)) {
//             return memo.get(index);
//         }

//         let smallest = null;

//         // Try groups of 1 and 2 digits
//         for (let len = 1; len <= 2; len++) {
//             const group = str.slice(index, index + len);

//             if (group.length !== len) continue;

//             const sqrt = Math.sqrt(Number(group));

//             if (Number.isInteger(sqrt) && sqrt <= 9) {
//                 const remaining = solve(index + len);

//                 if (remaining !== null) {
//                     const candidate = String(sqrt) + remaining;

//                     if (
//                         smallest === null ||
//                         BigInt(candidate) < BigInt(smallest)
//                     ) {
//                         smallest = candidate;
//                     }
//                 }
//             }
//         }

//         memo.set(index, smallest);
//         return smallest;
//     }

//     const result = solve(0);

//     return result === null ? null : BigInt(result);
// }
//_________________________________________________________________________

function unsquareDigits(n){
   let arrSNumber = n.toString().split('');
   let num = 0;
   for(let i=arrSNumber.length-1; i>-1; i--){
    let sqrt = 0;
    sqrt = Math.sqrt(Number(arrSNumber[i-1]+arrSNumber[i]));

    if(arrSNumber[i] === "0"){
        if(num == 0){
            num = "0";
        }
        else{
            num = "0"+num;
        }
    }
    else if(Number.isInteger(sqrt)){
        if(num === 0){
            num = sqrt;
        }
        else{
            num = Number(String(sqrt) + num);
        }
        if(arrSNumber[i-1] !== "0"){
            i--;
        }
    }
    else{
        sqrt = Math.sqrt(Number(arrSNumber[i]));
        if(Number.isInteger(sqrt)){
            if(num == 0){
                num = sqrt;
            }
            else{
                num = Number(String(sqrt) + num);
            }
        }
        else{
            sqrt = Math.sqrt(Number(arrSNumber[i]+arrSNumber[i-1]));
            if(Number.isInteger(sqrt)){
                 
            }
            num = null
            break;
        }
    }
        
   }
   return num? BigInt(num) : null;
   
}
console.log(unsquareDigits(364));
console.log(unsquareDigits(10));
console.log(unsquareDigits(81101640));