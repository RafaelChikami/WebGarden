document.addEventListener('DOMContentLoaded', () => {

    const grid = document.querySelector('#grid');
    const width = 10;
    const tileSize = 48;
    const squares = [];
    let arrowPosition = 40;

    /*
        y,w,x,z = corner dirt walls
        a,b = side dirt walls
        c,d = top/bottom dirt walls

        (space) = regular dirt

        - = path;
    */

    const map = [
        [
            '----------',
            '-yccccccw-',
            '-a      b-',
            '-a      b-',
            '-a      b-',
            '-a      b-',
            '-a      b-',
            '-xddddddz-',
            '----------',
        ]
    ];
});
