document.addEventListener('DOMContentLoaded', () => {
    let oxygen = 100;
    let currentCamIndex = 0;
    const screen = document.getElementById('screen');
    const O2Text = document.getElementById('O2-level');
    const camName = document.getElementById('cam-name');

    const images = [
        "photo_2026-05-08_23-26-45.jpg",
        "mars_no_amogus.png",
        "mars_no_amogus2.png"
    ];

    //Початкова камера
    screen.style.backgroundImage = `url('${images[0]}')`;

    //Перемикання камер
    document.querySelectorAll('.btn-cam').forEach((btn, index) => {
        btn.onclick = () => {
            if (oxygen <= 0) {
                return;
            }
            currentCamIndex = index;
            screen.style.backgroundImage = `url('${images[index]}')`;
            camName.innerText = `CAM 0${index + 1}`;


            if (index === 0 && Math.random() > 0.7) { //Рандомний шанс появи аномалії на першій камері
                screen.style.backgroundImage = "url('photo_2026-05-08_23-26-39.jpg')";
            }
            if (index === 1 && Math.random() > 0.7) { //Рандомний шанс появи аномалії на другій камері
                screen.style.backgroundImage = "url('mars_white_amogus.png')";
            }
            if (index === 2 && Math.random() > 0.7) { //Рандомний шанс появи аномалії на третій камері
                screen.style.backgroundImage = "url('mars_yellow_amogus.png')";
            }
        };
    });

    document.getElementById('btn-vision').onclick = () => {
        screen.classList.toggle('night-vision');
    };

    setInterval(() => {
        if (oxygen > 0) {
            oxygen--;
            O2Text.innerText = oxygen;

            if (oxygen < 20) { //Перевірка на низький рівень кисню
                screen.classList.add('low-oxygen-gray');
            } else {
                screen.classList.remove('low-oxygen-gray');
            }
        } else {
            document.getElementById('alert-msg').innerText = "КРИТИЧНА ПОМИЛКА: КИСЕНЬ ВИЧЕРПАНО!"; //Що твориться коли кисень = 0
            document.getElementById('alert-msg').style.color = "red";
            screen.style.backgroundImage = "none";
            screen.style.backgroundColor = "black";
            screen.classList.remove('low-oxygen-gray'); //Фільтр вимикається, бо екран і так чорний
        }
    }, 1000);

    document.getElementById('btn-refill').onclick = () => {
        if (oxygen <= 0) { //Якщо кисень закінчився, додається по 5% за клік
            oxygen = oxygen + 5;
            document.getElementById('alert-msg').innerText = "СИСТЕМИ ВІДНОВЛЮЮТЬСЯ...";
            document.getElementById('alert-msg').style.color = "rgb(0, 255, 0)";
            screen.style.backgroundImage = `url('${images[currentCamIndex]}')`;

        } else if (oxygen < 20) { //Якщо кисень відновлюється, але його все ще мало (менше 20%), то продовжується додавати по 5% за клік
            
            oxygen = oxygen + 5;
        } else { //Якщо в системі вже є 20% або більше, то додається як звичайно, по 20% за клік, щоб швидше відновити кисень до 100%            
            oxygen = oxygen + 20;
            document.getElementById('alert-msg').innerText = "СИСТЕМИ В НОРМІ";
        }       
        if (oxygen > 100) { //Перевірка, для того, щоб кисень не став більше 100%
            oxygen = 100;
        }

        O2Text.innerText = oxygen;
    };
});
