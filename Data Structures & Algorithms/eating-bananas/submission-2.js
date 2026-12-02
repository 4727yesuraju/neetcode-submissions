class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
       let l=1, r=Math.max(...piles), res=r;
       while(l<=r){
            let k = Math.floor((r+l) /2)
            let sum =0;
            for(let pile of piles){
                sum += Math.ceil(pile/k)
            }
            if(sum <=h){
                res = k;
                r = k-1
            }else{
                l = k+1
            }
       }
       return res
    }
}
