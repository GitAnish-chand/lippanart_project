export function createLoginAndFooter() {
    const pageContent = document.getElementById("page-content");
  
    // ✅ Login Section
    const loginSection = document.createElement("section");
    loginSection.id = "login-section";
    loginSection.className = "relative z-10 py-16 px-6 bg-black/50 text-white";
  
    loginSection.innerHTML = `
      <div class="max-w-md mx-auto bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h2 class="text-2xl font-bold mb-6 text-center">Login to Your Account</h2>
        <form class="space-y-4">
          <div>
            <label class="block text-sm mb-2">Email</label>
            <input type="email" placeholder="Enter your email" 
              class="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" required>
          </div>
          <div>
            <label class="block text-sm mb-2">Password</label>
            <input type="password" placeholder="Enter your password" 
              class="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400" required>
          </div>
          <button type="submit" 
            class="w-full bg-yellow-400 text-black font-bold py-2 rounded-lg hover:bg-yellow-500 transition">
            Login
          </button>
        </form>
      </div>
    `;
  
    // ✅ Footer Section
    const footer = document.createElement("footer");
    footer.className = "bg-black text-gray-400 py-6 mt-10 text-center";
    footer.innerHTML = `
      <p>&copy; ${new Date().getFullYear()} Lippan Art. All rights reserved.</p>
      <div class="mt-2 flex justify-center gap-6">
        <a href="#" class="hover:text-white">Privacy Policy</a>
        <a href="#" class="hover:text-white">Terms</a>
        <a href="#" class="hover:text-white">Contact</a>
      </div>
    `;
  
    // ✅ Append sections
    pageContent.appendChild(loginSection);
    pageContent.appendChild(footer);
  }
  