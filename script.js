let voteA = 0;
let voteB = 0;

function vote(option) {
    if (option === 'A') {
        voteA++;
    } else if (option === 'B') {
        voteB++;
    }

    document.getElementById("result").innerText =
        `Votes: A = ${voteA} | B = ${voteB}`;
}
