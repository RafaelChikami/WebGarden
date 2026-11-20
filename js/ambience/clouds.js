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

function spawnClouds(){
    for(let i = 0; i < randomValues(5, 80); i ++){
    const x = randomXY().x;
    const y = randomXY().y;
    makeCloud(x, y);
}
}

export {
    spawnClouds,
}
