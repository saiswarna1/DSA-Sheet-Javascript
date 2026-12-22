


var compareVersion = function(version1, version2) {
    //first -> we will normalise the versions revisions to equal please 
    let revised = normaliseVersions(version1, version2);
    // normalisation is done 
    version1 = revised[0];
    version2 = revised[1];
    //split it to various based on the following 
    let varr1 = version1.split('.');
    let varr2 = version2.split('.');

    //check each revision please 
    for(let i = 0;i<varr1.length;i++){
        //version1 < version 2 -1
        // version 1 > version 2 1
        let num1 = Number(varr1[i]);
        let num2 = Number(varr2[i]);
        
        if(num1 > num2){
            return 1
        }
        if(num1 < num2){
            return -1
        }
    }
    return 0
};

function normaliseVersions(version1, version2) {
    let v1 = version1.split('.')
    let v2 = version2.split('.')
    if(v1.length > v2.length){
        //increase v2 with the following .0 additions
        let n1 = v1.length - v2.length //bug - small 
        for(let i=0;i<n1;i++){
            version2 = version2 +'.0'
        }
    }
    if(v2.length>v1.length){
        let n2 = v2.length - v1.length
         for(let i=0;i<n2;i++){
        version1 = version1 + '.0';
         }
    }
    if(v1.length == v2.length){
        return [version1,version2];
    } 
    return [version1,version2]
}