document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('#grid');
    const width = 10;
    const tileSize = 48;
    const squares = [];
    let arrowPosition = 40;

    let selected = null;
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
    /*
        (space) = regular dirt
        - = path
        t = tree
        f = fountain
        o = flowers

    */

    let map = [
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

    function saveGarden(){
        const gridElements = document.querySelectorAll('.logic-grid');

        const list1 = [];
        const list2 = [];
        const list3 = [];
        const list4 = [];
        const list5 = [];
        const list6 = [];
        const list7 = [];
        const list8 = [];
        const list9 = [];
        for(let i = 0; i < gridElements.length; i++){
            const rawElement = gridElements[i];
            const elementId = rawElement.id;
            const element = document.getElementById(elementId);

            const listOfClassesOfTheElement = element.classList;
            let char;
            for(let j = 0; j < listOfClassesOfTheElement.length; j++){
                if(listOfClassesOfTheElement[j] !== 'logic-grid'){
                    const decorativeClass = listOfClassesOfTheElement[j];
                    switch(decorativeClass){
                        case 'path':
                            char = '-';
                            break;
                        case 'dirt':
                            char = ' ';
                            break;
                        case 'tree':
                            char = 't';
                            break;
                        case 'fountain':
                            char = 'f';
                            break;
                        case 'flowers':
                            char = 'o';
                            break;
                    }
                }
            }

            const elementInformartionsObject = {
                id: elementId,
                char: char,
            };

            if(elementInformartionsObject.id >= 0 && elementInformartionsObject.id <= 9){
                list1.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 10 && elementInformartionsObject.id <= 19){
                list2.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 20 && elementInformartionsObject.id <= 29){
                list3.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 30 && elementInformartionsObject.id <= 39){
                list4.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 40 && elementInformartionsObject.id <= 49){
                list5.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 50 && elementInformartionsObject.id <= 59){
                list6.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 60 && elementInformartionsObject.id <= 69){
                list7.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 70 && elementInformartionsObject.id <= 79){
                list8.push(elementInformartionsObject.char);
            }
            if(elementInformartionsObject.id >= 80 && elementInformartionsObject.id <= 89){
                list9.push(elementInformartionsObject.char);
            }

        }

        const gridToSave = [
            list1,
            list2,
            list3,
            list4,
            list5,
            list6,
            list7,
            list8,
            list9,
        ];

        const gridToSaveObject = {
            grid: gridToSave
        }

        localStorage.setItem('grid', JSON.stringify(gridToSaveObject));
    }

    function getGarden(){
        const JSONOfTheSavedGrid = localStorage.getItem('grid');

        if(!JSONOfTheSavedGrid) return;

        const savedGarden = JSON.parse(JSONOfTheSavedGrid);

        map = savedGarden.grid;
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
            case 'Space':
                e.preventDefault();
                changeGarden();
                saveGarden();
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

    /*--------------------- CLOUDS ---------------------*/

    function makeCloud(x, y){
        const sky = document.querySelector('.sky');

        const cloud = document.createElement('div');
        cloud.classList.add('clouds');
        cloud.style.left = `${x}px`;
        cloud.style.top = `${y}px`;
        sky.appendChild(cloud);
    }

    function randomValues(min, max){
        return Math.floor(Math.random() * ( max - min)) + (min);
    }

    // x -> (400 e -500) não pode estar entre
    // y -> (50 e -600) não pode estar entre -> na verdade pode sim
    /*
        //bottom right
        makeCloud(400, 50)
        //bottom left
        makeCloud(-500, 50)
        //top right
        makeCloud(400, -600);
        //top left
        makeCloud(-500, -600);
    */
    function randomXY(){
        let x;
        do{
            x = randomValues(-800,800);
        }while(x > -500 && x < 400);

        let y;
        do{
            y = randomValues(-700, 100);
        }while(y > -100 && y < 50);

        return {x, y};
    }

    for(let i = 0; i < randomValues(5, 80); i ++){
        const x = randomXY().x;
        const y = randomXY().y;
        makeCloud(x, y);
    }

    /*--------------------- SETTINGS ---------------------*/

    function timeSetting(){
        const timeElement = document.querySelector('#time');
        const actualDate = new Date();
        const hours = actualDate.getHours();
        const minutes = actualDate.getMinutes();
        timeElement.innerText = `${hours}:${minutes}`;
    }
    timeSetting();
    
    setInterval(() => {
        timeSetting();
    }, 1000);

});



