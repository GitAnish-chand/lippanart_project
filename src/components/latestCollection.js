export function createLatestCollection() {
  const section = document.createElement("section");
  section.id = "latest-collection";
  section.className = "relative z-10 py-16 px-6 bg-black/50 text-white";

  section.innerHTML = `
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl font-bold mb-8 text-center">Latest Collection</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        
        <!-- Card 1 -->
        <div class="overflow-hidden rounded-lg shadow-lg bg-gray-900 group">
          <img src="/public/images/img1.jpg" alt="Item 1" 
            class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="p-4 text-center">
            <span class="text-xl font-semibold text-yellow-400">₹550</span>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="overflow-hidden rounded-lg shadow-lg bg-gray-900 group">
          <img src="/public/images/img2.jpg" alt="Item 2" 
            class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="p-4 text-center">
            <span class="text-xl font-semibold text-yellow-400">₹490</span>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="overflow-hidden rounded-lg shadow-lg bg-gray-900 group">
          <img src="/public/images/img3.jpg" alt="Item 3" 
            class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="p-4 text-center">
            <span class="text-xl font-semibold text-yellow-400">₹600</span>
          </div>
        </div>

      </div>
    </div>
  `;

  // Append inside main content
  document.getElementById("page-content").appendChild(section);
}


// ____________________________________________________________________________________________________
