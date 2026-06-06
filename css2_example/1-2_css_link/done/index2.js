console.log('test')

//
let a = document.getElementById("page_title");
console.log( a );

a.addEventListener( "click" , function(){ //(觸發事件, 觸發方法)
//console.log(" test ");

if( a.innerText === "BUSINESS TITLE"){
    a.innerText = "商業標題" 
    console.log('test', a.innerText)
}
else{
    a.innerText = "BUSINESS TITLE"
    console.log('test1', a.innerText)

} ;

})
