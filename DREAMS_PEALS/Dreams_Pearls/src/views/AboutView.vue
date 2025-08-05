<template>
  <div class="p-6 md:p-12 bg-white text-gray-800">
    <div class="max-w-5xl mx-auto">
      <!-- Titre -->
      <h1 class="text-3xl md:text-4xl font-bold text-pink-600 mb-6 text-center">
        À propos de Dreams Pearls
      </h1>

      <!-- Image + Texte -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <img
          src="https://unsplash.it/600/400?image=1082"
          alt="Créatrice de bijoux"
          class="rounded shadow-lg"
        />
        <div>
          <h2 class="text-xl font-semibold mb-2">Notre passion, votre élégance</h2>
          <p class="mb-4">
            Chez <strong>Dreams Pearls</strong>, nous croyons que chaque perle raconte une histoire.
            Notre boutique artisanale propose des créations uniques, élégantes et faites avec amour,
            inspirées par la beauté naturelle et la force des femmes.
          </p>
          <p>
            Tous nos bijoux sont soigneusement conçus à la main, avec des matériaux de qualité et une
            attention particulière aux détails. Que vous cherchiez un cadeau ou un accessoire pour vous-même,
            vous trouverez ici une pièce qui vous correspond.
          </p>
        </div>
      </div>

      <!-- Valeurs -->
      <div class="mt-10">
        <h3 class="text-2xl font-bold text-pink-600 mb-4 text-center">Nos valeurs</h3>
        <ul class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <li class="bg-pink-50 p-4 rounded shadow hover:shadow-lg">
             <strong>Authenticité</strong><br />Des bijoux faits main, avec une vraie âme.
          </li>
          <li class="bg-pink-50 p-4 rounded shadow hover:shadow-lg">
             <strong>Qualité</strong><br />Des matériaux soigneusement sélectionnés.
          </li>
          <li class="bg-pink-50 p-4 rounded shadow hover:shadow-lg">
             <strong>Proximité</strong><br />Un service client chaleureux et disponible.
          </li>
        </ul>
      </div>

      <!-- Témoignages clients -->
      <div class="mt-16">
        <h3 class="text-2xl font-bold text-pink-600 mb-6 text-center">Ce que nos clients disent</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white shadow-md rounded p-6 text-center">
            <img
              src="https://unsplash.it/100/100?image=1005"
              alt="Client"
              class="w-16 h-16 rounded-full mx-auto mb-4"
            />
            <p class="italic">“J’ai commandé un bracelet pour ma sœur. Il est encore plus beau en vrai !”</p>
            <p class="mt-2 font-semibold text-pink-600">— Aïcha D.</p>
          </div>

          <div class="bg-white shadow-md rounded p-6 text-center">
            <img
              src="https://unsplash.it/100/100?image=1011"
              alt="Client"
              class="w-16 h-16 rounded-full mx-auto mb-4"
            />
            <p class="italic">“Une expérience client parfaite. Livraison rapide et bijoux magnifiques.”</p>
            <p class="mt-2 font-semibold text-pink-600">— Inès M.</p>
          </div>

          <div class="bg-white shadow-md rounded p-6 text-center">
            <img
              src="https://unsplash.it/100/100?image=1027"
              alt="Client"
              class="w-16 h-16 rounded-full mx-auto mb-4"
            />
            <p class="italic">“Je suis ravie de mes boucles d’oreilles, elles font sensation !”</p>
            <p class="mt-2 font-semibold text-pink-600">— Fatou B.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Pas de JS requis ici pour l’instant
</script>

<style scoped></style>
