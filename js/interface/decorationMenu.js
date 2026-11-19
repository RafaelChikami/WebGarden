import { killArrow } from '../arrow/arrow.js';

function decorationMenu(){
    const decorationsList = [
        ['path2', 'Path'],
        ['tree1', 'Tree'],
        ['fountain1', 'Fountain'],
        ['dirt1', 'Dirt'],
        ['flowers1', 'Flowers'],
    ];

    const menu = document.querySelector('.menu');
    const editButton = document.querySelector('#edit-button');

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

function removeDecorationMenu(){
    killArrow();

    const decorationMenuDiv = document.querySelector('.decoration-menu-div');
    decorationMenuDiv.remove();

    const newEditButton = document.createElement('button');
    newEditButton.setAttribute('id', 'edit-button');
    newEditButton.innerText = 'EDIT';

    const menu = document.querySelector('.menu');
    menu.appendChild(newEditButton);
}

export {
    decorationMenu,
    removeDecorationMenu,
}
