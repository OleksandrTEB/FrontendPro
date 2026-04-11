const quotes = [
    {
        text: "W życiu nie chodzi o unikanie burz, ale o nauczenie się tańczyć w deszczu.",
        author: "Vivian Greene"
    },
    {
        text: "Nie licz dni, spraw, by dni się liczyły.",
        author: "Muhammad Ali"
    },
    {
        text: "Największym błędem, jaki możesz popełnić, jest ustawiczne lękanie się, że jakiś popełnisz.",
        author: "Albert Einstein"
    },
    {
        text: "Sukces to nie ostateczny cel, porażka to nie ostateczna katastrofa.",
        author: "Winston Churchill"
    },
    {
        text: "Do szczęścia w życiu wystarczą pasja i miłość.",
        author: "Autor nieznany"
    }
];

let currentQuote;

function getRandomQuote() {
    currentQuote = Math.floor(Math.random() * quotes.length);

    return quotes[currentQuote];
}

function getNextQuote() {
    if (currentQuote >= quotes.length - 1) {
        currentQuote = 0;
    } else {
        currentQuote++;
    }

    return quotes[currentQuote];
}

function getPreviousQuote() {
    console.log(currentQuote)
    if (currentQuote <= 0) {
        currentQuote = quotes.length - 1;
    } else {
        currentQuote--;
    }

    return quotes[currentQuote];
}

function getCurrentIndex() {
    return currentQuote;
}

export { getRandomQuote, getNextQuote, getPreviousQuote, getCurrentIndex };

export default class QuotesOperations {
    constructor() {
        this.countTotalQuotes = quotes.length;
    }

    get totalQuotes() {
        return this.countTotalQuotes;
    }

    getRandomQuote() {
        return getRandomQuote()
    }

    getNextQuote() {
        return getNextQuote()
    }

    getPreviousQuote() {
        return getPreviousQuote()
    }

    getCurrentIndex() {
        return getCurrentIndex()
    }
}