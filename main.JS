let arr = ["olma", "banan", "uzum", "gilos"];

console.log(arr);

alert("Massiv uzunligi: " + arr.length);

if (confirm("Bitta element o‘chirilsinmi?")) {
  arr.pop();
  alert("yangi uzunligi: " + arr.length);

}

else {
    alert("hech narsa ozgarmadi  " + arr.length); 
    
}

console.log(arr);