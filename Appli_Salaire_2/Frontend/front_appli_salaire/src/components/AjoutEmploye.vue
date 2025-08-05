<script setup>
  import { ref } from 'vue'
  
  // Données employé
  const employe = ref({
    nom: '',
    date_embauche: '',
    salaire_base: 0
  })
  
  // Saisie mensuelle
  const saisie = ref({
    mois: '',
    heures_normales: 0,
    heures_conge: 0,
    ventes: 0
  })
  
  // Résultat de paie
  const paie = ref(null)
  
  // Historique simple
  const historique = ref([])
  
  // Ajouter employé (dans une base réelle, ce serait une API)
  function ajouterEmploye() {
    alert('Employé ajouté / modifié : ' + employe.value.nom)
  }
  
  // Calcul de paie
  function calculerPaie() {
    const heures = saisie.value.heures_normales
    const conge = saisie.value.heures_conge
    const ventes = saisie.value.ventes
    const salaire_base = employe.value.salaire_base
  
    let prime = 0
    if (ventes >= 10) {
      prime = 50000 + Math.floor((ventes - 10) / 5) * 10000
    }
  
    const total = salaire_base + heures + 500 + conge + 250 + prime
  
    paie.value = {
      nom: employe.value.nom,
      mois: saisie.value.mois,
      salaire_base,
      heures,
      conge,
      prime,
      total
    }
  
    historique.value.push({
      ...paie.value
    })
  }
  
  // Export PDF (placeholder)
  function genererPDF() {
    alert("Fonction d'export PDF à implémenter avec jsPDF ou autre.")
  }
</script>

<template>
    <div class="form-container">
      <h2>Gestion des salaires</h2>
  
      <!-- 3.1 Gestion Employé -->
      <section>
        <h3>🧑 Informations de l’employé</h3>
        <label>Nom :
          <input v-model="employe.nom" type="text" />
        </label>
        <label>Date d’embauche :
          <input v-model="employe.date_embauche" type="date" />
        </label>
        <label>Salaire de base (F CFA) :
          <input v-model.number="employe.salaire_base" type="number" />
        </label>
        <button @click="ajouterEmploye">Ajouter / Modifier Employé</button>
      </section>
  
      <!-- 3.2 Saisie mensuelle -->
      <section>
        <h3>📅 Saisie mensuelle</h3>
        <label>Mois :
          <input v-model="saisie.mois" type="month" />
        </label>
        <label>Heures normales :
          <input v-model.number="saisie.heures_normales" type="number" />
        </label>
        <label>Heures de congé :
          <input v-model.number="saisie.heures_conge" type="number" />
        </label>
        <label>Nombre de ventes :
          <input v-model.number="saisie.ventes" type="number" />
        </label>
        <button @click="calculerPaie">Calculer Paie</button>
      </section>
  
      <!-- 3.3 Résultat calcul -->
      <section v-if="paie">
        <h3>💰 Résultat de la paie</h3>
        <p>Heures normales : {{ paie.heures * 500 }} F</p>
        <p>Congés : {{ paie.conge * 250 }} F</p>
        <p>Prime : {{ paie.prime }} F</p>
        <p>Salaire de base : {{ paie.salaire_base }} F</p>
        <h4>Total Net : {{ paie.total }} F</h4>
  
        <!-- 3.5 Génération PDF (optionnel) -->
        <button @click="genererPDF">📄 Exporter en PDF</button>
      </section>
  
      <!-- 3.4 Historique (simplifié) -->
      <section>
        <h3>📜 Historique des paies</h3>
        <ul>
          <li v-for="(item, index) in historique" :key="index">
            {{ item.nom }} - {{ item.mois }} : {{ item.total }} F
          </li>
        </ul>
      </section>
    </div>
</template>
  
  
<style scoped>
  .form-container {
    max-width: 600px;
    margin: auto;
    padding: 1rem;
    border: 1px solid #ccc;
    border-radius: 8px;
  }
  section {
    margin-bottom: 1.5rem;
  }
  label {
    display: block;
    margin: 0.5rem 0;
  }
  input {
    width: 100%;
    padding: 0.3rem;
  }
  button {
    margin-top: 0.5rem;
    padding: 0.4rem 1rem;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
  }
</style>