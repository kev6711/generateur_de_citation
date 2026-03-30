const quotes = [
    "Le courage n'est pas l'absence de peur, mais la capacité de vaincre ce qui fait peur.",
    "La vraie richesse d'un homme en ce monde se mesure au bien qu'il a fait autour de lui.",
    "La beauté est dans les yeux de celui qui regarde.",
    "Deux choses sont infinies : l'Univers et la bêtise humaine. Mais en ce qui concerne l'Univers, je n'en ai pas encore acquis la certitude absolue.",
    "Qui veut la paix prépare la guerre.",
    "Fais de ta vie un rêve, et d'un rêve, une réalité.",
    "L'amour d'une mère pour son enfant ne connaît ni loi, ni pitié, ni limite. Il pourrait anéantir impitoyablement tout ce qui se trouve en travers de son chemin.",
    "La musique est la langue des émotions.",
    "Le souvenir, c'est la présence invisible.",
    "Le souvenir est le parfum de l'âme.",
];

const button = document.querySelector("button");
const quote = document.querySelector(".quote");

function generateRandomQuote() {
    randomIndex = Math.floor(Math.random() * quotes.length);
    quote.textContent = `"${quotes[randomIndex]}"`;
}

button.addEventListener("click", () => {
    generateRandomQuote();
});
