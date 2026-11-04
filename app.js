document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('#grid');
    const width = 10;
    const tileSize = 48;
    const squares = [];
    let arrowPosition = 40;

    let selected = null;
    function selectedChanged(value){
        selected = value;
        console.log(selected);
    }

    let arrow = false;
    function arrowChanged(){
        arrow === true ? arrow = false : arrow = true;
    }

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

    /*--------------------- KEYDOWN ---------------------*/


    document.addEventListener('keydown', (e) => {
        switch(e.code){
            case 'ArrowLeft':
                e.preventDefault();
                moveArrow('left');
                break;
            case 'ArrowRight':
                e.preventDefault();
                moveArrow('right');
                break;
            case 'ArrowUp':
                e.preventDefault();
                moveArrow('up');
                break;
            case 'ArrowDown':
                e.preventDefault();
                moveArrow('down');
                break;
        }
    });



    /*--------------------- CLICK ---------------------*/

    document.addEventListener('click', (e) => {
        const editButton = document.querySelector('#edit-button');
        const goBackButton = document.querySelector('.goback-button');

        if(e.target === editButton){
            createArrow();
            decorationMenu();
        }

        if(e.target === goBackButton){
            killArrow();

            const decorationMenuDiv = document.querySelector('.decoration-menu-div');
            decorationMenuDiv.remove();

            const newEditButton = document.createElement('button');
            newEditButton.setAttribute('id', 'edit-button');
            newEditButton.innerText = 'EDIT';

            const menu = document.querySelector('.menu');
            menu.appendChild(newEditButton);
        }

        if(e.target.classList.contains('decoration-img')){
            const id = e.target.parentElement.id;
            const decoration = document.getElementById(id);

            if(decoration.classList.contains('selected')){
                decoration.classList.remove('selected');
                selectedChanged(null);
            }else{
                const others = document.querySelectorAll('.selected');
                if(others.length > 0){
                    for(let i = 0; i < others.length; i++){
                        others[i].classList.remove('selected');
                    }
                }

                decoration.classList.add('selected');
                selectedChanged(id);
            }
        }

        function decorationMenu(){
            const decorationsList = [
                ['path2', 'Path'],
                ['tree1', 'Tree'],
                ['fountain1', 'Fountain'],
                ['dirt1', 'Dirt'],
                ['flowers1', 'Flowers'],
            ];

            const menu = document.querySelector('.menu');

            editButton.remove();

            const decorationMenuDiv = document.createElement('div');
            decorationMenuDiv.classList.add('decoration-menu-div');

            for(let i = 0; i < decorationsList.length; i++){
                const decorationDiv = createAnElement('div', 'decoration-div', decorationMenuDiv);
                decorationDiv.setAttribute('id', decorationsList[i][0]);

                const image = document.createElement('img');
                image.setAttribute('src', `imgs/${decorationsList[i][0]}.png`);
                image.classList.add('decoration-img');

                const paragraph = document.createElement('p');
                paragraph.innerText = decorationsList[i][1];

                decorationDiv.appendChild(image);
                decorationDiv.appendChild(paragraph);
            }

            const goBackButton = createAnElement('button', 'goback-button', decorationMenuDiv);
            goBackButton.innerText = 'GO BACK';
            menu.appendChild(decorationMenuDiv);
        }

        function createAnElement(tag, classs, parent){
            const newElement = document.createElement(tag);
            newElement.classList.add(classs);
            parent.appendChild(newElement);
            return newElement;
        }
    });




    /*--------------------- THE END ---------------------*/

    createBoard();
});



