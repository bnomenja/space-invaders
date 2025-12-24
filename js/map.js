export const gameData = {
    score: 0,
    startTime: 0,
    passedTime: 0,
    lives: 3,
    level: 1,
    isRunning: false,
}

const startGame = () => {

}

export const createGameBoard = () => {
    const wrapper = document.createElement("div")
    wrapper.className = "wrapper"

    const hud = document.createElement("div")
    hud.className = "data"

    const container = document.createElement("div")
    container.className = "container"

    wrapper.append(hud, container)
    document.body.append(wrapper)

    const level = document.createElement("span")
    level.className = "level"
    level.textContent = "Level: " + gameData.level
    hud.append(level)

    const startTime = document.createElement("span")
    time.className = "time"
    time.textContent = "Time: " + gameData.time
    hud.append(time)

    const score = document.createElement("span")
    score.className = "score"
    score.textContent = "Score: " + gameData.score
    hud.append(score)

    const lives = document.createElement("span")
    lives.className = "lives"
    lives.textContent = "Lives: "
    hud.append(lives)

    for (let i = 0; i < 3; i++) {
        const heart = document.createElement("img")
        heart.className = "heart"
        heart.src = "../assets/pictures/heart.png"
        lives.append(heart)
    }

    startGame()
}


