var btn1 = document.getElementById('btn1')
var inp1 = document.getElementById('inp1')
var text = document.getElementById('text')
 inp1.addEventListener('input' , () =>{
    btn1.removeAttribute('disabled')
 })
btn1.addEventListener('click' , ()=> {
    var li =document.createElement('ol')
    li.textContent=inp1.value 
    text.append(li)
    inp1.value=""
    btn1.disabled= true
    btn1.innerText = ' تم الارسال'
li.style.fontSize = '35px'
        btn1.style.background= 'green'

setTimeout(() =>{
    btn1.innerText = 'ارسل التعليق'
    btn1.style.background = "#667eea"

},1500)

var buttondelete = document.createElement('button')
buttondelete.innerText = 'x'
buttondelete.style.border = '0'
buttondelete.style.background ='transparent'
buttondelete.style.color= 'red'
buttondelete.style.cursor = 'pointer'
buttondelete.style.fontSize = '35px'
li.append(buttondelete)
buttondelete.addEventListener('click', () => {

var con = confirm('هل انت متاكد من الحذف')
if(con){
alert('تم الحذف بتجاح')
li.remove()
}else{
    alert('تم الغاء عملية الحذف')

}
})

})
