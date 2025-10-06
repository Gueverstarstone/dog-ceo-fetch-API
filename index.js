const apiUrl = 'https://dog.ceo/api/breeds/image/random';
const dogElement = document.getElementById('dog-image');
const newDog = document.getElementById('new-dog')


function fetchDogImage() {
fetch(apiUrl)
.then(response => response.json())
.then(data => {
  dogElement.src = data.message;
})
.catch(error => {
  console.error('Error fetching data:', error);
});
}

fetchDogImage();

 alert('This is a new dog')
newDog.addEventListener('click', () => {
  alert('Here comes a new dog');
  fetchDogImage();
});