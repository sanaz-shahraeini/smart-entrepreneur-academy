try {
  const preferences = JSON.parse(localStorage.getItem('smartEntrepreneur:v1'));
  if (preferences?.dark === true) document.documentElement.classList.add('dark');
  if ([0, 1, 2].includes(preferences?.size)) {
    document.documentElement.style.fontSize = [16, 18, 20][preferences.size] + 'px';
  }
} catch {
  // Use the default theme when browser storage is unavailable or invalid.
}
