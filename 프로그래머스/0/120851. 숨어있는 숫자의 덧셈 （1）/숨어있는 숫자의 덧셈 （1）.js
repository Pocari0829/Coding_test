function solution(my_string) {
    var answer = 0;
    for(let c of my_string){
        if(c>="0" && c<="9"){
            answer += parseInt(c);
        }
    }
    return answer;
}