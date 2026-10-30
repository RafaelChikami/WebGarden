document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('#grid');
    const width = 10;
    const tileSize = 48;
    const squares = [];
    let arrowPosition = 40;

    /*
        (space) = regular dirt
        - = path;
    */

    const map = [
        '----------',
        '-        -',
        '-        -',
        '-        -',
        '-        -',
        '-        -',
        '-        -',
        '-        -',
        '----------',

    ];

    function createBoard(){
        /*Something here ?*/

        for(let i = 0; i < 9; i++){
            for(let j = 0; j < 10; j++){
                const square = document.createElement('div');
                square.setAttribute('id', i * width + j);
                const char = map[i][j];
                addMapElement(square, char, j, i);
                grid.appendChild(square);
                squares.push(square);
            }
        }
    }

    function addMapElement(square, char, x, y){
        switch(char){
            case '-':
                square.classList.add('path');
                break;
            case ' ':
                square.classList.add('dirt');
                break;
        }
    }


    createBoard();
});

document.addEventListener('click', (e) => {
    const editButton = document.querySelector('#edit-button');
    if(e.target === editButton){
        console.log('open menu');
    }
});
