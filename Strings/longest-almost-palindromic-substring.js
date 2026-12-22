// Longest Almost Palindrome

// back checking the string from the longest like full size and then reduce to one and then till one last charecter substrin

let s = "abca"; // Example input string
let a = s.length;

var almostPalindromic = function(s) {
    let lengthstr = s.length;
    let best = 0;

    for(let i = 0; i < lengthstr; i++){
        for(let even = 0; even <= 1; even++){
            let left = i;
            let right = even === 1 ? i + 1 : i;

            [left, right] = expandfrom(s, left, right);

            //conditions -> for removal
            // three cases
            // when both does not match then remove and verify handle
            if(left>=0 && right<lengthstr){
                //remove left check the palin
                let removedleft = expandfrom(s, left - 1, right);
                let removedright = expandfrom(s, left, right + 1);

                let leftlength = removedleft[1] - removedleft[0] - 1;
                let rightlength = removedright[1] - removedright[0] - 1;
                best = Math.max(best, leftlength, rightlength);
            }
            else{
                let palinlength = right - left - 1;
                best = Math.max(best, Math.min(palinlength + 1, lengthstr));
            }
        }
    }
    return best;
};

function expandfrom(str, left, right){
    while(left>=0 && right<str.length){
        if(str.charAt(left)!==str.charAt(right)){
            break;
        }
        left--;
        right++;
    }
    return [left, right];
}

console.log(almostPalindromic(s));

function ispalindrome(str){
    //check wheteer it is palin drome or not and return the true or false please
    let n = str.length
    let mid = Math.floor(n/2)
let left = mid - 1
let right = n % 2 == 0 ? mid : mid + 1;
while(left>=0 && right<n){
    if(str.charAt(left)!==str.charAt(right)){
        return false
    }
    // return true;
    left--;
    right++;
}
return true;
}