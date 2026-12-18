class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  findMaxConsecutiveOnes(nums: number[]): number {
    const counts = []
    let currentCount = 0

    for (let index = 0; index < nums.length; index++) {
      const item = nums[index]

      if (item === 1) {
        currentCount += 1
      }

      if (item === 0 || index === nums.length - 1) {
        if (currentCount > 0) {
          counts.push(currentCount)
        }
        currentCount = 0
      }
    }

    return Math.max(...counts,0)
  }
}