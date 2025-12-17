/*
Problem: Move Zeroes
Approach: Two-pointer overwrite
Time: O(n)
Space: O(1)
*/

const moveZeroes = function(nums) {
    let index = 0;

    // Move non-zero elements forward
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[index] = nums[i];
            index++;
        }
    }

    // Fill remaining positions with zero
    while (index < nums.length) {
        nums[index] = 0;
        index++;
    }

    return nums;
};

console.log(moveZeroes([1,0,3,4,0,5,6]));
