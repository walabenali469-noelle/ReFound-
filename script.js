let items = JSON.parse(localStorage.getItem("items")) || [];

const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const search = document.getElementById("search");
const filter = document.getElementById("filter");
const message = document.getElementById("message");

function saveItems(){
localStorage.setItem("items",JSON.stringify(items));
}

function showItems(){
itemList.innerHTML = "";

let text = search.value.toLowerCase();
let selectedType = filter.value;

let filteredItems = items.filter(function(item){
return item.name.toLowerCase().includes(text) &&
(selectedType === "All" || item.type === selectedType);
});

if(filteredItems.length === 0){
itemList.innerHTML = "<p>No items found.</p>";
return;
}

filteredItems.forEach(function(item,index){
let card = document.createElement("div");

card.className = "card";

card.innerHTML = `
<h3>${item.name}</h3>
<p>👤 ${item.person}</p>
<p>📍 ${item.location}</p>
<p>📅 ${item.date}</p>
<p>${item.description}</p>
<p class="phone">📞 ${item.phone}</p>
<br>
<span class="status ${item.type.toLowerCase()}">${item.type}</span>
<div class="card-buttons">
<button class="view" onclick="viewItem(${index})">View</button>
<button class="delete" onclick="deleteItem(${index})">Delete</button>
</div>
`;

itemList.appendChild(card);
});
}

form.addEventListener("submit",function(event){
event.preventDefault();

let newItem = {
person:document.getElementById("person").value,
phone:document.getElementById("phone").value,
name:document.getElementById("name").value,
type:document.getElementById("type").value,
location:document.getElementById("location").value,
date:document.getElementById("date").value,
description:document.getElementById("description").value
};

items.push(newItem);

saveItems();
showItems();

form.reset();

message.innerText = "✨ Item added successfully!";
message.style.display = "block";

setTimeout(function(){
message.style.display = "none";
},2500);
});

function deleteItem(index){
items.splice(index,1);
saveItems();
showItems();

message.innerText = "Item removed.";
message.style.display = "block";

setTimeout(function(){
message.style.display = "none";
},2000);
}

function viewItem(index){
let item = items[index];

alert(
"Name: " + item.person +
"\nPhone: " + item.phone +
"\nItem: " + item.name +
"\nType: " + item.type +
"\nLocation: " + item.location +
"\nDate: " + item.date +
"\nDescription: " + item.description
);
}

search.addEventListener("input",showItems);
filter.addEventListener("change",showItems);

showItems();