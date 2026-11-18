function createBoard(){
    getGarden();

    for(let i = 0; i < 9; i++){
        for(let j = 0; j < 10; j++){
            const square = document.createElement('div');
            square.setAttribute('id', i * width + j);
            const char = map[i][j];
            addMapElement(square, char, j, i);
            square.classList.add('logic-grid');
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
        case 't':
            square.classList.add('tree');
            break;
        case 'f':
            square.classList.add('fountain');
            break;
        case 'o':
            square.classList.add('flowers');
            break;
    }
}

export {
    createBoard,
    addMapElement,
}
