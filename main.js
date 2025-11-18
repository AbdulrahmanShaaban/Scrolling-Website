let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boot6 = document.getElementById('boot');
let abdo = document.querySelector('.abdo');
window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boot6.style.top = value + 'px';
    boot6.style.left = value * 3 + 'px';
    abdo.style.fontSize = value + 'px';
    if(this.scrollY >= 67){
        abdo.style.fontSize = 67 + 'px';
        abdo.style.position = 'fixed';
        if(scrollY >= 478){
            abdo.style.display = 'none';
        }else{
            abdo.style.display = 'block';
        }
        if(scrollY >= 127){
            document.querySelector('.main').style.background = 'linear-gradient(#376281,#10001f)'
        }else{
            document.querySelector('.main').style.background = 'linear-gradient(#200016,#10001f)'
        }
    }
}