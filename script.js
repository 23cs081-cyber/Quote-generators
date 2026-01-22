const quotes = [
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.", author: "Winston Churchill" },
    { text: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "You learn more from failure than from success.", author: "Unknown" },
    { text: "Success is not final; failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" }
];

// Function to generate random quote
function generateQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    let quoteObj = quotes[randomIndex];

    document.getElementById("quote").innerText = `"${quoteObj.text}"`;
    document.getElementById("author").innerText = `— ${quoteObj.author}`;}
