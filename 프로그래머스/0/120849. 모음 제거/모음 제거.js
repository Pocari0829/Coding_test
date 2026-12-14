function solution(my_string) {
    let vowel = ["a","e","i","o","u"];
    var answer = "";
    
    for(let c of my_string){
        let isvowel = false
        for(let i=0; i<vowel.length; i++){
            if(c==vowel[i]){
                isvowel = true;
            }
        }
        if(!isvowel)
        answer+=c;
    }
    
    return answer;
}