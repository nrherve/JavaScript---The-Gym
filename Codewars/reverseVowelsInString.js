function reverseVowels(str) {
    let vowels = str.replace(/[^aeiou]/gi, "");
    let strArray = str.split("")
    let count = str.length;
    for(let i = 0; i<str.length; i++){
        if(vowels.includes(str[i])){
            for(let n = count ; n > i; n--){
                if(vowels.includes(str[n])){
                    strArray[i] = str[n];
                    strArray[n] = str[i];
                    count = n-1;
                    break;
                }
            }
        }
    }
    return strArray.join('');
}
console.log(reverseVowels("iHello_Woriesu"));


// _____________Quick Way___________
// const reverseVowels = str => {
//   let vowels = str.replace(/[^aeiou]/gi, '').split('');
//   return str.replace(/[aeiou]/gi, _ => vowels.pop());
// }