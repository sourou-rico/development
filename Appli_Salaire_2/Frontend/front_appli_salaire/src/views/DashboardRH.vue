<script setup>
import HeaderApp from '@/components/HeaderApp.vue'
import { ref, computed } from 'vue'

const sidebarOpen = ref(false)
const search = ref('')
const rowsPerPage = ref(10)

const salaries = ref([
  { id: 1, prenom: 'Alexandre', nom: 'Marais', salaireNet: 1500, autorisation: 30, soldeDisponible: 450, active: true },
  { id: 2, prenom: 'Jean', nom: 'Bach', salaireNet: 5000, autorisation: 30, soldeDisponible: 1500, active: true },
  { id: 3, prenom: 'Hubert', nom: 'Marie', salaireNet: 2400, autorisation: 30, soldeDisponible: 720, active: false },
  { id: 4, prenom: 'Benjamin', nom: 'Lecomte', salaireNet: 2500, autorisation: 30, soldeDisponible: 750, active: true },
  { id: 5, prenom: 'Pierre-Louis', nom: 'Austin', salaireNet: 5000, autorisation: 30, soldeDisponible: 1500, active: true },
  { id: 6, prenom: 'Gary', nom: 'James', salaireNet: 5000, autorisation: 30, soldeDisponible: 1500, active: true },
  { id: 7, prenom: 'Emmanuel', nom: 'Solar', salaireNet: 4000, autorisation: 30, soldeDisponible: 1200, active: true },
])

// Filtrer les salariés en fonction de la recherche
const filteredSalaries = computed(() => {
  if (!search.value) return salaries.value
  return salaries.value.filter((s) =>
    (s.prenom + ' ' + s.nom).toLowerCase().includes(search.value.toLowerCase())
  )
})
</script>


<template>
  <HeaderApp />
  <div class="flex flex-col min-h-screen bg-gray-100">
    <div class="flex">
      <!-- Sidebar -->
      <aside :class="['bg-gradient-to-br h-screen from-[#003333] to-[#002222] text-white flex flex-col justify-between fixed md:static md:translate-x-0 transition-transform duration-300 z-50',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',]" class="w-64 h-full">
        <div>
          
          <div class="p-6">
            <div class="mb-8">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
                  CZ
                </div>
                <div>
                  <div class="font-semibold">Campbell Zeus</div>
                  <div class="text-sm text-gray-300">Respo RH</div>
                </div>
              </div>
            </div>
            <nav class="space-y-4">
              <div class="hover:bg-[#476468] p-3 rounded-lg cursor-pointer flex items-center">
                <span class="material-icons mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#ffffff" d="M3 13h8V3H3zm0 8h8v-6H3zm10 0h8V11h-8zm0-18v6h8V3z" />
                  </svg>
                </span> Tableau de bord
              </div>
              <div class="hover:bg-[#476468] p-3 rounded-lg cursor-pointer flex items-center">
                <span class="material-icons mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16">
                    <path fill="#ffffff"
                      d="M8 8a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5m-4.844 3.763c.16-.629.44-1.21.813-1.72a2.5 2.5 0 0 0-2.725 1.377c-.136.287.102.58.418.58h1.449q.015-.116.045-.237m9.691 0q.03.12.046.237h1.446c.316 0 .554-.293.417-.579a2.5 2.5 0 0 0-2.722-1.378c.374.51.653 1.09.813 1.72M14 7.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0M3.5 9a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3M5 13c-.552 0-1.013-.455-.876-.99a4.002 4.002 0 0 1 7.753 0c.136.535-.324.99-.877.99z" />
                  </svg>
                </span> Gestions des employés
              </div>
              <div class="hover:bg-[#476468] p-3 rounded-lg cursor-pointer flex items-center">
                <span class="material-icons mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16">
                    <path fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M7.25 14.25h-4.5V1.75h10.5v7.5m-3.5 3.5l1.5 1.5l3-2.5m-8.5-4h4.5m-4.5 3h1.5m-1.5-6h4.5" />
                  </svg>
                </span> Bulletins de paies
              </div>
              <a href="#" class="hover:bg-[rgb(71,100,104)] p-3 rounded-lg flex items-center  cursor-pointer">
                <span class="material-icons mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 48 48">
                    <path fill="#ffffff" fill-rule="evenodd"
                      d="M24.039 6c-4.517 0-8.632 1.492-11.067 2.711q-.33.165-.616.322c-.378.206-.7.398-.956.567l2.77 4.078l1.304.519c5.096 2.571 11.93 2.571 17.027 0l1.48-.768L36.6 9.6a16 16 0 0 0-1.689-.957C32.488 7.437 28.471 6 24.04 6m-6.442 4.616a25 25 0 0 1-2.901-.728C16.978 8.875 20.377 7.8 24.04 7.8c2.537 0 4.936.516 6.92 1.17c-2.325.327-4.806.882-7.17 1.565c-1.86.538-4.034.48-6.192.081m15.96 5.064l-.246.124c-5.606 2.828-13.042 2.828-18.648 0l-.233-.118C6.008 24.927-.422 41.997 24.039 41.997S41.913 24.61 33.557 15.68M23 24a2 2 0 1 0 0 4zm2-2v-1h-2v1a4 4 0 0 0 0 8v4c-.87 0-1.611-.555-1.887-1.333a1 1 0 1 0-1.885.666A4 4 0 0 0 23 36v1h2v-1a4 4 0 0 0 0-8v-4c.87 0 1.611.555 1.887 1.333a1 1 0 1 0 1.885-.666A4 4 0 0 0 25 22m0 8v4a2 2 0 1 0 0-4"
                      clip-rule="evenodd" />
                  </svg>
                  <router-link to="employe"></router-link>
                </span> Salariés
              </a>
              <div class="hover:bg-[#476468] p-3 rounded-lg cursor-pointer flex items-center">
                <span class="material-icons mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#ffffff"
                      d="M12 21q-3.45 0-6.012-2.287T3.05 13H5.1q.35 2.6 2.313 4.3T12 19q2.925 0 4.963-2.037T19 12t-2.037-4.962T12 5q-1.725 0-3.225.8T6.25 8H9v2H3V4h2v2.35q1.275-1.6 3.113-2.475T12 3q1.875 0 3.513.713t2.85 1.924t1.925 2.85T21 12t-.712 3.513t-1.925 2.85t-2.85 1.925T12 21m2.8-4.8L11 12.4V7h2v4.6l3.2 3.2z" />
                  </svg>
                </span>Historique de paie
              </div>
              <div class="hover:bg-[#476468] p-3 rounded-lg cursor-pointer flex items-center">
                <span class="material-icons mr-3"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
                    viewBox="0 0 24 24">
                    <path fill="#ffffff" fill-rule="evenodd"
                      d="M14.208 4.83q.68.21 1.3.54l1.833-1.1a1 1 0 0 1 1.221.15l1.018 1.018a1 1 0 0 1 .15 1.221l-1.1 1.833q.33.62.54 1.3l2.073.519a1 1 0 0 1 .757.97v1.438a1 1 0 0 1-.757.97l-2.073.519q-.21.68-.54 1.3l1.1 1.833a1 1 0 0 1-.15 1.221l-1.018 1.018a1 1 0 0 1-1.221.15l-1.833-1.1q-.62.33-1.3.54l-.519 2.073a1 1 0 0 1-.97.757h-1.438a1 1 0 0 1-.97-.757l-.519-2.073a7.5 7.5 0 0 1-1.3-.54l-1.833 1.1a1 1 0 0 1-1.221-.15L4.42 18.562a1 1 0 0 1-.15-1.221l1.1-1.833a7.5 7.5 0 0 1-.54-1.3l-2.073-.519A1 1 0 0 1 2 12.72v-1.438a1 1 0 0 1 .757-.97l2.073-.519q.21-.68.54-1.3L4.27 6.66a1 1 0 0 1 .15-1.221L5.438 4.42a1 1 0 0 1 1.221-.15l1.833 1.1q.62-.33 1.3-.54l.519-2.073A1 1 0 0 1 11.28 2h1.438a1 1 0 0 1 .97.757zM12 16a4 4 0 1 0 0-8a4 4 0 0 0 0 8" />
                  </svg></span> Paramètre
              </div>
            </nav>
          </div>
        </div>

      </aside>

      <!-- Main Content -->
      <div class="flex-1 flex flex-col">
        <!-- Mobile Navbar -->
        <div class="md:hidden flex justify-between items-center p-4 bg-white shadow">
          <button @click="sidebarOpen = !sidebarOpen" class="text-gray-700">
            <span class="material-icons text-3xl">menu</span>
          </button>
          <h1 class="text-xl font-bold">NessPay</h1>
          <div></div>
        </div>
        <!-- Content -->
        <main class="p-6 flex-1 overflow-y-auto">
          <!-- Header -->
          <div class="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
            <h1 class="text-2xl font-bold text-gray-700">Salariés</h1>
            <div class="flex flex-col md:flex-row gap-2">
              <button
                class="bg-white border px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-200 w-full md:w-auto">Exporter</button>
              <button
                class="bg-yellow-400 px-4 py-2 rounded-lg font-bold hover:bg-yellow-300 w-full md:w-auto">Ajouter</button>
            </div>
          </div>
          <!-- Search Bar -->
          <div class="relative flex items-center mb-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="absolute w-5 h-5 top-2.5 left-3 text-gray-400"
          >
            <path
              fill-rule="evenodd"
              d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
              clip-rule="evenodd"
            />
          </svg>

          <input
            class="w-full bg-white placeholder:text-gray-400 text-gray-800 text-sm border border-gray-300 rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-300"
            placeholder="Rechercher..."
          />

          <button
            class="hover:bg-[#476468] ml-2 rounded-full bg-gradient-to-br from-[#003333] to-[#002222] text-white px-4 py-2 text-sm "
          >
            Search
          </button>
        </div>
          <!-- Table -->
          <div class="bg-white rounded-lg shadow overflow-x-auto">
            <table class="min-w-full">
              <thead class="bg-gray-100 text-gray-700">
                <tr>
                  <th class="p-4 text-left">
                    <input type="checkbox" />
                  </th>
                  <th class="p-4 text-left">Prénom</th>
                  <th class="p-4 text-left">Nom</th>
                  <th class="p-4 text-left">Salaire net</th>
                  <th class="p-4 text-left">Autorisation</th>
                  <th class="p-4 text-left">Solde disponible</th>
                  <th class="p-4 text-left">Activation</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="salarie in filteredSalaries" :key="salarie.id" class="border-t">
                  <td class="p-4">
                    <input type="checkbox" />
                  </td>
                  <td class="p-4">{{ salarie.prenom }}</td>
                  <td class="p-4">{{ salarie.nom }}</td>
                  <td class="p-4">{{ salarie.salaireNet }} €</td>
                  <td class="p-4">{{ salarie.autorisation }}%</td>
                  <td class="p-4">{{ salarie.soldeDisponible }} €</td>
                  <td class="p-4">
                    <input type="checkbox" class="accent-yellow-400" v-model="salarie.active" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <!-- Pagination -->
          <div class="flex justify-end items-center mt-6 space-x-4 text-gray-600">
            <select v-model="rowsPerPage" class="border p-2 rounded-lg">
              <option>10</option>
              <option>50</option>
              <option>100</option>
            </select>
            <div class="space-x-2">
              <button class="px-3 py-1 border rounded hover:bg-gray-200">&lt;</button>
              <button class="px-3 py-1 border rounded hover:bg-gray-200">1</button>
              <button class="px-3 py-1 border rounded hover:bg-gray-200">2</button>
              <button class="px-3 py-1 border rounded hover:bg-gray-200">3</button>
              <button class="px-3 py-1 border rounded hover:bg-gray-200">&gt;</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>



<style scoped>
.material-icons {
  font-size: 20px;
}
</style>