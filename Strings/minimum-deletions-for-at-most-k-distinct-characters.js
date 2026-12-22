var minDeletion = function(s, k) {
    let freq = {};
    let removed = 0;
    for(let ch of s){ 
        if(Object.hasOwn(freq,ch)){
            freq[ch]++;
        }
        else{
            freq[ch] = 1;
        }
    }
    let cr = Object.keys(freq).length;
    let cn = 0;
    let sorted = Object.entries(freq).sort((a,b)=> a[1]-b[1])
    if(k>=cr){
        return 0;
    }
    else{ // k< cr more charecters are their 
     let diff = Math.abs(cr - k);
     for(let i=0;i<diff;i++){
        let rn = sorted[i][1]
        cn+=rn;
     }
    } 
    return cn;
};