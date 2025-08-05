<script setup>
  import { ref } from 'vue'
  
  // Variables réactives
  const username = ref('admin@gmail.com')
  const password = ref('admin12345')

  const activeCon = ref('')

    // Entrée de l'utilisateur
  const user = ref('')
  const pasw = ref('')
  
  // Fonction pour soumettre
  function Login() {
    // vérifier que le mot de passe et le username correspondent aux entrées de l'utilisateur
    if (username.value === user.value && password.value === pasw.value) {
        activeCon.value = 'Connexion réussie !'
    }else{
        activeCon.value = 'Username ou Password incorrect !'
    }
     // Vider les champs immédiatement après la soumission
    user.value = ""
    pasw.value = ""   
    
    // // Vider les champs après un délai (2 secondes)
    // setTimeout(() => {
    //     user.value = ""
    //     pasw.value = ""
    // }, 2000) 
  }
</script>
  



<template>
    <div class="min-h-screen flex items-center justify-center">
      <div class="bg-transparent p-20 rounded-lg shadow-lg w-full max-w-md  bg-gradient-to-br from-[#003333] to-[#002222]">
        <h2 class="text-center text-white text-2xl font-bold mb-8">USER LOGIN</h2>
        
        <form>
          <!-- Username Field -->
          <div class="relative mb-6">
            <input  
              v-model="user"
              type="text"
              placeholder="  Username"
              class="w-full ml-1 py-3 pl-12 pr-4 rounded-full bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div class="absolute left-0 top-1/2 bg-white rounded-full w-12 h-12 transform -translate-y-1/2 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" class="mx-auto my-1.5"  width="34" height="34" viewBox="0 0 24 24"><path fill="#476468" d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4"/></svg>
            </div>
          </div>
  
          <!-- Password Field -->
          <div class="relative mb-8">
            <input
              v-model="pasw"
              type="password"
              placeholder="Password"
              class="w-full py-3 pl-4 pr-12 rounded-full bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div class="absolute right-0 top-1/2 bg-white rounded-full w-12 h-12 transform -translate-y-1/2 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" class="mx-auto my-2" width="30" height="30" viewBox="0 0 24 24"><path fill="#476468" d="M12 17a2 2 0 0 0 2-2a2 2 0 0 0-2-2a2 2 0 0 0-2 2a2 2 0 0 0 2 2m6-9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3"/></svg>
            </div>
          </div>
  
          <!-- Login Button -->
          <router-link to="dashboard" @click.prevent="Login" class=" py-3 w-full text-center rounded-full inline-block  bg-white text-gray-800 font-bold hover:shadow-2xl hover:bg-[#476468] hover:text-white">
            LOGIN
          </router-link>

          <!-- message de connexion -->
          <p v-if="activeCon" class="text-white mt-5 text-center">{{ activeCon }}</p>
        </form>
      </div>
    </div>
  </template>
  
  

 
  