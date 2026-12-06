class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  sumCounts(nums: number[]): number {
    const arr: number[][] = []

    for (let i = 0; i < nums.length; i++) {
      const innerArr = []

      for (let j = i; j < nums.length; j++) {
        innerArr.push(nums[j])
        arr.push([...innerArr])
      }
    }

    let sum = 0

    for (const item of arr) {
      const n = Array.from(new Set(item)).length
      sum += Math.pow(n, 2)
    }

    return sum
  }
}