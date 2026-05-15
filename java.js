const calculaterContaner =document.getElementById('calculater_contaner');
const displayArea =document.getElementById('display_area');

calculaterContaner.addEventListener('click',(e)=> {
    if(e.target.nodeName == "BUTTON"){
        switch(e.target.textContent){
            case 'C':
            clear();
            break;

            case 'Del':
                deleteOne();
                break;

            case '=':
                evaluate();    


            default:
                addToDisplayArea(e.target.textContent)

        }
    }
})

function clear(){
    displayArea.textContent="";
}

function addToDisplayArea(value){
    displayArea.textContent = displayArea.textContent + value;
}
function deleteOne(){
    let currentContent = displayArea.textContent;
    displayArea.textContent = currentContent. substring(0,currentContent.length-1)
}

function evaluate(){
    try {
        let calculation = math.evaluate(displayArea.textContent);
        displayArea.textContent = calculation;


    }catch(error)
    {
        displayArea.textContent = "invalid operation";
        console.error(error);

    }
    
}
