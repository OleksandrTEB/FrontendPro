import Render from "./src/JS/ui.js";
import QuotesOperations from "./src/JS/quotesService.js";

const myRender = new Render();
const myQuotesOperations = new QuotesOperations();

const options = document.querySelector(".options");

options.addEventListener("click", (e) => {
    const role = e.target.dataset.role;

    switch (role) {
        case "random":
            myRender.renderQuote(myQuotesOperations.getRandomQuote());
            break;
        case "next":
            myRender.renderQuote(myQuotesOperations.getNextQuote());
            break;
        case "back":
            myRender.renderQuote(myQuotesOperations.getPreviousQuote());
            break;
    }
})

function init() {
    myRender.renderQuote(myQuotesOperations.getRandomQuote());
}

init()