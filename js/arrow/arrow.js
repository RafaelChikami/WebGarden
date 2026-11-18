function createArrow(){
    const arrowElement = document.createElement('div');
    arrowElement.classList.add('arrow');
    arrowElement.id = 'arrow';
    arrowElement.style.left = `${(arrowPosition % width) * tileSize}px`; //cuida da coluna 0
    arrowElement.style.top = `${Math.floor(arrowPosition / width) * tileSize}px`; //cuida da linha
    grid.appendChild(arrowElement);
}

function moveArrow(direction){
    const arrowElement = document.getElementById('arrow');
    let newPosition = arrowPosition;

    switch(direction){
        case 'left':
            if(arrowPosition % width !== 0) newPosition = arrowPosition - 1;
            break;
        case 'right':
            if(arrowPosition % width !== width -1) newPosition = arrowPosition + 1;
            break;
        case 'up':
            if(arrowPosition - width >= 0) newPosition = arrowPosition - width
            break;
        case 'down':
            if(arrowPosition + width < width * 9) newPosition = arrowPosition + width;
            break;
    }

    arrowPosition = newPosition;
    arrowElement.style.left = `${(arrowPosition % width) * tileSize}px`;
    arrowElement.style.top = `${Math.floor(arrowPosition / width) * tileSize}px`;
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
