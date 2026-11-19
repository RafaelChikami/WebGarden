import { global } from '../dataManagers/globalDataObject.js';

function getGarden(){
    const JSONOfTheSavedGrid = localStorage.getItem('grid');

    if(!JSONOfTheSavedGrid) return;

    const savedGarden = JSON.parse(JSONOfTheSavedGrid);

    global.map = savedGarden.grid;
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

export {
    getGarden,
    saveGarden,
}
