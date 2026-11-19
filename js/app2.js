//imports >-<
import { global } from './dataManagers/globalDataObject.js';
import { createBoard } from './garden/buildGarden.js';

document.addEventListener('DOMContentLoaded', () => {
    // -------------- JARDIM --------------
    createBoard();

    // -------------- EVENTOS --------------
    document.addEventListener('keydown', (e) => {
        switch(e.code){
            case 'ArrowLeft':
                break;
            case 'ArrowRight':
                break;
            case 'ArrowUp':
                break;
            case 'ArrowDown':
                break;
            case 'Space':
                break;
        }
    });

    document.addEventListener('click', (e) => {
        if(e.target === editButton){
            return;
        }

        if(e.target === goBackButton){
            return;
        }

        if(e.target.classList.contains('decoration-img')){
            return;
        }
    });

    // -------------- NUVEM --------------

    // -------------- HORÁRIO --------------
});
