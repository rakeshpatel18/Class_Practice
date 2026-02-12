function PorductexceptSelf(arr) {
    let n = arr.length;
    let result = new Array(n).fill(1);
    for (let i = 0; i<n; i++){
        for (let j = 0; j<n; j++) {

            if (i !== j) {
                result[i] *= arr[j];
            }
        }
    }
    return result
}


let arr = [5,2,3,4];
let result = PorductexceptSelf(arr)
console.log(result)