'use strict';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let currentLine = 0;

process.stdin.on('data', function(inputStdin) {
    inputString += inputStdin;
});

process.stdin.on('end', function() {
    inputString = inputString.split('\n');

    main();
});

function readLine() {
    return inputString[currentLine++];
}

/*
 * Complete the 'staircase' function below.
 *
 * The function accepts INTEGER n as parameter.
 */

function staircase(n) {
 
    let space = n;
    let star = 0;

    for(let i = 1; i <= n; i++)
    {
        for(let j = 1; j < space; j++)
        {
            process.stdout.write(" ");
        }

        for(let j = 1; j <= n-space+1; j++)
        {
            process.stdout.write("#");
        }

        console.log();

        space--;
    }
}
function main() {
    const n = parseInt(readLine().trim(), 10);

    staircase(n);
}
