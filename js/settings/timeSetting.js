function timeSetting(){
    const timeElement = document.querySelector('#time');
    const actualDate = new Date();
    const hours = actualDate.getHours();
    const minutes = actualDate.getMinutes();
    timeElement.innerText = `${hours}:${minutes}`;
}

export {
    timeSetting,
}
