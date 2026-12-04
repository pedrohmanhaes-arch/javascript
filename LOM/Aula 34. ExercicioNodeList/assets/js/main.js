const paragrafos = document.querySelector('.paragrafos');
const todosParagrafos = paragrafos.querySelectorAll('p')

const estilosBody = getComputedStyle(document.body);
const backgroundColorBody = estilosBody.backgroundColor;
console.log(backgroundColorBody)

for (let p of todosParagrafos){
    //p.style.backgroundColor = 'rgb(13, 106, 134)'
    p.style.backgroundColor = backgroundColorBody
    p.style.color = 'white'
}

