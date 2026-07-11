localStorage.clear()
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let search = document.getElementById('search');
let btn1 = document.getElementById('btn1');
let btn2 = document.getElementById('btn2');



let mood = 'create';
let mpd;

function getTotal(){
    if(price.value !=''){
        let result = (+price.value + +taxes.value + +ads.value)
        - +discount.value
        total.innerHTML= result;
        total.style.background = '#040';
    }else{
        total.innerHTML = '0';
        total.style.background = 'red';
    }
}

let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product)
}else{
     dataPro = []
}
submit.onclick = function(){
    let newPro ={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    if(mood === 'create'){
if(newPro.count > 1){
for(let i = 0; i < newPro.count;i++){
    
    dataPro.push(newPro);
}
}else{
    dataPro.push(newPro);
}
    }else{
        dataPro[  mpd     ] = newPro;
        count.style.display = 'block';
        mood ='create';
        submit.innerHTML = 'Create';
        title.focus()
       
    }




    
localStorage.setItem('product', JSON.stringify(dataPro) );

clearData()
showData()


}

function clearData(){
title.value = '';
price.value = '';
taxes.value = '';
ads.value = '';
discount.value = '';
total.innerHTML = '';
count.value = '';
category.value = '';

}


function showData(){
    getTotal()
let table = '';
for( let i =0 ; i < dataPro.length; i++ ){
    table += `
    <tr>
            <td>${i+1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick = "updateData(${i})" id="update">update</button></td>
            <td><button onclick="removeData(${i})" id="delete">delete</button></td>

            
        </tr>
        `
    
}


document.getElementById('tbody').innerHTML = table;


let btnData = document.getElementById('deleteAll');
if(dataPro.length > 1){
btnData.innerHTML = `
<button onclick="clearAll()">Delete All(${dataPro.length})</button>
`
}else{
    btnData.innerHTML = '';
}
}

showData()



function removeData(i)
{
dataPro.splice(i,1);
localStorage.product = JSON.stringify(dataPro);
showData()
}
function clearAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}



function updateData(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;

submit.innerHTML ='update';
    getTotal();
    count.style.display = 'none';
    category.value = dataPro[i].category;
    mood ='update';
    mpd = i;
    title.focus();
    scroll({
        top:0,
        behavior:"smooth",
    })
}




let searchMood = 'title';


function getSearchMood(id) {
    let searchInput = document.getElementById('search');
    
    if (id === 'btn1') {
        searchMood = 'title';
    } else {
        searchMood = 'category';
    }
    
    searchInput.placeholder = 'Search By ' + searchMood;
    searchInput.focus();
    
    searchInput.value = '';
    showData(); 
}

function searchData(value) {
    let table = '';
    
    for (let i = 0; i < dataPro.length; i++) {
        if (searchMood === 'title') {
            if (dataPro[i].title.toLowerCase().includes(value.toLowerCase())) {
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].price}</td>
                    <td>${dataPro[i].taxes}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].discount}</td>
                    <td>${dataPro[i].total}</td>
                    <td>${dataPro[i].category}</td>
                    <td><button onclick="updateData(${i})" id="update">update</button></td>
                    <td><button onclick="removeData(${i})" id="delete">delete</button></td>
                </tr>
                `;
            }
        } else {
            if (dataPro[i].category.toLowerCase().includes(value.toLowerCase())) {
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${dataPro[i].title}</td>
                    <td>${dataPro[i].price}</td>
                    <td>${dataPro[i].taxes}</td>
                    <td>${dataPro[i].ads}</td>
                    <td>${dataPro[i].discount}</td>
                    <td>${dataPro[i].total}</td>
                    <td>${dataPro[i].category}</td>
                    <td><button onclick="updateData(${i})" id="update">update</button></td>
                    <td><button onclick="removeData(${i})" id="delete">delete</button></td>
                </tr>
                `;
            }
        }
    }
    
    document.getElementById('tbody').innerHTML = table;
}
