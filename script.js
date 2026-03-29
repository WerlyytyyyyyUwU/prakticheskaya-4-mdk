function search() {
  const input = document.getElementById('address');
  const address = input.value.trim();
  const container = document.getElementById('map-container');

  if (!address) {
    container.innerHTML = '<p>⚠️ Введите адрес!</p>';
    return;
  }

  // Просто показываем "карту" как iframe Google Maps (работает без ключа)
  const url = 'https://www.google.com/maps?q=' + encodeURIComponent(address);
  container.innerHTML = 
    <h3>Карта:</h3>
    <iframe 
      src="${url}" 
      width="100%" 
      height="400" 
      frameborder="0"
      style="border:1px solid #ccc; border-radius:4px;">
    </iframe>
  ;
}