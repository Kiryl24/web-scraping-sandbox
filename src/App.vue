<template>
  <div id="sandbox">
    <header class="main-header">
      <h1>Laboratorium Web Scrapingu</h1>

      <p class="instructor">
        Osoba odpowiedzialna:
        <a href="https://wsiz.edu.pl/kadra-akademicka/mgr-inz-jakub-kiryla/" target="_blank" class="profile-link">
          mgr inż. Jakub Kiryła
        </a>
      </p>
    </header>

    <main class="responsive-grid">
      <section class="card table-section">
        <h2>Dane do ekstrakcji (Tabela HTML)</h2>
        <div class="table-container">
          <table id="product-table">
            <thead>
            <tr>
              <th>ID</th>
              <th>Produkt</th>
              <th>Cena</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="p in products" :key="p.id" class="product-row">
              <td class="p-id">{{ p.id }}</td>
              <td class="p-name">{{ p.name }}</td>
              <td class="p-price">{{ p.price }} PLN</td>
            </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="card media-section">
        <h2>Zasoby Multimedialne</h2>
        <div class="media-content">
          <div class="media-item">
            <p>Zdjęcie statyczne (sample.png):</p>
            <img src="/sample.png" alt="Sztuczne dane graficzne" class="responsive-img">
          </div>
          <div class="media-item">
            <p>Odtwarzacz Audio (sample.mp3):</p>
            <audio controls class="full-width-audio">
              <source src="/sample.mp3" type="audio/mpeg">
              Twoja przeglądarka nie obsługuje elementu audio.
            </audio>
          </div>
        </div>
      </section>

      <section class="card form-section">
        <h2>Interakcja z Botem</h2>
        <div class="input-group">
          <label for="test-input">Pole tekstowe (test send_keys):</label>
          <input type="text" id="test-input" placeholder="Wpisz cokolwiek..." v-model="formText">
          <button id="test-button" @click="formSubmitted = true">Kliknij mnie</button>
          <p v-if="formSubmitted" id="success-msg">Działanie wykonane poprawnie!</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <p>Pamiętaj o sprawdzeniu pliku <strong>/robots.txt</strong> przed rozpoczęciem crawlowania.</p>
    </footer>

    <transition name="fade">
      <div v-if="showCaptcha" class="captcha-overlay">
        <div class="captcha-box">
          <h3>Weryfikacja bota</h3>
          <p>Ile to jest <strong>3 + 2</strong>?</p>
          <input v-model="captchaInput" type="number" id="captcha-answer" placeholder="Wynik">
          <button @click="verifyCaptcha">Odblokuj dostęp</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const products = ref([
  { id: 1, name: "Produkt 1", price: 100 },
  { id: 2, name: "Produkt 2", price: 200 },
  { id: 3, name: "Produkt 3", price: 300 }
]);

const showCaptcha = ref(false);
const captchaInput = ref(null);
const formText = ref("");
const formSubmitted = ref(false);

onMounted(() => {

  setTimeout(() => {
    showCaptcha.value = true;
  }, 2500);
});

const verifyCaptcha = () => {
  if (captchaInput.value == 5) {
    showCaptcha.value = false;
  } else {
    alert("Błędny wynik!");
  }
};
</script>

<style scoped>
#sandbox {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px;
  color: #333;
}

.main-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: #f0f4f8;
  border-radius: 12px;
}

.profile-link {
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
}

.profile-link:hover {
  text-decoration: underline;
  color: #0056b3;
}

.subtitle { font-size: 1.2rem; color: #555; margin: 5px 0; }
.year { font-weight: bold; color: #2c3e50; }

.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  border: 1px solid #e1e8ed;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.table-container { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; margin-top: 10px; }
th, td { border: 1px solid #dee2e6; padding: 12px; text-align: left; }
th { background-color: #f8f9fa; }

.responsive-img { max-width: 100%; height: auto; border-radius: 8px; margin: 10px 0; }
.full-width-audio { width: 100%; margin-top: 10px; }

.captcha-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.85); display: flex; justify-content: center; align-items: center; z-index: 9999;
}
.captcha-box { background: white; padding: 30px; border-radius: 15px; text-align: center; width: 90%; max-width: 400px; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>