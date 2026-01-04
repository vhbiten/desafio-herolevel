const heroName = "VictorSuperCoder"
const heroExp = 15000
var heroCategory = ""

if (heroExp <= 1000){
    heroCategory = "Ferro"
} else if (heroExp >= 1001 & heroExp <= 2000){
    heroCategory = "Bronze"
} else if (heroExp >= 2001 & heroExp <= 5000){
    heroCategory = "Prata"
} else if (heroExp >= 5001 & heroExp <= 7000){
    heroCategory = "Ouro"
} else if (heroExp >= 7001 & heroExp <= 8000){
    heroCategory = "Platina"
} else if (heroExp >= 8001 & heroExp <= 9000){
    heroCategory = "Ascendente"
} else if (heroExp >= 9001 & heroExp <= 10000){
    heroCategory = "Imortal"
} else if (heroExp >= 10001){
    heroCategory = "Radiante"
}


console.log(`O Herói de nome ${heroName} tem ${heroExp} de Experiência e está no nível de ${heroCategory}`)