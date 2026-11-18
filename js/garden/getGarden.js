function getGarden(){
    const JSONOfTheSavedGrid = localStorage.getItem('grid');

    if(!JSONOfTheSavedGrid) return;

    const savedGarden = JSON.parse(JSONOfTheSavedGrid);

    map = savedGarden.grid;
}


export {
    getGarden,
}
