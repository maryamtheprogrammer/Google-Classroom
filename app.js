let createClass = document.querySelector('#create');
// console.log(createClass);
let box = document.querySelector('.box');
let formBox = document.querySelector('#form');
let closeBox = document.querySelector('.close');
let classCreate = document.querySelector('.classCreate');
let teacher = document.querySelector('.teacherInp');
let classInp = document.querySelector('.classInp');
let nameClass = document.querySelector('.class-name');
let teach = document.querySelector('.teacher');
let subj = document.querySelector('.subInp');
let subjj = document.querySelector('.sub-name');
let classBox = document.querySelector('.classs');

createClass.addEventListener("click", () =>{
    box.style.display = 'block';
});

closeBox.addEventListener("click", () =>{
    box.style.display = 'none';
});

classCreate.addEventListener("click", () => {
    let newClassBox = `
        <div class="classs">
            <img src="image-88-e1692385167766.png" alt="class-bg">
            <h1 class="class-name">${classInp.value}</h1>
            <h3 class="sub-name">${subj.value}</h3>
            <p class="teacher">${teacher.value}</p>
        </div>
    `;

    document.querySelector('.main-content').innerHTML += newClassBox;

    box.style.display = 'none';

    classInp.value = '';
    subj.value = '';
    teacher.value = '';
    classCreate.disabled = true;
});


function check(){
    if(teacher.value.trim() !== '' && classInp.value.trim() !== '' && subj.value.trim() !== ''){
        classCreate.disabled = false;
    }else{
        classCreate.disabled = true;
    }
}
check();
 classInp.addEventListener('input', check);
teacher.addEventListener('input', check);
subj.addEventListener('input', check);