import { global } from '../dataManagers/globalDataObject.js';

function createArrow(){
    const arrowElement = document.createElement('div');
    arrowElement.classList.add('arrow');
    arrowElement.id = 'arrow';
    arrowElement.style.left = `${(global.arrowPosition % global.width) * global.tileSize}px`; //cuida da coluna 0
    arrowElement.style.top = `${Math.floor(global.arrowPosition / global.width) * global.tileSize}px`; //cuida da linha
    global.grid.appendChild(arrowElement);
}

function moveArrow(direction){
    const arrowElement = document.getElementById('arrow');
    let newPosition = global.arrowPosition;

    switch(direction){
        case 'left':
            if(global.arrowPosition % global.width !== 0) newPosition = global.arrowPosition - 1;
            break;
        case 'right':
            if(global.arrowPosition % global.width !== global.width -1) newPosition = global.arrowPosition + 1;
            break;
        case 'up':
            if(global.arrowPosition - global.width >= 0) newPosition = global.arrowPosition - global.width;
            break;
        case 'down':
            if(global.arrowPosition + global.width < global.width * 9) newPosition = global.arrowPosition + global.width;
            break;
    }

    global.arrowPosition = newPosition;
    arrowElement.style.left = `${(global.arrowPosition % global.width) * global.tileSize}px`;
    arrowElement.style.top = `${Math.floor(global.arrowPosition / global.width) * global.tileSize}px`;
}

function killArrow(){
    const arrow = document.querySelector('.arrow');
    arrow.remove();
}

export{
    createArrow,
    moveArrow,
    killArrow,
}
