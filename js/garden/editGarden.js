function selectedChanged(value){
    let newValue;

    switch (value){
        case 'path2':
            newValue = 'path';
            break;
        case 'tree1':
            newValue = 'tree';
            break;
        case 'fountain1':
            newValue = 'fountain';
            break;
        case 'dirt1':
            newValue = 'dirt';
            break;
        case 'flowers1':
            newValue = 'flowers';
            break;
    }
    selected = newValue;
    console.log(selected);
}


function changeGarden(){
    if(selected === null) return;

    const gridSquares = document.querySelectorAll('.logic-grid');
    const arrow = document.querySelector('.arrow');
    const arrowRect = arrow.getBoundingClientRect();
    const arrowXY = {
        x: arrowRect.left + window.scrollX,
        y: arrowRect.top + window.scrollY,
    }

    let whereToChange;
    for(let i = 0; i < gridSquares.length; i++){
        const element = gridSquares[i];
        const elementRect = element.getBoundingClientRect();
        const elementXY = {
            x: elementRect.left + window.scrollX,
            y: elementRect.top + window.scrollY,
        }

        if(arrowXY.x === elementXY.x && arrowXY.y === elementXY.y){
            whereToChange = element.id;
        }
    }

    const element = document.getElementById(whereToChange);
    element.className = '';
    element.classList.add(selected);
    element.classList.add('logic-grid');
}

export {
    selectedChanged,
    changeGarden,
}
