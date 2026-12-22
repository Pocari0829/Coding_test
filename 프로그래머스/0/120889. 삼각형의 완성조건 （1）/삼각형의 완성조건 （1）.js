function solution(sides) {
    let max =0;
    let index = 0;
    for(let i=0; i<sides.length; i++){
        if(sides[i]>max){
            max = sides[i];
            index = i;
        }
    }

    let sum =0;
    for(let i=0; i<sides.length; i++){
        if(index===i){
            continue;
        }
        sum += sides[i];
    }
    if(max<sum){
        return 1;
    }
    else return 2;
    return 0;
}