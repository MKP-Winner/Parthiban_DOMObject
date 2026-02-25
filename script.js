function randomColor() {
  return '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
}

const myDiv = document.getElementById('myDiv');

const heading = document.createElement('h1');
heading.textContent = 'Welcome to DOM homework';
heading.classList.add('highlight');
myDiv.appendChild(heading);

const paragraph = document.createElement('p');
paragraph.textContent = 'This is your first DOM homework assignment';
myDiv.appendChild(paragraph);

const ul = document.createElement('ul');
['Learn HTML', 'Learn CSS', 'Learn JavaScript'].forEach(text => {
  const li = document.createElement('li');
  li.textContent = text;
  ul.appendChild(li);
});
myDiv.appendChild(ul);

myDiv.addEventListener('click', () => {
  myDiv.style.backgroundColor = randomColor();
});

let newItemCount = 0;
const addItemBtn = document.getElementById('addItemBtn');

addItemBtn.addEventListener('click', () => {
  newItemCount++;
  const li = document.createElement('li');
  li.textContent = `New List Item ${newItemCount}`;
  li.style.color = randomColor();
  ul.appendChild(li);
});