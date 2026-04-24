document.querySelector('.cat-head').onclick = () => {
  alert("Meow 😺");
};
function setMood(mood) {
  const cat = document.querySelector('.cat-head');
  cat.classList.remove('happy', 'angry', 'sleepy');
  cat.classList.add(mood);
}
const furColor = document.querySelector('#furColor');

furColor.addEventListener('input', function () {
  document.querySelector('.cat-head').style.background = this.value;
});