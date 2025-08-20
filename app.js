// let number = 9;
// let number2 = 9.999999;



// console.log('this is math.floor ' +  Math.floor(number2));
// console.log('This is math.sail ' + Math.ceil(number2));
// console.log('This is math.round ' + Math.round(number2));
// console.log('This is squre ' + Math.pow(number2,number));
// console.log('This is root ' + Math.sqrt(64));
// console.log('thsi is absolote ' + Math.abs(-number2));
// console.log('this is max ' + Math.max(9,8, 0, 10,));
// console.log('this is pi value ' + Math.PI);



// let upperValue = 6;
// let lowerValue = 1;



// document.getElementById('play').addEventListener('click', function() {
//   let result = Math.ceil(Math.random() * upperValue);
//   document.getElementById('lodo').innerHTML = result;
// });



// let up = 6;
// let low = 1;

// document.getElementById('play').addEventListener('click', function(){
//   let result = Math.ceil(Math.random() * up);
//   document.getElementById('lodo').innerHTML = result;
// });



// console.log(Math.random().toFixed(2));







let upplerValue = 6;

document.getElementById('lodoDiseBtn').addEventListener('click', function(){
  let result = Math.ceil(Math.random() * 6);
  document.getElementById('lodoDise').src = result + '.jpg';
  console.log(result);
})