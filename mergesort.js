
function mergeSort(array) {
    if(array.length === 0 || array.length === 1) return array;

    const middle = Math.floor(array.length /2);
    const left = array.slice(0,middle);
    const right = array.slice(middle);

    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);

    return merge(sortedLeft,sortedRight)
    
} 
   function merge (left,right) {
         let result = [];
         let leftIndex = 0;
         let rightIndex = 0;

         for (; leftIndex < left.length && rightIndex < right.length;) {
            if (left[leftIndex] < right[rightIndex]) {
                result.push(left[leftIndex]);
                leftIndex++;
            } else {
                result.push(right[rightIndex]);
                rightIndex++;
            }
         }

         for (; leftIndex < left.length; leftIndex++) {
             result.push(left[leftIndex]);
         }

         for(; rightIndex < right.length; rightIndex++) {
            result.push(right[rightIndex]);
         }

         return result;
   }
