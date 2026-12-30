document.querySelectorAll('[data-copy]').forEach((button) => {
	button.addEventListener('click', async () => {
		const text = document.getElementById(button.dataset.copy).textContent;

		try {
			await navigator.clipboard.writeText(text);
			button.textContent = 'Copied';
		} catch {
			button.textContent = 'Press ⌘C';
		}

		setTimeout(() => {
			button.textContent = 'Copy';
		}, 1500);
	});
});
