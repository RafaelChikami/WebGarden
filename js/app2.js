//imports >-<
import { global } from './dataManagers/globalDataObject.js';
import { createBoard } from './garden/buildGarden.js';
import { createArrow, moveArrow } from './arrow/arrow.js';
import { decorationMenu, removeDecorationMenu } from './interface/decorationMenu.js';
import { selectedChanged, changeGarden } from './garden/editGarden.js';
import { saveGarden } from './garden/storageGarden.js';
import { spawnClouds } from './ambience/clouds.js';
import { timeSetting } from './settings/timeSetting.js';

document.addEventListener('DOMContentLoaded', () => {
    // -------------- GARDEN --------------
    createBoard();

    // -------------- EVENTS --------------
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

    document.addEventListener('click', (e) => {
        const editButton = document.querySelector('#edit-button');
        const goBackButton = document.querySelector('.goback-button');

        if(e.target === editButton){
            createArrow();
            decorationMenu();
            return;
        }

        if(e.target === goBackButton){
            removeDecorationMenu();
            return;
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
            return;
        }
    });

    // -------------- CLOUDS --------------
    spawnClouds();

    // -------------- SETTINGS --------------
    timeSetting();
    setInterval(() => {
        timeSetting();
    }, 100);
});
