document.addEventListener('DOMContentLoaded', () => {

    const grid = document.querySelector('#grid');
    const width = 10;
    const tileSize = 48;
    const squares = [];
    let arrowPosition = 40;

    /*
        y,w,x,z = corner dirt walls
        a,b = side dirt walls
        c,d = top/bottom dirt walls

        (space) = regular dirt

        - = path;
    */

    const map = [
        '----------',
        '-yccccccw-',
        '-a      b-',
        '-a      b-',
        '-a      b-',
        '-a      b-',
        '-a      b-',
        '-xddddddz-',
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
            case 'y':
                square.classList.add('top-left-dirt');
                break;
            case 'c':
                square.classList.add('top-dirt');
                break;
            case 'a':
                square.classList.add('left-dirt');
                break;
            case 'x':
                square.classList.add('bottom-left-dirt');
                break;
            case 'd':
                square.classList.add('bottom-dirt');
                break;
            case 'z':
                square.classList.add('bottom-right-dirt');
                break;
            case 'b':
                square.classList.add('right-dirt');
                break;
            case 'w':
                square.classList.add('top-right-dirt');
                break;
        }
    }


    createBoard();
});
