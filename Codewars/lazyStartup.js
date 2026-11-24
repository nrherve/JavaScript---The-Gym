function binRota(arr){
    let listWaste = [];
    for(let i=0; i<arr.length; i++){
        for(let n=0; n<arr[i].length; n++){
            if(i==0 || i%2 == 0){
                listWaste.push(arr[i][n]);
            }
            else{
                listWaste.push(arr[i][(arr[i].length-1)-n]);
            } 
        }
    }
    return listWaste;
}

console.log(binRota([["Chris", "Mutoni", "Kalisa"], ["Naht", "Creg", "Natsh"]]));