
const inputURL = document.getElementById('input');
const inputName = document.getElementById('name');
const outputDiv = document.getElementById('output')
function add ()
{
    const divv = document.createElement('div');
    divv.classList.add('card')
    const image = document.createElement('img');
    image.src = inputURL.value;
    image.height = "250";
    image.width = "250";
    image.style.borderRadius = "10px"
    image.style.boxShadow = "5px 5px 10px gray"
    
    const para = document.createElement('p');
    para.textContent = inputName.value;
    para.style.color = "white";
    para.style.fontSize = "20px"
    para.style.textAlign = "center"
    para.style.fontWeight = "bold"
    para.style.border = "2px solid white"
    para.style.height= "40px"
    para.style.width = "250px"
    para.style.backgroundColor = "black"
    para.style.borderRadius = "10px"
    para.style.margin = "5px"
    para.style.boxShadow = "5px 5px 10px gray"
    const watch=document.createElement('button');
     watch.style.color = "white";
    watch.style.fontSize = "20px"
    watch.style.textAlign = "center"
    watch.style.fontWeight = "bold"
    watch.style.border = "2px solid white"
    watch.style.height= "40px"
    watch.style.width = "250px"
    watch.style.backgroundColor = "black"
    watch.style.borderRadius = "10px"
    watch.style.margin = "5px"
    watch.style.boxShadow = "5px 5px 10px gray"
    watch.textContent="Watch Now"
    divv.append(image, para,watch);
    outputDiv.appendChild(divv)


}