let head = document.querySelector('head')
head.innerHTML += `<style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: "Poppins", serif
        }

        body {
            background: #eef4fa;
            height: 100vh;
            width: 100vw;
            overflow-x: hidden;
            display: flex;
            align-items: center;
            flex-direction: column;
        }

        h1 {
            letter-spacing: 1px;
            margin-top: 50px;
            color: #1a2a44;
        }

        p {
            color: #577086;
        }

        .container {
            margin-top: 50px;
            width: 75%;
            height: 50%;
            display: flex;
            gap: 4%;
            /* background: #000; */
        }

        .img-side {
            width: 48%;
            height: 100%;
            /* background: #ffffff; */
        }

        .img-side img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 3%;
        }

        .text-side {
            border-radius: 3%;
            width: 48%;
            height: 100%;
            background: #ffffff;
        }

        .btns {
            width: 100%;
            height: 15%;
            display: flex;
        }

        .btns button {
        cursor: pointer;
            font-size: 1rem;
            width: 33.33%;
            border: none;
        }

        #btn1 {
            background: white;
            color: #1a2a44;
        }

        #btn2 {
            background: #e8f5fe;
            color: #6c97b6;
        }

        #btn3 {
            background: #d5dde9;
        }

        .description {
            padding: 25px 25px;
            width: 100%;
            height: 85%;
        }
        .description p {
            margin-top: 10px;
        }
        h3{
            letter-spacing: 3px;
            color: #1a2a44;
        }
            @media (max-width: 900px) {
    .container {
        width: 90%;
        height: auto;
        flex-direction: column;
    }

    .img-side {
        width: 100%;
        height: 250px;
    }

    .img-side img {
        height: 100%;
    }

    .text-side {
        width: 100%;
        height: auto;
    }

    .btns button {
        font-size: 0.9rem;
        padding: 10px 0;
    }

    .description {
        height: auto;
        padding: 20px;
    }

    .description p {
        margin-top: 10px;
    }
}

@media (max-width: 550px) {
    h1 {
        font-size: 1.7rem;
        margin-top: 30px;
    }

    p {
        font-size: 0.9rem;
        text-align: center;
        padding: 0 10px;
    }

    .img-side {
        height: 200px;
    }

    .btns button {
        font-size: 0.75rem;
    }
}

    </style>`
let body = document.querySelector('body')
body.innerHTML = `<h1>About</h1>
<p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic nemo, minima dolorem saepe.</p>
<div class="container">
    <div class="img-side">
        <img src="./img1.png" alt="">
    </div>
    <div class="text-side">
        <div class="btns">
            <button id="btn1">History</button>
            <button id="btn2">Vision</button>
            <button id="btn3">Goals</button>
        </div>
        <div class="description">
            <h3>History</h3>
            <p>I'm baby wolf pickled schlitz try-hard normcore marfa man bun mumblecore vice pop-up XOXO lomo kombucha glossier bicycle rights. Umami kinfolk salvia jean shorts offal venmo. Knausgaard tilde try-hard, woke fixie banjo man bun. Small batch tumeric mustache tbh wayfarers 8-bit shaman chartreuse tacos. Viral direct trade hoodie ugh chambray, craft beer pork belly flannel tacos single-origin coffee art party migas plaid pop-up.</p>
        </div>
    </div>
</div>`
let btns = document.querySelectorAll('.btns button').forEach(btn => {
    btn.addEventListener('click', () => {
        change(btn)
    })
})
function change(btn) {
    document.querySelectorAll('.btns button').forEach(btn => {
        btn.style.border = 'none'
    })
    btn.style.border = '2px solid blue'
    btn.style.borderRight = '0'
    if (btn.id == 'btn1') {
        let img = document.querySelector('.img-side img')
        img.src = './img1.png'
        let h = document.querySelector('.description h3')
        h.innerText = btn.innerText
        let p = document.querySelector('.description p')
        p.innerText = `I'm baby wolf pickled schlitz try-hard normcore marfa man bun mumblecore vice pop-up XOXO lomo kombucha glossier bicycle rights. Umami kinfolk salvia jean shorts offal venmo. Knausgaard tilde try-hard, woke fixie banjo man bun. Small batch tumeric mustache tbh wayfarers 8-bit shaman chartreuse tacos. Viral direct trade hoodie ugh chambray, craft beer pork belly flannel tacos single-origin coffee art party migas plaid pop-up.`
    }
    else if (btn.id == 'btn2') {
        let img = document.querySelector('.img-side img')
        img.src = './img2.png'
        let h = document.querySelector('.description h3')
        h.innerText = btn.innerText
        let p = document.querySelector('.description p')
        p.innerText = `I was scrolling through life like it’s a glitchy feed, sipping cheap iced coffee and pretending it’s some artisan brew from a hidden rooftop café. The sun felt like a ring light set to “main character mode,” and every pigeon in the street walked like it owned stock in the city. My headphones kept serving lo-fi beats that made even crossing the road feel cinematic. People rushed around like NPCs chasing side quests, while I drifted through the moment, half-dazed, half-inspired, wondering if the universe was soft-launching a new update or just lagging for dramatic effect.`
    }
    else if (btn.id == 'btn3') {
        let img = document.querySelector('.img-side img')
        img.src = './img3.png'
        let h = document.querySelector('.description h3')
        h.innerText = btn.innerText
        let p = document.querySelector('.description p')
        p.innerText = `The morning felt like a half-loaded game level, all quiet corners and soft colors, while I wandered around pretending to be the chillest version of myself. A stray breeze kept flipping my hair like it was auditioning for a shampoo ad, and the street vendors hummed their own background soundtrack. I watched a kid chase a plastic bag like it was a rare collectible, and honestly, his dedication kinda inspired me. Cars rolled by in slow motion, probably not actually slow but my brain was still buffering. Everything felt random but oddly connected, like the world was improvising and I just happened to spawn in the middle of it..`
    }
}
