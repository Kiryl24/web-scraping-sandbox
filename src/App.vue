<template>
  <div id="sandbox">
    <header>
      <h1>Laboratorium Web Scrapingu</h1>
      <p>Analityka Biznesowa i Big Data - Rocznik 2025/2026 [cite: 3]</p>
    </header>

    <main class="responsive-grid">
      <section class="card data-table-container">
        <h2>Dane do ekstrakcji (Cw3) </h2>
        <div class="table-wrapper">
          <table>
            <thead>
            <tr>
              <th>Produkt</th>
              <th>Cena</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="i in 3" :key="i" class="product-row">
              <td class="name">Produkt {{ i }}</td>
              <td class="price">{{ i * 100 }} PLN</td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <h2>Multimedia (Cw2) </h2>
        <div class="media-box">
          <p>Zdjęcie testowe:</p>
          <img src="/sample.png" alt="Test" class="img-fluid">

          <p>Odtwarzacz Audio:</p>
          <audio controls class="audio-player">
            <source src="/sample.mp3" type="audio/mpeg">
            Twoja przeglądarka nie obsługuje elementu audio.
          </audio>
        </div>
      </section>
    </main>

    <div v-if="showCaptcha" class="captcha-overlay">
      <div class="captcha-box">
        <h3>Weryfikacja bota (Cw6) </h3>
        <p>Ile to 3 + 2?</p>
        <input v-model="captchaInput" type="number">
        <button @click="showCaptcha = false">Odblokuj</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const showCaptcha = ref(false)
const captchaInput = ref(null)

onMounted(() => {
  setTimeout(() => { showCaptcha.value = true }, 2000)
})
</script>

<style scoped>
/* Responsywność i Stylizacja */
#sandbox {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

/* Grid dopasowujący się do ekranu: 1 kolumna na mobile, 2 na desktopie */
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.card {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
}

.table-wrapper {
  overflow-x: auto; /* Przewijanie tabeli na małych ekranach */
}

table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #ccc; padding: 10px; text-align: left; }

.img-fluid {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
}

.audio-player {
  width: 100%; /* Odtwarzacz dopasowuje się do szerokości kontenera */
  margin-top: 10px;
}

.captcha-overlay {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.9);
  display: flex; justify-content: center; align-items: center;
  z-index: 1000;
}

.captcha-box {
  background: white; padding: 20px; border-radius: 10px;
  width: 90%; max-width: 400px; text-align: center;
}
</style>