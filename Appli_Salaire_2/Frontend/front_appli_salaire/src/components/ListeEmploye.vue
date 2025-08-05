<script setup>
import { ref, onMounted } from 'vue';

const employes = ref([]);

function formatDate(dateStr) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('fr-FR', options);
}

async function fetchEmployes() {
  try {
    const response = await fetch('http://localhost:3000/api/employes');
    if (!response.ok) throw new Error('Erreur API');
    employes.value = await response.json();
  } catch (error) {
    console.error('Erreur lors du chargement des employés :', error);
  }
}

onMounted(() => {
  fetchEmployes();
});
</script>

<template>
  <div>
    <h2>Liste des employés</h2>
    <table border="1" cellpadding="5" cellspacing="0">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Salaire de base (F CFA)</th>
          <th>Date d'embauche</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="employe in employes" :key="employe.id">
          <td>{{ employe.nom }}</td>
          <td>{{ employe.salaire_base }}</td>
          <td>{{ formatDate(employe.date_embauche) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>



<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}
th, td {
  padding: 8px;
  text-align: left;
}
thead {
  background-color: #f2f2f2;
}
</style>
