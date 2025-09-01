export function createNavbar() {
    const navbar = document.createElement("nav");
    navbar.className =
      "fixed top-0 left-0 w-full bg-black/30 backdrop-blur-md z-50 shadow-lg";
  
    navbar.innerHTML = `
      <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold tracking-widest">LippanStudio</h1>
        <ul class="flex space-x-8 text-lg font-medium">
          <li><a href="#home" class="hover:text-blue-400 transition">Home</a></li>
          <li><a href="#gallery" class="hover:text-blue-400 transition">Gallery</a></li>
          <li><a href="#about" class="hover:text-blue-400 transition">About Us</a></li>
          <li><a href="#contact" class="hover:text-blue-400 transition">Contact</a></li>
        </ul>
      </div>
    `;
  
    document.getElementById("navbar").appendChild(navbar);
  }
  