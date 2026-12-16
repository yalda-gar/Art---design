
function changeDress(color, name) {
  const dress = document.getElementById("dress-color");
  const dressName = document.getElementById("dress-name");

  if (!dress) {
    console.error("Dress illustration was not found.");
    return;
  }

  // Changes the actual dress fabric
  dress.style.fill = color;

  // Updates the dress name
  if (dressName) {
    dressName.textContent = name;
  }
}
