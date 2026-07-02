document.addEventListener('DOMContentLoaded', (event) => { 
    console.log('DOM fully loaded and parsed');
});


function test() {
    console.log()
    document.getElementById("StartButton").setAttribute('disabled','disabled');
}