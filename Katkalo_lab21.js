function showCurrentTime() {
    const now = new Date();
    
    const days = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'п’ятниця', 'субота'];
    const months = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 
                    'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

    // Форматування годин, хвилин, секунд (додаємо нуль попереду)
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    
    const dayName = days[now.getDay()];
    const dayNum = String(now.getDate()).padStart(2, '0');
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();

    const result = `${hh}:${mm}:${ss}, ${dayName}, ${dayNum} ${monthName} ${year} року`;
    
    console.log("--- Поточний час ---");
    console.log(result);
    return result;
}

showCurrentTime();




function playGuessGame() {
    let playAgain = true;

    while (playAgain) {
        const targetNumber = Math.floor(Math.random() * 51); // 0-50
        let attempts = 0;
        let guessed = false;

        console.log(`%c Нова гра почалася! (Загадане число: ${targetNumber})`, "color: blue; font-weight: bold;");

        while (!guessed) {
            let userInput = prompt("Вгадайте число від 0 до 50:");
            
            if (userInput === null) return; 

            let userNum = parseInt(userInput);
            attempts++;
            
            const now = new Date();
            const timestamp = `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;

            if (userNum === targetNumber) {
                alert(`Вітаємо! За ${attempts} спроб ви вгадали число ${targetNumber}.`);
                guessed = true;
            } else {
                let diff = Math.abs(targetNumber - userNum);
                let hint = "";

                if (diff <= 5) hint = "гаряче";
                else if (diff <= 15) hint = "тепло";
                else hint = "холодно";

                alert(`Не вірно! Підказка: ${hint}`);
                
                console.log(`${timestamp} спроба ${attempts}: число ${userNum} - не вірно`);
            }
        }

        playAgain = confirm("Бажаєте зіграти ще раз?");
    }
}

playGuessGame();