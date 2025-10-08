
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
      .then(() => console.log('Service Worker zarejestrowany'))
      .catch(error => console.log('Błąd SW:', error));
  }