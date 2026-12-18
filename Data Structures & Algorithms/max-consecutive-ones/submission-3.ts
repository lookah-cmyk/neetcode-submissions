class Solution {
  findMaxConsecutiveOnes(nums: number[]) {
    let max = 0
    let current = 0

    for (const n of nums) {
      current = n === 1 ? current + 1 : 0
      max = Math.max(max, current)
    }

    return max
  }
}