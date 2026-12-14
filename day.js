function carregar(){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
   var hora = data.getHours()
   //var hora = 21
    msg.innerHTML = `now it's ${hora} o'clock`
    if(hora >= 0 && hora < 12){
        //dia
        img.src = 'assets/morning.jpg'
        document.body.style.background = 'lightyellow'
    } else if(hora >= 12 && hora < 18){
        //tarde
        img.src = 'assets/afternoon.jpg'
        document.body.style.background = 'orange'
    } else {
        //noite
        img.src = 'assets/evening.jpg'
        document.body.style.background = 'black'
    }
}
