function redirect() {
	const url = document.URL.split('?url=');
	if (url.length !== 2) return;

	const query = decodeURIComponent(query[1]);
	if (!query.startsWith('/')) return;
	window.location.assign(query);
}

redirect();
