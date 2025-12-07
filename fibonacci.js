function fibs(number) {
    if (number === 0) {
        return [];
    } else if (number === 1) {
        return [0];
    } else if (number === 2) {
        return [0,1];
    }

    let array = [0,1];

    for (let i = 2; i < number; i++) {
        const nextNum = array[i-1] + array[i-2];
        array.push(nextNum);
    }

    return array;
}

console.log(fibs(50));

function fibsRec (number) {
      if (number === 0) {
        return [];
    } else if (number === 1) {
        return [0];
    } else if (number === 2) {
        return [0,1];
    }

    const seq = fibsRec(number-1);
    const nextNum = seq[seq.length -1] + seq[seq.length -2];

    return [...seq,nextNum]
}

console.log(fibsRec(8))