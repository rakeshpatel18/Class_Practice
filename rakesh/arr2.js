let arr1 = [5, 2, 3, 4];
let arr2 = [];
for (let i = 0; i < arr1.length; i++) {
    
    for (let j = 0; j < arr1.length; j++) {
        if (i !== j) {
            arr2[j] *= arr1[i];
        }
    }
}
// return arr2;
console.log(arr2);