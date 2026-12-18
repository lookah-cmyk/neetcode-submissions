// Solution précédente: c'est O(n) en temps.

// - La boucle for parcourt nums une fois : O(n).
// - Math.max(...counts, 0) parcourt counts, qui contient au plus n/2 séquences (cas [1,0,1,0,…]) : O(n) aussi.

// L'ensemble reste O(n).

// En espace, c'est O(n) dans le pire cas, à cause du tableau counts. Le spread ...counts passe aussi chaque élément en argument, et sur un très grand tableau (de l'ordre de 100 000 séquences ou plus) il peut lever un RangeError: Maximum call stack size exceeded.

// Pour passer en O(1) d'espace et éviter ce risque, garde un maximum courant au lieu de stocker les séquences :

// findMaxConsecutiveOnes(nums: number[]): number {
//   let max = 0
//   let current = 0

//   for (const item of nums) {
//     current = item === 1 ? current + 1 : 0
//     if (current > max) max = current
//   }

//   return max
// }

// Cette version est plus courte et n'a pas besoin du cas particulier index === nums.length - 1.

class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  findMaxConsecutiveOnes(nums: number[]): number {
    let max = 0
    let current = 0

    for (const item of nums) {
      current = item === 1 ? current + 1 : 0
      if (current > max) max = current
    }

    return max
  }
}

// const s = new Solution()
// s.findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1]) // 3
// s.findMaxConsecutiveOnes([1, 0, 1, 1, 0, 1]) // 2
