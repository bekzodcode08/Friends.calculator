//  let birIsm = prompt('1-shaxs ismi')
//  let ikkiISm = prompt('2-shaxs ismi')
//  loveScore = Math.round(Math.random() * 100) + 1
//  if (loveScore > 70){
//     alert(birIsm + " " + "bilan" + " " + ikkiISm + 'ning sevgi darajasi' + loveScore+'%')
//  }
//  if (loveScore > 30 && loveScore < 70){
//     alert(birIsm + " " + "bilan" + " " + ikkiISm + 'ning sevgi darajasi' + loveScore+'%')
//  }
//  if (loveScore <= 30){
//     alert(birIsm + " " + "bilan" + " " + ikkiISm + 'ning sevgi darajasi' + loveScore+'%')
//  }
let foiz = Math.round(Math.random() * 100) + 1
document.getElementById('btn').addEventListener('click', function(e){
e.preventDefault
let foiz = Math.round(Math.random() * 100) + 1
let ism1 = document.getElementById('inp-1').value
let ism2 = document.getElementById('inp-2').value
document.getElementById('qwerty').innerText = ism1 + ' && ' + ism2 + " = "+  foiz +'%'

})
