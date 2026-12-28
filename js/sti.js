// Adressen på serverdelen, regnet ud fra hvor denne fil ligger. Så virker spillet både i en undermappe og i roden
export const api = navn => new URL('../api/' + navn, import.meta.url).href;
