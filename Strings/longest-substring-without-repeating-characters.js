// var lengthOfLongestSubstring = function(s) {
//     // we will use the sliding window to find the largest substring with the hashset
//     // two pointers with the sliding window techinque
//     //emptry string 
//     // their is no isEmpty() in javascript please 
//     if(s.length == 0){
//         return 0;
//     }
//     let left = 0;
//     let maxlength = 1;
//     // let right =0;
//     // let set = new Set(); // add() , has() ,delete(), clear(),size()
//     while(left<s.length){
//         // try fopr evey lenght
//         let set = new Set(); 
//         set.add(s[left]);
//         let right = left + 1;
//         while(right<s.length){
//             if(set.has(s[right])){
//                 break;
//             }
//             else{
//                 set.add(s[right]);
//             }
//             right++;
//         }
//         maxlength = Math.max(maxlength,set.size);
//         left++;
//     }
//     return maxlength;
// };

var lengthOfLongestSubstring = function(s){
    let left = 0 ;
    let right = 1;
    let set = new Set();
    let maxlength = 0; //universal set
    set.add(s[left]);
    // these are the intial values here mentioned 
    while(left<s.length && right<s.length){
        if(set.has(s[right])){
            // set.delete(s[left])
            if(s[left] == s[right]){
            maxlength = Math.max(maxlength,set.size)
            set.delete(s[left])
            left = left+1;
            set.add(s[right])
            }
            else{
                left = right;
                right = left;
                maxlength = Math.max(maxlength,set.size)
                set.clear()
                set.add(s[left])
            }
        }
        else{
            set.add(s[right])
        }
        right++;
    }
maxlength = Math.max(maxlength,set.size)
return maxlength;
}
console.log(lengthOfLongestSubstring("7stsUB"))