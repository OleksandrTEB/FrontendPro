import QuotesOperations from "./quotesService.js";

const myQuotesOperations = new QuotesOperations();

const textQuote = document.querySelector(".text");
const authorQuote = document.querySelector(".author > i");
const currentNumber = document.querySelector(".current_number");

function renderQuote(quote) {
    textQuote.textContent = quote.text;
    authorQuote.textContent = quote.author;

    renderQuoteIndex(myQuotesOperations.getCurrentIndex(), myQuotesOperations.totalQuotes)
}

function renderQuoteIndex(index, total) {
    currentNumber.textContent = `Цитата ${index + 1} з ${total}`;
}

export default class Render {
    renderQuote(quote) {
        renderQuote(quote)
    }
}