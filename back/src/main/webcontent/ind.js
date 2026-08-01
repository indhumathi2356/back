function myFunction()
{
	document.getElementById("myDropdown").classList.toggle("show");
}
window.onclick=function(event)
{
	if(!event.target.matches('.dropbtn'))
		{
			var dropdowns=document.getElementBygetElementsByClassName("dropdown-content");
			var i;
			for(i=0;i<dropdowns.length;i++)
				{
					var openDropdown=dropdowns[i];
					if(openDropdown.classList.contains('show'))
						{
							openDropdown.classList.remove('show');
						}
				}
		}
}
document.addEventListener("DOMContentLoaded",()=>{
const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase(); // ✅ get string
  products.forEach(product => {
    const name = product.dataset.name.toLowerCase();
    product.style.display = name.includes(value) ? 'block' : 'none';
  });
}); 
});  