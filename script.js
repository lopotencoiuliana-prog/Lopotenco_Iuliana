var poze = ["images/cpu.jpg", "images/ram.jpg", "images/disk.jpg"];
var index = 0;
var ruleaza = false;

function pornesteSlideShow() {
    if (ruleaza == true) return; 
    ruleaza = true;
    schimbaImaginea();
    setInterval(schimbaImaginea, 3000);
}
function schimbaImaginea() {
    var zona = document.getElementById("zona-poze");
    var imagineMare = document.getElementById("img-slide-mare");
    if (!imagineMare) {   
     zona.innerHTML = '<img id="img-slide-mare" src="' + poze[index] + '" style="width: 700px; max-width: 100%; height: auto; border-radius: 15px; border: 2px solid #2c3e50;">';
    } else {
        imagineMare.src = poze[index];
    }
    index++;
    if (index >= poze.length) {
        index = 0;
    }
}