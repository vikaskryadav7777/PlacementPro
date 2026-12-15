/**
 * PlacementPro - Complete DSA Question Bank (105 Problems)
 * Categories:
 * 1. Arrays (15 problems: 10 Beginner + 5 Intermediate)
 * 2. Strings (10 problems)
 * 3. Searching and Sorting (10 problems)
 * 4. Linked Lists (10 problems)
 * 5. Stack and Queue (10 problems)
 * 6. Recursion and Backtracking (10 problems)
 * 7. Binary Trees and Binary Search Trees (10 problems)
 * 8. Heap and Hashing (10 problems)
 * 9. Graphs (10 problems)
 * 10. Dynamic Programming (10 problems)
 */

const dsaProblems = [
    /* ==========================================
       1. ARRAYS 📚 (Problems 1 - 15)
       ========================================== */
    // Beginner (1 - 10)
    {
        id: 1,
        title: "Find the largest element in an array",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Given an array of numbers, find and return the largest element present in the array.",
        example: "Input: [12, 35, 1, 10, 34, 1]\nOutput: 35",
        code: `function findLargest(arr) {
    if (!arr || arr.length === 0) return null;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Test cases
console.log("Largest in [12, 35, 1, 10, 34, 1]:", findLargest([12, 35, 1, 10, 34, 1]));
console.log("Largest in [-5, -2, -10, -1]:", findLargest([-5, -2, -10, -1]));
console.log("Largest in [7]:", findLargest([7]));`
    },
    {
        id: 2,
        title: "Find the smallest element in an array",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Given an array of numbers, find and return the smallest element present in the array.",
        example: "Input: [12, 35, 1, 10, 34, 1]\nOutput: 1",
        code: `function findSmallest(arr) {
    if (!arr || arr.length === 0) return null;
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

// Test cases
console.log("Smallest in [12, 35, 1, 10, 34]:", findSmallest([12, 35, 1, 10, 34]));
console.log("Smallest in [-10, -2, 5, -20]:", findSmallest([-10, -2, 5, -20]));`
    },
    {
        id: 3,
        title: "Reverse an array",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Reverse the given array in-place using two pointers technique.",
        example: "Input: [1, 2, 3, 4, 5]\nOutput: [5, 4, 3, 2, 1]",
        code: `function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
}

// Test cases
console.log("Reversed [1, 2, 3, 4, 5]:", reverseArray([1, 2, 3, 4, 5]));
console.log("Reversed ['A', 'B', 'C']:", reverseArray(['A', 'B', 'C']));`
    },
    {
        id: 4,
        title: "Find the second-largest element in an array",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Find the second largest distinct element in an array in a single traversal.",
        example: "Input: [12, 35, 1, 10, 34, 1]\nOutput: 34",
        code: `function getSecondLargest(arr) {
    let first = -Infinity;
    let second = -Infinity;

    for (let num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num !== first) {
            second = num;
        }
    }
    return second === -Infinity ? -1 : second;
}

// Test cases
console.log("Second largest in [12, 35, 1, 10, 34, 1]:", getSecondLargest([12, 35, 1, 10, 34, 1]));
console.log("Second largest in [10, 10, 10]:", getSecondLargest([10, 10, 10]));`
    },
    {
        id: 5,
        title: "Check whether an array is sorted",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Given an array of integers, check if it is sorted in non-decreasing order.",
        example: "Input: [10, 20, 30, 40, 50] -> true\nInput: [10, 20, 15, 30] -> false",
        code: `function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }
    return true;
}

// Test cases
console.log("Is [10, 20, 30, 40, 50] sorted?", isSorted([10, 20, 30, 40, 50]));
console.log("Is [10, 20, 15, 30] sorted?", isSorted([10, 20, 15, 30]));`
    },
    {
        id: 6,
        title: "Find the sum of all array elements",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Calculate and return the cumulative sum of all numbers in the given array.",
        example: "Input: [1, 2, 3, 4, 5]\nOutput: 15",
        code: `function arraySum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// Test cases
console.log("Sum of [1, 2, 3, 4, 5]:", arraySum([1, 2, 3, 4, 5]));
console.log("Sum of [10, -5, 20, -10]:", arraySum([10, -5, 20, -10]));`
    },
    {
        id: 7,
        title: "Count even and odd numbers in an array",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Count the total number of even numbers and odd numbers present in the array.",
        example: "Input: [1, 2, 3, 4, 5, 6]\nOutput: { evens: 3, odds: 3 }",
        code: `function countEvenOdd(arr) {
    let evens = 0;
    let odds = 0;
    for (let num of arr) {
        if (num % 2 === 0) evens++;
        else odds++;
    }
    return { evens, odds };
}

// Test cases
console.log("Counts for [1, 2, 3, 4, 5, 6]:", countEvenOdd([1, 2, 3, 4, 5, 6]));
console.log("Counts for [2, 4, 6, 8]:", countEvenOdd([2, 4, 6, 8]));`
    },
    {
        id: 8,
        title: "Remove duplicates from a sorted array",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Remove duplicates in-place from a sorted array such that each element appears only once, returning unique count and elements.",
        example: "Input: [1, 1, 2, 2, 3, 4, 4]\nOutput: Unique count: 4, Array: [1, 2, 3, 4]",
        code: `function removeDuplicates(arr) {
    if (arr.length === 0) return 0;
    let i = 0;
    for (let j = 1; j < arr.length; j++) {
        if (arr[j] !== arr[i]) {
            i++;
            arr[i] = arr[j];
        }
    }
    const uniqueElements = arr.slice(0, i + 1);
    return { count: i + 1, unique: uniqueElements };
}

// Test cases
console.log("Result:", removeDuplicates([1, 1, 2, 2, 3, 4, 4]));
console.log("Result:", removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));`
    },
    {
        id: 9,
        title: "Move all zeros to the end",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Move all zeroes to the end of the array while maintaining the relative order of the non-zero elements.",
        example: "Input: [0, 1, 0, 3, 12]\nOutput: [1, 3, 12, 0, 0]",
        code: `function moveZeroes(nums) {
    let insertPos = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[insertPos] = nums[i];
            insertPos++;
        }
    }
    while (insertPos < nums.length) {
        nums[insertPos] = 0;
        insertPos++;
    }
    return nums;
}

// Test cases
console.log("Moved zeroes in [0, 1, 0, 3, 12]:", moveZeroes([0, 1, 0, 3, 12]));
console.log("Moved zeroes in [0, 0, 1]:", moveZeroes([0, 0, 1]));`
    },
    {
        id: 10,
        title: "Find the missing number in an array containing numbers from 1 to N",
        category: "Arrays",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Given an array containing n-1 distinct numbers in the range 1 to N, find the missing number using sum formula.",
        example: "Input: [1, 2, 4, 5, 6] (N = 6)\nOutput: 3",
        code: `function findMissingNumber(arr, N) {
    const expectedSum = (N * (N + 1)) / 2;
    const actualSum = arr.reduce((sum, val) => sum + val, 0);
    return expectedSum - actualSum;
}

// Test cases
console.log("Missing in [1, 2, 4, 5, 6] (N=6):", findMissingNumber([1, 2, 4, 5, 6], 6));
console.log("Missing in [2, 3, 1, 5] (N=5):", findMissingNumber([2, 3, 1, 5], 5));`
    },
    // Intermediate (11 - 15)
    {
        id: 11,
        title: "Find two numbers whose sum equals a target",
        category: "Arrays",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Given an array of integers and a target sum, find the indices of two numbers that add up to the target using a Hash Map.",
        example: "Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
        code: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
}

// Test cases
console.log("Indices for target 9:", twoSum([2, 7, 11, 15], 9));
console.log("Indices for target 6:", twoSum([3, 2, 4], 6));`
    },
    {
        id: 12,
        title: "Find the maximum subarray sum",
        category: "Arrays",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Find the contiguous subarray with the largest sum using Kadane's Algorithm.",
        example: "Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nOutput: 6 (Subarray: [4, -1, 2, 1])",
        code: `function maxSubArray(nums) {
    let maxSoFar = nums[0];
    let currentMax = nums[0];

    for (let i = 1; i < nums.length; i++) {
        currentMax = Math.max(nums[i], currentMax + nums[i]);
        maxSoFar = Math.max(maxSoFar, currentMax);
    }
    return maxSoFar;
}

// Test cases
console.log("Max subarray sum:", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
console.log("Max subarray sum in [5, 4, -1, 7, 8]:", maxSubArray([5, 4, -1, 7, 8]));`
    },
    {
        id: 13,
        title: "Find the majority element",
        category: "Arrays",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Find the element that appears more than ⌊n / 2⌋ times using Boyer-Moore Voting Algorithm.",
        example: "Input: [2, 2, 1, 1, 1, 2, 2]\nOutput: 2",
        code: `function majorityElement(nums) {
    let candidate = nums[0];
    let count = 0;

    for (let num of nums) {
        if (count === 0) {
            candidate = num;
        }
        count += (num === candidate) ? 1 : -1;
    }
    return candidate;
}

// Test cases
console.log("Majority in [2, 2, 1, 1, 1, 2, 2]:", majorityElement([2, 2, 1, 1, 1, 2, 2]));
console.log("Majority in [3, 2, 3]:", majorityElement([3, 2, 3]));`
    },
    {
        id: 14,
        title: "Find the intersection of two arrays",
        category: "Arrays",
        difficulty: "Intermediate",
        complexity: "Time: O(N + M) | Space: O(N)",
        description: "Given two integer arrays, return an array of their unique intersection elements.",
        example: "Input: nums1 = [1, 2, 2, 1], nums2 = [2, 2]\nOutput: [2]",
        code: `function intersection(nums1, nums2) {
    const set1 = new Set(nums1);
    const result = new Set();

    for (let num of nums2) {
        if (set1.has(num)) {
            result.add(num);
        }
    }
    return Array.from(result);
}

// Test cases
console.log("Intersection:", intersection([1, 2, 2, 1], [2, 2]));
console.log("Intersection:", intersection([4, 9, 5], [9, 4, 9, 8, 4]));`
    },
    {
        id: 15,
        title: "Rotate an array by K positions",
        category: "Arrays",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Rotate the array to the right by k steps in-place using the three-reversal method.",
        example: "Input: [1, 2, 3, 4, 5, 6, 7], k = 3\nOutput: [5, 6, 7, 1, 2, 3, 4]",
        code: `function rotate(nums, k) {
    k = k % nums.length;

    function reverse(arr, start, end) {
        while (start < end) {
            let temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }

    // 1. Reverse whole array
    reverse(nums, 0, nums.length - 1);
    // 2. Reverse first k elements
    reverse(nums, 0, k - 1);
    // 3. Reverse remaining elements
    reverse(nums, k, nums.length - 1);

    return nums;
}

// Test cases
console.log("Rotated [1, 2, 3, 4, 5, 6, 7] by 3:", rotate([1, 2, 3, 4, 5, 6, 7], 3));
console.log("Rotated [-1, -100, 3, 99] by 2:", rotate([-1, -100, 3, 99], 2));`
    },

    /* ==========================================
       2. STRINGS 🔤 (Problems 16 - 25)
       ========================================== */
    {
        id: 16,
        title: "Reverse a string",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Write a function that accepts a string and returns a reversed string.",
        example: "Input: 'hello'\nOutput: 'olleh'",
        code: `function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// Test cases
console.log("Reversed 'hello':", reverseString("hello"));
console.log("Reversed 'PlacementPro':", reverseString("PlacementPro"));`
    },
    {
        id: 17,
        title: "Check whether a string is a palindrome",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Determine whether a given string reads the same forwards and backwards (ignoring case and non-alphanumerics).",
        example: "Input: 'racecar' -> true\nInput: 'hello' -> false",
        code: `function isPalindrome(str) {
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    let left = 0;
    let right = clean.length - 1;

    while (left < right) {
        if (clean[left] !== clean[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

// Test cases
console.log("Is 'racecar' a palindrome?", isPalindrome("racecar"));
console.log("Is 'A man, a plan, a canal: Panama' a palindrome?", isPalindrome("A man, a plan, a canal: Panama"));
console.log("Is 'coding' a palindrome?", isPalindrome("coding"));`
    },
    {
        id: 18,
        title: "Check whether two strings are anagrams",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Check if two strings are anagrams of each other (contain exact same characters with the same frequencies).",
        example: "Input: 'listen', 'silent' -> true\nInput: 'rat', 'car' -> false",
        code: `function isAnagram(s1, s2) {
    if (s1.length !== s2.length) return false;
    const count = {};

    for (let char of s1) {
        count[char] = (count[char] || 0) + 1;
    }
    for (let char of s2) {
        if (!count[char]) return false;
        count[char]--;
    }
    return true;
}

// Test cases
console.log("Are 'listen' & 'silent' anagrams?", isAnagram("listen", "silent"));
console.log("Are 'anagram' & 'nagaram' anagrams?", isAnagram("anagram", "nagaram"));
console.log("Are 'rat' & 'car' anagrams?", isAnagram("rat", "car"));`
    },
    {
        id: 19,
        title: "Count vowels and consonants",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Count the number of vowels and consonants in a given English string.",
        example: "Input: 'Placement'\nOutput: { vowels: 3, consonants: 6 }",
        code: `function countVowelsAndConsonants(str) {
    const vowelsSet = new Set(['a', 'e', 'i', 'o', 'u']);
    let vowels = 0;
    let consonants = 0;

    for (let char of str.toLowerCase()) {
        if (char >= 'a' && char <= 'z') {
            if (vowelsSet.has(char)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }
    return { vowels, consonants };
}

// Test cases
console.log("Counts for 'Placement':", countVowelsAndConsonants("Placement"));
console.log("Counts for 'Data Structures & Algorithms':", countVowelsAndConsonants("Data Structures & Algorithms"));`
    },
    {
        id: 20,
        title: "Find the first non-repeating character",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Find the first character in a string that occurs only once. If none exists, return null.",
        example: "Input: 'swiss'\nOutput: 'w'",
        code: `function firstNonRepeatingChar(str) {
    const freq = {};
    for (let char of str) {
        freq[char] = (freq[char] || 0) + 1;
    }
    for (let char of str) {
        if (freq[char] === 1) {
            return char;
        }
    }
    return null;
}

// Test cases
console.log("First non-repeating in 'swiss':", firstNonRepeatingChar("swiss"));
console.log("First non-repeating in 'leetcode':", firstNonRepeatingChar("leetcode"));
console.log("First non-repeating in 'aabb':", firstNonRepeatingChar("aabb"));`
    },
    {
        id: 21,
        title: "Remove duplicate characters from a string",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Remove duplicate characters from the string while preserving the original order of characters.",
        example: "Input: 'programming'\nOutput: 'progami'",
        code: `function removeDuplicateChars(str) {
    const seen = new Set();
    let result = "";

    for (let char of str) {
        if (!seen.has(char)) {
            seen.add(char);
            result += char;
        }
    }
    return result;
}

// Test cases
console.log("Deduplicated 'programming':", removeDuplicateChars("programming"));
console.log("Deduplicated 'banana':", removeDuplicateChars("banana"));`
    },
    {
        id: 22,
        title: "Find the frequency of each character",
        category: "Strings",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Create a frequency map containing the count of occurrences of each character in a string.",
        example: "Input: 'apple'\nOutput: { a: 1, p: 2, l: 1, e: 1 }",
        code: `function charFrequency(str) {
    const freq = {};
    for (let char of str) {
        freq[char] = (freq[char] || 0) + 1;
    }
    return freq;
}

// Test cases
console.log("Character frequencies of 'apple':", charFrequency("apple"));
console.log("Character frequencies of 'success':", charFrequency("success"));`
    },
    {
        id: 23,
        title: "Find the longest common prefix",
        category: "Strings",
        difficulty: "Intermediate",
        complexity: "Time: O(N * M) | Space: O(1)",
        description: "Find the longest common prefix string amongst an array of strings.",
        example: "Input: ['flower', 'flow', 'flight']\nOutput: 'fl'",
        code: `function longestCommonPrefix(strs) {
    if (!strs || strs.length === 0) return "";
    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.substring(0, prefix.length - 1);
            if (prefix === "") return "";
        }
    }
    return prefix;
}

// Test cases
console.log("Prefix of ['flower', 'flow', 'flight']:", longestCommonPrefix(["flower", "flow", "flight"]));
console.log("Prefix of ['dog', 'racecar', 'car']:", longestCommonPrefix(["dog", "racecar", "car"]));`
    },
    {
        id: 24,
        title: "Check whether one string is a rotation of another",
        category: "Strings",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Check if string s2 is a valid rotation of string s1.",
        example: "Input: s1 = 'waterbottle', s2 = 'erbottlewat'\nOutput: true",
        code: `function isRotation(s1, s2) {
    if (s1.length !== s2.length || s1.length === 0) return false;
    return (s1 + s1).includes(s2);
}

// Test cases
console.log("Is 'erbottlewat' rotation of 'waterbottle'?", isRotation("waterbottle", "erbottlewat"));
console.log("Is 'hello' rotation of 'world'?", isRotation("hello", "world"));`
    },
    {
        id: 25,
        title: "Find the longest substring without repeating characters",
        category: "Strings",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(min(M, N))",
        description: "Find the length and value of the longest contiguous substring without repeating characters using the Sliding Window pattern.",
        example: "Input: 'abcabcbb'\nOutput: Length: 3 ('abc')",
        code: `function lengthOfLongestSubstring(s) {
    let set = new Set();
    let left = 0;
    let maxLength = 0;
    let startIdx = 0;

    for (let right = 0; right < s.length; right++) {
        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }
        set.add(s[right]);
        if (right - left + 1 > maxLength) {
            maxLength = right - left + 1;
            startIdx = left;
        }
    }
    return {
        length: maxLength,
        substring: s.substring(startIdx, startIdx + maxLength)
    };
}

// Test cases
console.log("Longest substring in 'abcabcbb':", lengthOfLongestSubstring("abcabcbb"));
console.log("Longest substring in 'pwwkew':", lengthOfLongestSubstring("pwwkew"));`
    },

    /* ==========================================
       3. SEARCHING AND SORTING 🔍 (Problems 26 - 35)
       ========================================== */
    {
        id: 26,
        title: "Implement linear search",
        category: "Searching & Sorting",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Sequentially check each element of the array until a match is found or the whole array has been searched.",
        example: "Input: arr = [4, 2, 7, 1, 9], target = 7\nOutput: Index 2",
        code: `function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Test cases
console.log("Search 7 in [4, 2, 7, 1, 9]: index", linearSearch([4, 2, 7, 1, 9], 7));
console.log("Search 10 in [4, 2, 7, 1, 9]: index", linearSearch([4, 2, 7, 1, 9], 10));`
    },
    {
        id: 27,
        title: "Implement binary search",
        category: "Searching & Sorting",
        difficulty: "Beginner",
        complexity: "Time: O(log N) | Space: O(1)",
        description: "Given a sorted array of distinct integers and a target value, find its index using Divide and Conquer.",
        example: "Input: arr = [1, 3, 5, 7, 9, 11], target = 7\nOutput: Index 3",
        code: `function binarySearch(arr, target) {
    let low = 0;
    let high = arr.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

// Test cases
console.log("Binary search 7 in [1, 3, 5, 7, 9, 11]: index", binarySearch([1, 3, 5, 7, 9, 11], 7));
console.log("Binary search 4 in [1, 3, 5, 7, 9, 11]: index", binarySearch([1, 3, 5, 7, 9, 11], 4));`
    },
    {
        id: 28,
        title: "Find the first and last occurrence of an element",
        category: "Searching & Sorting",
        difficulty: "Intermediate",
        complexity: "Time: O(log N) | Space: O(1)",
        description: "Given a sorted array with possible duplicate elements, find the starting and ending position of a given target value.",
        example: "Input: arr = [1, 2, 2, 2, 3, 4], target = 2\nOutput: [1, 3]",
        code: `function searchRange(nums, target) {
    function findBound(isFirst) {
        let low = 0, high = nums.length - 1;
        let bound = -1;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            if (nums[mid] === target) {
                bound = mid;
                if (isFirst) high = mid - 1;
                else low = mid + 1;
            } else if (nums[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return bound;
    }

    return [findBound(true), findBound(false)];
}

// Test cases
console.log("First & last of 2 in [1, 2, 2, 2, 3, 4]:", searchRange([1, 2, 2, 2, 3, 4], 2));
console.log("First & last of 5 in [5, 7, 7, 8, 8, 10]:", searchRange([5, 7, 7, 8, 8, 10], 5));`
    },
    {
        id: 29,
        title: "Find the position where an element should be inserted",
        category: "Searching & Sorting",
        difficulty: "Beginner",
        complexity: "Time: O(log N) | Space: O(1)",
        description: "Given a sorted array of distinct integers and a target value, return the index if target is found. If not, return index where it would be inserted in order.",
        example: "Input: arr = [1, 3, 5, 6], target = 5 -> 2\nInput: arr = [1, 3, 5, 6], target = 2 -> 1",
        code: `function searchInsert(nums, target) {
    let low = 0;
    let high = nums.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (nums[mid] === target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

// Test cases
console.log("Insert 5 into [1, 3, 5, 6]: index", searchInsert([1, 3, 5, 6], 5));
console.log("Insert 2 into [1, 3, 5, 6]: index", searchInsert([1, 3, 5, 6], 2));
console.log("Insert 7 into [1, 3, 5, 6]: index", searchInsert([1, 3, 5, 6], 7));`
    },
    {
        id: 30,
        title: "Implement bubble sort",
        category: "Searching & Sorting",
        difficulty: "Beginner",
        complexity: "Time: O(N^2) | Space: O(1)",
        description: "Repeatedly step through the list, compare adjacent elements, and swap them if they are in the wrong order.",
        example: "Input: [64, 34, 25, 12, 22, 11, 90]\nOutput: [11, 12, 22, 25, 34, 64, 90]",
        code: `function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return arr;
}

// Test cases
console.log("Bubble sorted:", bubbleSort([64, 34, 25, 12, 22, 11, 90]));
console.log("Bubble sorted:", bubbleSort([5, 1, 4, 2, 8]));`
    },
    {
        id: 31,
        title: "Implement selection sort",
        category: "Searching & Sorting",
        difficulty: "Beginner",
        complexity: "Time: O(N^2) | Space: O(1)",
        description: "Repeatedly find the minimum element from the unsorted part and place it at the beginning.",
        example: "Input: [29, 10, 14, 37, 13]\nOutput: [10, 13, 14, 29, 37]",
        code: `function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx !== i) {
            let temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }
    return arr;
}

// Test cases
console.log("Selection sorted:", selectionSort([29, 10, 14, 37, 13]));
console.log("Selection sorted:", selectionSort([64, 25, 12, 22, 11]));`
    },
    {
        id: 32,
        title: "Implement insertion sort",
        category: "Searching & Sorting",
        difficulty: "Beginner",
        complexity: "Time: O(N^2) | Space: O(1)",
        description: "Iteratively build a sorted array one item at a time by inserting each element into its proper position.",
        example: "Input: [12, 11, 13, 5, 6]\nOutput: [5, 6, 11, 12, 13]",
        code: `function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

// Test cases
console.log("Insertion sorted:", insertionSort([12, 11, 13, 5, 6]));
console.log("Insertion sorted:", insertionSort([31, 41, 59, 26, 41, 58]));`
    },
    {
        id: 33,
        title: "Implement merge sort",
        category: "Searching & Sorting",
        difficulty: "Intermediate",
        complexity: "Time: O(N log N) | Space: O(N)",
        description: "A Divide and Conquer algorithm that divides the input array into two halves, recursively sorts them, and merges the sorted halves.",
        example: "Input: [38, 27, 43, 3, 9, 82, 10]\nOutput: [3, 9, 10, 27, 38, 43, 82]",
        code: `function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Test cases
console.log("Merge sorted:", mergeSort([38, 27, 43, 3, 9, 82, 10]));
console.log("Merge sorted:", mergeSort([10, -1, 2, 5, 0, 6, 4]));`
    },
    {
        id: 34,
        title: "Implement quick sort",
        category: "Searching & Sorting",
        difficulty: "Intermediate",
        complexity: "Time: O(N log N) avg | Space: O(log N)",
        description: "Partition-based sorting algorithm that selects a pivot and places elements smaller to the left and larger to the right.",
        example: "Input: [10, 7, 8, 9, 1, 5]\nOutput: [1, 5, 7, 8, 9, 10]",
        code: `function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

// Test cases
console.log("Quick sorted:", quickSort([10, 7, 8, 9, 1, 5]));
console.log("Quick sorted:", quickSort([4, 2, 6, 9, 2]));`
    },
    {
        id: 35,
        title: "Search in a rotated sorted array",
        category: "Searching & Sorting",
        difficulty: "Intermediate",
        complexity: "Time: O(log N) | Space: O(1)",
        description: "Search for a target value in an array sorted in ascending order that was rotated at an unknown pivot.",
        example: "Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 0\nOutput: Index 4",
        code: `function searchRotated(nums, target) {
    let low = 0;
    let high = nums.length - 1;

    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (nums[mid] === target) return mid;

        // Check if left half is sorted
        if (nums[low] <= nums[mid]) {
            if (target >= nums[low] && target < nums[mid]) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        } else {
            // Right half is sorted
            if (target > nums[mid] && target <= nums[high]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
    }
    return -1;
}

// Test cases
console.log("Search 0 in [4, 5, 6, 7, 0, 1, 2]: index", searchRotated([4, 5, 6, 7, 0, 1, 2], 0));
console.log("Search 3 in [4, 5, 6, 7, 0, 1, 2]: index", searchRotated([4, 5, 6, 7, 0, 1, 2], 3));`
    },

    /* ==========================================
       4. LINKED LISTS 🔗 (Problems 36 - 45)
       ========================================== */
    {
        id: 36,
        title: "Create and traverse a singly linked list",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Build a Singly Linked List with node objects and traverse it to collect and print all node values.",
        example: "Input: Values [10, 20, 30]\nOutput: '10 -> 20 -> 30 -> null'",
        code: `class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

function createAndTraverse(values) {
    if (!values.length) return "";
    const head = new ListNode(values[0]);
    let curr = head;

    for (let i = 1; i < values.length; i++) {
        curr.next = new ListNode(values[i]);
        curr = curr.next;
    }

    // Traverse
    const res = [];
    let p = head;
    while (p) {
        res.push(p.val);
        p = p.next;
    }
    return res.join(" -> ") + " -> null";
}

// Test cases
console.log("Traversal:", createAndTraverse([10, 20, 30]));
console.log("Traversal:", createAndTraverse([5, 15, 25, 35]));`
    },
    {
        id: 37,
        title: "Insert a node at the beginning",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(1) | Space: O(1)",
        description: "Insert a new element at the head of a linked list in constant O(1) time.",
        example: "Input: 0 into [1, 2, 3]\nOutput: '0 -> 1 -> 2 -> 3'",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function insertAtHead(head, newVal) {
    const newNode = new Node(newVal);
    newNode.next = head;
    return newNode;
}

function printList(head) {
    let out = [];
    while (head) {
        out.push(head.val);
        head = head.next;
    }
    return out.join(" -> ");
}

// Test cases
let head = new Node(1, new Node(2, new Node(3)));
console.log("Initial list:", printList(head));
head = insertAtHead(head, 0);
console.log("After inserting 0 at head:", printList(head));`
    },
    {
        id: 38,
        title: "Insert a node at the end",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Insert a new node with a given value at the tail of the linked list.",
        example: "Input: 4 into [1, 2, 3]\nOutput: '1 -> 2 -> 3 -> 4'",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function insertAtTail(head, val) {
    const newNode = new Node(val);
    if (!head) return newNode;

    let curr = head;
    while (curr.next) {
        curr = curr.next;
    }
    curr.next = newNode;
    return head;
}

function toArray(head) {
    const arr = [];
    while (head) {
        arr.push(head.val);
        head = head.next;
    }
    return arr;
}

// Test cases
let list = new Node(1, new Node(2, new Node(3)));
list = insertAtTail(list, 4);
console.log("List after tail insertion:", toArray(list).join(" -> "));`
    },
    {
        id: 39,
        title: "Delete a node from a linked list",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Delete the first occurrence of a node with a specific value from a linked list.",
        example: "Input: Delete 2 from [1, 2, 3, 4]\nOutput: '1 -> 3 -> 4'",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function deleteNode(head, target) {
    if (!head) return null;
    if (head.val === target) return head.next;

    let curr = head;
    while (curr.next && curr.next.val !== target) {
        curr = curr.next;
    }

    if (curr.next) {
        curr.next = curr.next.next;
    }
    return head;
}

function printList(head) {
    const vals = [];
    while (head) {
        vals.push(head.val);
        head = head.next;
    }
    return vals.join(" -> ");
}

// Test cases
let list = new Node(1, new Node(2, new Node(3, new Node(4))));
console.log("Original:", printList(list));
list = deleteNode(list, 2);
console.log("After deleting 2:", printList(list));`
    },
    {
        id: 40,
        title: "Reverse a linked list",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Reverse a singly linked list iteratively using three pointers (prev, curr, next).",
        example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 5 -> 4 -> 3 -> 2 -> 1",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head) {
    let prev = null;
    let curr = head;

    while (curr) {
        let nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}

function printList(head) {
    const vals = [];
    while (head) {
        vals.push(head.val);
        head = head.next;
    }
    return vals.join(" -> ");
}

// Test cases
let list = new Node(1, new Node(2, new Node(3, new Node(4, new Node(5)))));
console.log("Original:", printList(list));
let reversed = reverseList(list);
console.log("Reversed:", printList(reversed));`
    },
    {
        id: 41,
        title: "Find the middle node of a linked list",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Find the middle node of a singly linked list in a single pass using the Fast and Slow pointer (Tortoise and Hare) approach.",
        example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 3",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function findMiddle(head) {
    let slow = head;
    let fast = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow ? slow.val : null;
}

// Test cases
const listOdd = new Node(1, new Node(2, new Node(3, new Node(4, new Node(5)))));
console.log("Middle of [1, 2, 3, 4, 5]:", findMiddle(listOdd));

const listEven = new Node(1, new Node(2, new Node(3, new Node(4, new Node(5, new Node(6))))));
console.log("Middle of [1, 2, 3, 4, 5, 6]:", findMiddle(listEven));`
    },
    {
        id: 42,
        title: "Detect a cycle in a linked list",
        category: "Linked Lists",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Determine if a linked list contains a cycle using Floyd's Cycle-Finding Algorithm.",
        example: "Input: 1 -> 2 -> 3 -> 4 -> (cycles back to 2)\nOutput: true",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function hasCycle(head) {
    let slow = head;
    let fast = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}

// Test cases
const n1 = new Node(1);
const n2 = new Node(2);
const n3 = new Node(3);
const n4 = new Node(4);
n1.next = n2;
n2.next = n3;
n3.next = n4;
n4.next = n2; // Creates cycle

console.log("Has cycle in cyclic list:", hasCycle(n1));

const linear = new Node(10, new Node(20, new Node(30)));
console.log("Has cycle in linear list:", hasCycle(linear));`
    },
    {
        id: 43,
        title: "Find the Nth node from the end",
        category: "Linked Lists",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Find the Nth node from the end of a singly linked list in a single traversal using two pointers separated by N steps.",
        example: "Input: 1 -> 2 -> 3 -> 4 -> 5, n = 2\nOutput: 4",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function getNthFromEnd(head, n) {
    let fast = head;
    let slow = head;

    for (let i = 0; i < n; i++) {
        if (!fast) return null; // n is larger than length
        fast = fast.next;
    }

    while (fast) {
        slow = slow.next;
        fast = fast.next;
    }
    return slow ? slow.val : null;
}

// Test cases
const list = new Node(1, new Node(2, new Node(3, new Node(4, new Node(5)))));
console.log("2nd from end:", getNthFromEnd(list, 2));
console.log("1st from end:", getNthFromEnd(list, 1));
console.log("5th from end:", getNthFromEnd(list, 5));`
    },
    {
        id: 44,
        title: "Merge two sorted linked lists",
        category: "Linked Lists",
        difficulty: "Intermediate",
        complexity: "Time: O(N + M) | Space: O(1)",
        description: "Merge two sorted linked lists into one sorted linked list using a dummy node pointer.",
        example: "Input: l1 = [1, 2, 4], l2 = [1, 3, 4]\nOutput: 1 -> 1 -> 2 -> 3 -> 4 -> 4",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function mergeTwoLists(l1, l2) {
    const dummy = new Node(0);
    let curr = dummy;

    while (l1 && l2) {
        if (l1.val <= l2.val) {
            curr.next = l1;
            l1 = l1.next;
        } else {
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    curr.next = l1 || l2;
    return dummy.next;
}

function printList(head) {
    const vals = [];
    while (head) {
        vals.push(head.val);
        head = head.next;
    }
    return vals.join(" -> ");
}

// Test cases
const l1 = new Node(1, new Node(2, new Node(4)));
const l2 = new Node(1, new Node(3, new Node(4)));
const merged = mergeTwoLists(l1, l2);
console.log("Merged sorted lists:", printList(merged));`
    },
    {
        id: 45,
        title: "Remove duplicates from a sorted linked list",
        category: "Linked Lists",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Delete all duplicate nodes from a sorted linked list such that each element appears only once.",
        example: "Input: 1 -> 1 -> 2 -> 3 -> 3\nOutput: 1 -> 2 -> 3",
        code: `class Node {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

function deleteDuplicates(head) {
    let curr = head;
    while (curr && curr.next) {
        if (curr.val === curr.next.val) {
            curr.next = curr.next.next;
        } else {
            curr = curr.next;
        }
    }
    return head;
}

function printList(head) {
    const vals = [];
    while (head) {
        vals.push(head.val);
        head = head.next;
    }
    return vals.join(" -> ");
}

// Test cases
const list = new Node(1, new Node(1, new Node(2, new Node(3, new Node(3)))));
console.log("Before deduplication:", printList(list));
const clean = deleteDuplicates(list);
console.log("After deduplication:", printList(clean));`
    },

    /* ==========================================
       5. STACK AND QUEUE 📦 (Problems 46 - 55)
       ========================================== */
    {
        id: 46,
        title: "Implement a stack using an array",
        category: "Stack & Queue",
        difficulty: "Beginner",
        complexity: "Time: O(1) ops | Space: O(N)",
        description: "Design a LIFO (Last-In-First-Out) Stack data structure using an array with push, pop, peek, isEmpty, and size operations.",
        example: "Push 10, Push 20 -> Pop() returns 20",
        code: `class ArrayStack {
    constructor() {
        this.items = [];
    }

    push(element) {
        this.items.push(element);
    }

    pop() {
        if (this.isEmpty()) return "Underflow";
        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

// Test cases
const stack = new ArrayStack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log("Top element:", stack.peek());
console.log("Popped element:", stack.pop());
console.log("Current size:", stack.size());`
    },
    {
        id: 47,
        title: "Implement a queue using an array",
        category: "Stack & Queue",
        difficulty: "Beginner",
        complexity: "Time: O(1) amortized | Space: O(N)",
        description: "Design a FIFO (First-In-First-Out) Queue data structure with enqueue, dequeue, front, isEmpty, and size operations.",
        example: "Enqueue 1, 2, 3 -> Dequeue() returns 1",
        code: `class ArrayQueue {
    constructor() {
        this.items = [];
    }

    enqueue(element) {
        this.items.push(element);
    }

    dequeue() {
        if (this.isEmpty()) return "Underflow";
        return this.items.shift();
    }

    front() {
        if (this.isEmpty()) return null;
        return this.items[0];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }
}

// Test cases
const queue = new ArrayQueue();
queue.enqueue("Task 1");
queue.enqueue("Task 2");
queue.enqueue("Task 3");
console.log("Front task:", queue.front());
console.log("Served:", queue.dequeue());
console.log("New front:", queue.front());`
    },
    {
        id: 48,
        title: "Implement a stack using a linked list",
        category: "Stack & Queue",
        difficulty: "Beginner",
        complexity: "Time: O(1) ops | Space: O(N)",
        description: "Implement a Stack where nodes are pushed and popped at the head of a linked list in guaranteed O(1) time without array resizing.",
        example: "Push 5, Push 15 -> Pop() returns 15",
        code: `class StackNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

class LinkedListStack {
    constructor() {
        this.top = null;
        this._size = 0;
    }

    push(val) {
        const node = new StackNode(val, this.top);
        this.top = node;
        this._size++;
    }

    pop() {
        if (!this.top) return null;
        const val = this.top.val;
        this.top = this.top.next;
        this._size--;
        return val;
    }

    peek() {
        return this.top ? this.top.val : null;
    }

    size() {
        return this._size;
    }
}

// Test cases
const s = new LinkedListStack();
s.push(5);
s.push(15);
s.push(25);
console.log("Top:", s.peek());
console.log("Popped:", s.pop());
console.log("New Top:", s.peek());`
    },
    {
        id: 49,
        title: "Implement a queue using a linked list",
        category: "Stack & Queue",
        difficulty: "Beginner",
        complexity: "Time: O(1) ops | Space: O(N)",
        description: "Implement a Queue using a singly linked list with head and tail pointers for true O(1) enqueue and dequeue operations.",
        example: "Enqueue A, B -> Dequeue() returns A",
        code: `class QNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    enqueue(val) {
        const node = new QNode(val);
        if (!this.tail) {
            this.head = this.tail = node;
        } else {
            this.tail.next = node;
            this.tail = node;
        }
        this.length++;
    }

    dequeue() {
        if (!this.head) return null;
        const val = this.head.val;
        this.head = this.head.next;
        if (!this.head) this.tail = null;
        this.length--;
        return val;
    }

    front() {
        return this.head ? this.head.val : null;
    }
}

// Test cases
const q = new LinkedListQueue();
q.enqueue("Client A");
q.enqueue("Client B");
console.log("First client:", q.front());
console.log("Dequeued:", q.dequeue());
console.log("Next client:", q.front());`
    },
    {
        id: 50,
        title: "Check for balanced parentheses",
        category: "Stack & Queue",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the parentheses are valid and properly nested.",
        example: "Input: '()[]{}' -> true\nInput: '([)]' -> false",
        code: `function isValidParentheses(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };

    for (let char of s) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else if (map[char]) {
            if (stack.pop() !== map[char]) {
                return false;
            }
        }
    }
    return stack.length === 0;
}

// Test cases
console.log("Is '()[]{}' balanced?", isValidParentheses("()[]{}"));
console.log("Is '([{}])' balanced?", isValidParentheses("([{}])"));
console.log("Is '([)]' balanced?", isValidParentheses("([)]"));`
    },
    {
        id: 51,
        title: "Reverse a string using a stack",
        category: "Stack & Queue",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Push all characters of a string into a stack and pop them sequentially to create the reversed string.",
        example: "Input: 'PlacementPro'\nOutput: 'orPtnemecalP'",
        code: `function reverseWithStack(str) {
    const stack = [];
    for (let char of str) {
        stack.push(char);
    }

    let reversed = "";
    while (stack.length > 0) {
        reversed += stack.pop();
    }
    return reversed;
}

// Test cases
console.log("Reversed 'PlacementPro':", reverseWithStack("PlacementPro"));
console.log("Reversed 'DSA':", reverseWithStack("DSA"));`
    },
    {
        id: 52,
        title: "Implement a circular queue",
        category: "Stack & Queue",
        difficulty: "Intermediate",
        complexity: "Time: O(1) ops | Space: O(K)",
        description: "Design a Circular Queue (Ring Buffer) of fixed size k using modulo arithmetic to reuse empty slots created by dequeue.",
        example: "EnQueue(1), EnQueue(2), EnQueue(3) -> isFull() is true",
        code: `class MyCircularQueue {
    constructor(k) {
        this.capacity = k;
        this.queue = new Array(k);
        this.head = -1;
        this.tail = -1;
    }

    enQueue(value) {
        if (this.isFull()) return false;
        if (this.isEmpty()) this.head = 0;
        this.tail = (this.tail + 1) % this.capacity;
        this.queue[this.tail] = value;
        return true;
    }

    deQueue() {
        if (this.isEmpty()) return false;
        if (this.head === this.tail) {
            this.head = -1;
            this.tail = -1;
        } else {
            this.head = (this.head + 1) % this.capacity;
        }
        return true;
    }

    Front() {
        return this.isEmpty() ? -1 : this.queue[this.head];
    }

    Rear() {
        return this.isEmpty() ? -1 : this.queue[this.tail];
    }

    isEmpty() {
        return this.head === -1;
    }

    isFull() {
        return ((this.tail + 1) % this.capacity) === this.head;
    }
}

// Test cases
const cq = new MyCircularQueue(3);
console.log("Enqueue 1:", cq.enQueue(1));
console.log("Enqueue 2:", cq.enQueue(2));
console.log("Enqueue 3:", cq.enQueue(3));
console.log("Enqueue 4 (full):", cq.enQueue(4));
console.log("Rear element:", cq.Rear());
console.log("Dequeue:", cq.deQueue());
console.log("Enqueue 4:", cq.enQueue(4));`
    },
    {
        id: 53,
        title: "Implement a queue using two stacks",
        category: "Stack & Queue",
        difficulty: "Intermediate",
        complexity: "Time: O(1) amortized | Space: O(N)",
        description: "Implement a First-In-First-Out (FIFO) queue using only two stacks (stackIn and stackOut).",
        example: "push(1), push(2) -> pop() returns 1",
        code: `class MyQueue {
    constructor() {
        this.inStack = [];
        this.outStack = [];
    }

    push(x) {
        this.inStack.push(x);
    }

    pop() {
        this.peek();
        return this.outStack.pop();
    }

    peek() {
        if (this.outStack.length === 0) {
            while (this.inStack.length > 0) {
                this.outStack.push(this.inStack.pop());
            }
        }
        return this.outStack[this.outStack.length - 1];
    }

    empty() {
        return this.inStack.length === 0 && this.outStack.length === 0;
    }
}

// Test cases
const queue = new MyQueue();
queue.push(10);
queue.push(20);
console.log("Front (peek):", queue.peek());
console.log("Pop:", queue.pop());
console.log("Is empty:", queue.empty());`
    },
    {
        id: 54,
        title: "Find the next greater element",
        category: "Stack & Queue",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Given an array, find the Next Greater Element (NGE) for every element using a Monotonic Decreasing Stack.",
        example: "Input: [4, 5, 2, 25]\nOutput: [5, 25, 25, -1]",
        code: `function nextGreaterElement(arr) {
    const n = arr.length;
    const result = new Array(n).fill(-1);
    const stack = []; // stores indices

    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && arr[i] > arr[stack[stack.length - 1]]) {
            const idx = stack.pop();
            result[idx] = arr[i];
        }
        stack.push(i);
    }
    return result;
}

// Test cases
console.log("NGE for [4, 5, 2, 25]:", nextGreaterElement([4, 5, 2, 25]));
console.log("NGE for [13, 7, 6, 12]:", nextGreaterElement([13, 7, 6, 12]));`
    },
    {
        id: 55,
        title: "Design a Min Stack that supports retrieving the minimum element in O(1) time",
        category: "Stack & Queue",
        difficulty: "Intermediate",
        complexity: "Time: O(1) all ops | Space: O(N)",
        description: "Design a stack that supports push, pop, top, and retrieving the minimum element in O(1) time.",
        example: "Push -2, 0, -3 -> getMin() returns -3, pop() -> getMin() returns -2",
        code: `class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    push(val) {
        this.stack.push(val);
        if (this.minStack.length === 0 || val <= this.getMin()) {
            this.minStack.push(val);
        }
    }

    pop() {
        const val = this.stack.pop();
        if (val === this.getMin()) {
            this.minStack.pop();
        }
        return val;
    }

    top() {
        return this.stack[this.stack.length - 1];
    }

    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}

// Test cases
const minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
console.log("Current min:", minStack.getMin()); // -3
minStack.pop();
console.log("Top element:", minStack.top());    // 0
console.log("Current min after pop:", minStack.getMin()); // -2`
    },

    /* ==========================================
       6. RECURSION AND BACKTRACKING 🧠 (Problems 56 - 65)
       ========================================== */
    {
        id: 56,
        title: "Find the factorial of a number using recursion",
        category: "Recursion & Backtracking",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Calculate n! recursively with base condition n <= 1.",
        example: "Input: 5\nOutput: 120",
        code: `function factorial(n) {
    if (n < 0) return null;
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Test cases
console.log("5! =", factorial(5));
console.log("6! =", factorial(6));
console.log("0! =", factorial(0));`
    },
    {
        id: 57,
        title: "Find the Nth Fibonacci number",
        category: "Recursion & Backtracking",
        difficulty: "Beginner",
        complexity: "Time: O(2^N) or O(N) memoized | Space: O(N)",
        description: "Calculate the Nth Fibonacci number using recursion with memoization.",
        example: "Input: 7\nOutput: 13",
        code: `function fibonacci(n, memo = {}) {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    if (n in memo) return memo[n];

    memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
    return memo[n];
}

// Test cases
console.log("Fibonacci(7):", fibonacci(7));
console.log("Fibonacci(10):", fibonacci(10));
console.log("Fibonacci(30):", fibonacci(30));`
    },
    {
        id: 58,
        title: "Calculate a number's power recursively",
        category: "Recursion & Backtracking",
        difficulty: "Beginner",
        complexity: "Time: O(log N) | Space: O(log N)",
        description: "Implement fast binary exponentiation pow(x, n) recursively.",
        example: "Input: x = 2, n = 10\nOutput: 1024",
        code: `function power(x, n) {
    if (n === 0) return 1;
    if (n < 0) return 1 / power(x, -n);

    const half = power(x, Math.floor(n / 2));
    if (n % 2 === 0) {
        return half * half;
    } else {
        return x * half * half;
    }
}

// Test cases
console.log("2^10 =", power(2, 10));
console.log("3^4 =", power(3, 4));
console.log("2^-3 =", power(2, -3));`
    },
    {
        id: 59,
        title: "Reverse a string using recursion",
        category: "Recursion & Backtracking",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Reverse a string by recursively taking the last character and appending the reverse of the remaining substring.",
        example: "Input: 'recursion'\nOutput: 'noisrucer'",
        code: `function recursiveReverse(str) {
    if (str.length <= 1) return str;
    return str[str.length - 1] + recursiveReverse(str.slice(0, -1));
}

// Test cases
console.log("Reversed 'recursion':", recursiveReverse("recursion"));
console.log("Reversed 'PlacementPro':", recursiveReverse("PlacementPro"));`
    },
    {
        id: 60,
        title: "Check whether a string is a palindrome using recursion",
        category: "Recursion & Backtracking",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Check if the first and last characters match, and recursively verify the middle substring.",
        example: "Input: 'madam' -> true\nInput: 'apple' -> false",
        code: `function isPalindromeRecursive(str) {
    if (str.length <= 1) return true;
    if (str[0] !== str[str.length - 1]) return false;
    return isPalindromeRecursive(str.slice(1, -1));
}

// Test cases
console.log("Is 'madam' palindrome?", isPalindromeRecursive("madam"));
console.log("Is 'racecar' palindrome?", isPalindromeRecursive("racecar"));
console.log("Is 'portal' palindrome?", isPalindromeRecursive("portal"));`
    },
    {
        id: 61,
        title: "Generate all subsets of an array",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        complexity: "Time: O(2^N) | Space: O(N)",
        description: "Generate the complete power set of all unique subsets of a given array using backtracking.",
        example: "Input: [1, 2, 3]\nOutput: 8 subsets: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]",
        code: `function generateSubsets(nums) {
    const result = [];

    function backtrack(index, current) {
        result.push([...current]);
        for (let i = index; i < nums.length; i++) {
            current.push(nums[i]);
            backtrack(i + 1, current);
            current.pop();
        }
    }

    backtrack(0, []);
    return result;
}

// Test cases
console.log("Subsets of [1, 2, 3]:", JSON.stringify(generateSubsets([1, 2, 3])));
console.log("Total subsets count:", generateSubsets([1, 2, 3]).length);`
    },
    {
        id: 62,
        title: "Generate all permutations of a string",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        complexity: "Time: O(N * N!) | Space: O(N)",
        description: "Generate all possible unique permutations of characters of a given string using recursive swapping.",
        example: "Input: 'ABC'\nOutput: ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']",
        code: `function permuteString(str) {
    const result = [];
    const chars = str.split("");

    function backtrack(start) {
        if (start === chars.length - 1) {
            result.push(chars.join(""));
            return;
        }

        for (let i = start; i < chars.length; i++) {
            // Swap
            [chars[start], chars[i]] = [chars[i], chars[start]];
            backtrack(start + 1);
            // Backtrack swap
            [chars[start], chars[i]] = [chars[i], chars[start]];
        }
    }

    backtrack(0);
    return result;
}

// Test cases
console.log("Permutations of 'ABC':", permuteString("ABC"));
console.log("Total permutations count:", permuteString("ABC").length);`
    },
    {
        id: 63,
        title: "Solve the Tower of Hanoi problem",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        complexity: "Time: O(2^N) | Space: O(N)",
        description: "Move N disks from source rod to destination rod using an auxiliary rod following the rule that no larger disk can be on top of a smaller one.",
        example: "Input: 3 disks, Rods A, C, B\nOutput: 7 moves logged",
        code: `function towerOfHanoi(n, source, destination, auxiliary, moves = []) {
    if (n === 1) {
        moves.push(\`Move disk 1 from \${source} to \${destination}\`);
        return moves;
    }

    towerOfHanoi(n - 1, source, auxiliary, destination, moves);
    moves.push(\`Move disk \${n} from \${source} to \${destination}\`);
    towerOfHanoi(n - 1, auxiliary, destination, source, moves);

    return moves;
}

// Test cases
const moves = towerOfHanoi(3, 'A', 'C', 'B');
console.log("Tower of Hanoi (3 disks): Total moves =", moves.length);
moves.forEach((m, idx) => console.log(\`Step \${idx + 1}: \${m}\`));`
    },
    {
        id: 64,
        title: "Solve the Rat in a Maze problem",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        complexity: "Time: O(2^(N^2)) | Space: O(N^2)",
        description: "Find a path for a rat to move from source (0,0) to destination (N-1, N-1) in a binary maze matrix using backtracking.",
        example: "Input: 4x4 matrix with 1s as valid paths\nOutput: Found valid solution path",
        code: `function solveMaze(maze) {
    const N = maze.length;
    const sol = Array.from({ length: N }, () => new Array(N).fill(0));

    function isSafe(x, y) {
        return x >= 0 && x < N && y >= 0 && y < N && maze[x][y] === 1;
    }

    function solve(x, y) {
        if (x === N - 1 && y === N - 1 && maze[x][y] === 1) {
            sol[x][y] = 1;
            return true;
        }

        if (isSafe(x, y)) {
            sol[x][y] = 1;

            // Move Forward (Right)
            if (solve(x, y + 1)) return true;
            // Move Down
            if (solve(x + 1, y)) return true;

            // Backtrack
            sol[x][y] = 0;
            return false;
        }
        return false;
    }

    return solve(0, 0) ? sol : null;
}

// Test cases
const maze = [
    [1, 0, 0, 0],
    [1, 1, 0, 1],
    [0, 1, 0, 0],
    [1, 1, 1, 1]
];
console.log("Path Matrix:", solveMaze(maze));`
    },
    {
        id: 65,
        title: "Solve the N-Queens problem",
        category: "Recursion & Backtracking",
        difficulty: "Intermediate",
        complexity: "Time: O(N!) | Space: O(N^2)",
        description: "Place N non-attacking queens on an N×N chessboard such that no two queens attack each other (same row, column, or diagonal).",
        example: "Input: N = 4\nOutput: 2 distinct board arrangements",
        code: `function solveNQueens(n) {
    const result = [];
    const board = Array.from({ length: n }, () => new Array(n).fill('.'));

    function isValid(row, col) {
        for (let i = 0; i < row; i++) {
            if (board[i][col] === 'Q') return false;
            if (col - (row - i) >= 0 && board[i][col - (row - i)] === 'Q') return false;
            if (col + (row - i) < n && board[i][col + (row - i)] === 'Q') return false;
        }
        return true;
    }

    function backtrack(row) {
        if (row === n) {
            result.push(board.map(r => r.join("")));
            return;
        }
        for (let col = 0; col < n; col++) {
            if (isValid(row, col)) {
                board[row][col] = 'Q';
                backtrack(row + 1);
                board[row][col] = '.';
            }
        }
    }

    backtrack(0);
    return result;
}

// Test cases
const solutions4 = solveNQueens(4);
console.log("Total solutions for N=4:", solutions4.length);
console.log("Solution 1:\\n" + solutions4[0].join("\\n"));`
    },

    /* ==========================================
       7. BINARY TREES AND BST 🌳 (Problems 66 - 75)
       ========================================== */
    {
        id: 66,
        title: "Implement preorder traversal",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Traverse a binary tree in Preorder (Root -> Left -> Right).",
        example: "Input: Tree with Root 1, Left 2, Right 3\nOutput: [1, 2, 3]",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function preorderTraversal(root) {
    const result = [];
    function traverse(node) {
        if (!node) return;
        result.push(node.val);     // Root
        traverse(node.left);       // Left
        traverse(node.right);      // Right
    }
    traverse(root);
    return result;
}

// Test cases
const tree = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log("Preorder traversal:", preorderTraversal(tree));`
    },
    {
        id: 67,
        title: "Implement inorder traversal",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Traverse a binary tree in Inorder (Left -> Root -> Right). Note: Inorder traversal of a BST gives nodes in ascending sorted order.",
        example: "Input: BST with Root 2, Left 1, Right 3\nOutput: [1, 2, 3]",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function inorderTraversal(root) {
    const result = [];
    function traverse(node) {
        if (!node) return;
        traverse(node.left);
        result.push(node.val);
        traverse(node.right);
    }
    traverse(root);
    return result;
}

// Test cases
const root = new TreeNode(2, new TreeNode(1), new TreeNode(3));
console.log("Inorder traversal:", inorderTraversal(root));`
    },
    {
        id: 68,
        title: "Implement postorder traversal",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Traverse a binary tree in Postorder (Left -> Right -> Root).",
        example: "Input: Root 1, Left 2, Right 3\nOutput: [2, 3, 1]",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function postorderTraversal(root) {
    const result = [];
    function traverse(node) {
        if (!node) return;
        traverse(node.left);
        traverse(node.right);
        result.push(node.val);
    }
    traverse(root);
    return result;
}

// Test cases
const tree = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log("Postorder traversal:", postorderTraversal(tree));`
    },
    {
        id: 69,
        title: "Perform level-order traversal",
        category: "Binary Trees & BST",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(W)",
        description: "Traverse the tree level by level using a Queue (Breadth-First Search).",
        example: "Input: [3, 9, 20, null, null, 15, 7]\nOutput: [[3], [9, 20], [15, 7]]",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function levelOrder(root) {
    if (!root) return [];
    const result = [];
    const queue = [root];

    while (queue.length > 0) {
        const levelSize = queue.length;
        const currentLevel = [];

        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            currentLevel.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        result.push(currentLevel);
    }
    return result;
}

// Test cases
const tree = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log("Level order:", levelOrder(tree));`
    },
    {
        id: 70,
        title: "Count the nodes in a binary tree",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Count the total number of nodes in a binary tree recursively: 1 + count(left) + count(right).",
        example: "Input: Tree with 5 nodes\nOutput: 5",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function countNodes(root) {
    if (!root) return 0;
    return 1 + countNodes(root.left) + countNodes(root.right);
}

// Test cases
const tree = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log("Total node count:", countNodes(tree));`
    },
    {
        id: 71,
        title: "Find the height of a binary tree",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Find the maximum depth or height of a binary tree (longest path from root to leaf).",
        example: "Input: Tree with 3 levels\nOutput: 3",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Test cases
const tree = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));
console.log("Height of binary tree:", maxDepth(tree));`
    },
    {
        id: 72,
        title: "Count leaf nodes",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Count all nodes that do not have any child nodes (left and right are null).",
        example: "Input: Tree with leaves 4, 5, 3\nOutput: 3",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function countLeaves(root) {
    if (!root) return 0;
    if (!root.left && !root.right) return 1;
    return countLeaves(root.left) + countLeaves(root.right);
}

// Test cases
const tree = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log("Total leaf nodes count:", countLeaves(tree));`
    },
    {
        id: 73,
        title: "Check whether two trees are identical",
        category: "Binary Trees & BST",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Determine whether two binary trees are structurally identical and have the same node values.",
        example: "Input: Tree1 [1, 2, 3], Tree2 [1, 2, 3]\nOutput: true",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function isSameTree(p, q) {
    if (!p && !q) return true;
    if (!p || !q) return false;
    if (p.val !== q.val) return false;

    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}

// Test cases
const t1 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
const t2 = new TreeNode(1, new TreeNode(2), new TreeNode(3));
const t3 = new TreeNode(1, null, new TreeNode(2));

console.log("Are t1 & t2 identical?", isSameTree(t1, t2));
console.log("Are t1 & t3 identical?", isSameTree(t1, t3));`
    },
    {
        id: 74,
        title: "Validate a Binary Search Tree (BST)",
        category: "Binary Trees & BST",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Verify that all left subtree nodes are strictly less than the current node, and all right subtree nodes are strictly greater.",
        example: "Input: [2, 1, 3] -> true\nInput: [5, 1, 4, null, null, 3, 6] -> false",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function isValidBST(root, min = -Infinity, max = Infinity) {
    if (!root) return true;
    if (root.val <= min || root.val >= max) return false;

    return isValidBST(root.left, min, root.val) &&
           isValidBST(root.right, root.val, max);
}

// Test cases
const validBst = new TreeNode(2, new TreeNode(1), new TreeNode(3));
console.log("Is [2, 1, 3] valid BST?", isValidBST(validBst));

const invalidBst = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)));
console.log("Is [5, 1, 4...] valid BST?", isValidBST(invalidBst));`
    },
    {
        id: 75,
        title: "Find the lowest common ancestor of two nodes",
        category: "Binary Trees & BST",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(H)",
        description: "Find the lowest common ancestor (LCA) node of two given nodes p and q in a binary tree.",
        example: "Input: LCA of 5 and 1 in [3, 5, 1, 6, 2, 0, 8]\nOutput: 3",
        code: `class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function lowestCommonAncestor(root, pVal, qVal) {
    if (!root || root.val === pVal || root.val === qVal) {
        return root;
    }

    const left = lowestCommonAncestor(root.left, pVal, qVal);
    const right = lowestCommonAncestor(root.right, pVal, qVal);

    if (left && right) return root;
    return left || right;
}

// Test cases
const node5 = new TreeNode(5, new TreeNode(6), new TreeNode(2));
const node1 = new TreeNode(1, new TreeNode(0), new TreeNode(8));
const root = new TreeNode(3, node5, node1);

const lca = lowestCommonAncestor(root, 5, 1);
console.log("LCA of 5 and 1 is:", lca.val);`
    },

    /* ==========================================
       8. HEAP AND HASHING ⚡ (Problems 76 - 85)
       ========================================== */
    {
        id: 76,
        title: "Implement a max heap",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(log N) insert/extract | Space: O(N)",
        description: "Implement a Binary Max-Heap where the parent node is always greater than or equal to its children.",
        example: "Insert 10, 30, 20 -> extractMax() returns 30",
        code: `class MaxHeap {
    constructor() {
        this.heap = [];
    }

    insert(val) {
        this.heap.push(val);
        this._bubbleUp(this.heap.length - 1);
    }

    extractMax() {
        if (this.heap.length === 0) return null;
        const max = this.heap[0];
        const end = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = end;
            this._sinkDown(0);
        }
        return max;
    }

    _bubbleUp(idx) {
        while (idx > 0) {
            let parentIdx = Math.floor((idx - 1) / 2);
            if (this.heap[idx] <= this.heap[parentIdx]) break;
            [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]];
            idx = parentIdx;
        }
    }

    _sinkDown(idx) {
        const length = this.heap.length;
        while (true) {
            let left = 2 * idx + 1;
            let right = 2 * idx + 2;
            let largest = idx;

            if (left < length && this.heap[left] > this.heap[largest]) largest = left;
            if (right < length && this.heap[right] > this.heap[largest]) largest = right;
            if (largest === idx) break;

            [this.heap[idx], this.heap[largest]] = [this.heap[largest], this.heap[idx]];
            idx = largest;
        }
    }
}

// Test cases
const maxHeap = new MaxHeap();
[10, 30, 20, 5, 40].forEach(v => maxHeap.insert(v));
console.log("Extracted max:", maxHeap.extractMax()); // 40
console.log("Extracted max:", maxHeap.extractMax()); // 30`
    },
    {
        id: 77,
        title: "Implement a min heap",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(log N) insert/extract | Space: O(N)",
        description: "Implement a Binary Min-Heap where the parent node is always smaller than or equal to its children.",
        example: "Insert 10, 30, 5 -> extractMin() returns 5",
        code: `class MinHeap {
    constructor() {
        this.heap = [];
    }

    insert(val) {
        this.heap.push(val);
        this._bubbleUp(this.heap.length - 1);
    }

    extractMin() {
        if (this.heap.length === 0) return null;
        const min = this.heap[0];
        const end = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = end;
            this._sinkDown(0);
        }
        return min;
    }

    _bubbleUp(idx) {
        while (idx > 0) {
            let parent = Math.floor((idx - 1) / 2);
            if (this.heap[idx] >= this.heap[parent]) break;
            [this.heap[idx], this.heap[parent]] = [this.heap[parent], this.heap[idx]];
            idx = parent;
        }
    }

    _sinkDown(idx) {
        const length = this.heap.length;
        while (true) {
            let left = 2 * idx + 1;
            let right = 2 * idx + 2;
            let smallest = idx;

            if (left < length && this.heap[left] < this.heap[smallest]) smallest = left;
            if (right < length && this.heap[right] < this.heap[smallest]) smallest = right;
            if (smallest === idx) break;

            [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
            idx = smallest;
        }
    }
}

// Test cases
const minHeap = new MinHeap();
[10, 30, 5, 20, 1].forEach(v => minHeap.insert(v));
console.log("Extracted min:", minHeap.extractMin()); // 1
console.log("Extracted min:", minHeap.extractMin()); // 5`
    },
    {
        id: 78,
        title: "Find the Kth-largest element in an array",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(N log K) | Space: O(K)",
        description: "Given an integer array nums and an integer k, return the kth largest element in the array.",
        example: "Input: [3, 2, 1, 5, 6, 4], k = 2\nOutput: 5",
        code: `function findKthLargest(nums, k) {
    // Min-heap simulation or sorting
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}

// Test cases
console.log("2nd largest in [3, 2, 1, 5, 6, 4]:", findKthLargest([3, 2, 1, 5, 6, 4], 2));
console.log("4th largest in [3, 2, 3, 1, 2, 4, 5, 5, 6]:", findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4));`
    },
    {
        id: 79,
        title: "Find the top K frequent elements",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(N log K) or O(N) bucket | Space: O(N)",
        description: "Given an integer array nums and an integer k, return the k most frequent elements using a Hash Map and Bucket Sort.",
        example: "Input: nums = [1, 1, 1, 2, 2, 3], k = 2\nOutput: [1, 2]",
        code: `function topKFrequent(nums, k) {
    const freqMap = new Map();
    for (let num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }

    // Sort entries by frequency descending
    const sorted = Array.from(freqMap.entries())
        .sort((a, b) => b[1] - a[1]);

    return sorted.slice(0, k).map(entry => entry[0]);
}

// Test cases
console.log("Top 2 frequent in [1, 1, 1, 2, 2, 3]:", topKFrequent([1, 1, 1, 2, 2, 3], 2));
console.log("Top 1 frequent in [1]:", topKFrequent([1], 1));`
    },
    {
        id: 80,
        title: "Find duplicates in an array",
        category: "Heap & Hashing",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Find all elements that appear more than once in an array using a Hash Set.",
        example: "Input: [4, 3, 2, 7, 8, 2, 3, 1]\nOutput: [2, 3]",
        code: `function findDuplicates(nums) {
    const seen = new Set();
    const duplicates = new Set();

    for (let num of nums) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }
    return Array.from(duplicates);
}

// Test cases
console.log("Duplicates in [4, 3, 2, 7, 8, 2, 3, 1]:", findDuplicates([4, 3, 2, 7, 8, 2, 3, 1]));
console.log("Duplicates in [1, 1, 2]:", findDuplicates([1, 1, 2]));`
    },
    {
        id: 81,
        title: "Find two elements with a given sum",
        category: "Heap & Hashing",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Given an array and a target sum, determine if there exists a pair of elements whose sum equals target, returning the pair.",
        example: "Input: arr = [10, 15, 3, 7], target = 17\nOutput: [10, 7]",
        code: `function findPairWithSum(arr, target) {
    const seen = new Set();
    for (let num of arr) {
        const diff = target - num;
        if (seen.has(diff)) {
            return [diff, num];
        }
        seen.add(num);
    }
    return null;
}

// Test cases
console.log("Pair for sum 17 in [10, 15, 3, 7]:", findPairWithSum([10, 15, 3, 7], 17));
console.log("Pair for sum 20 in [1, 4, 16, 9]:", findPairWithSum([1, 4, 16, 9], 20));`
    },
    {
        id: 82,
        title: "Find the first repeating element",
        category: "Heap & Hashing",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Find the first repeating element in an array of integers that appears more than once and whose index of first occurrence is smallest.",
        example: "Input: [10, 5, 3, 4, 3, 5, 6]\nOutput: 5",
        code: `function firstRepeatingElement(arr) {
    const count = {};
    for (let num of arr) {
        count[num] = (count[num] || 0) + 1;
    }

    for (let num of arr) {
        if (count[num] > 1) {
            return num;
        }
    }
    return -1;
}

// Test cases
console.log("First repeating in [10, 5, 3, 4, 3, 5, 6]:", firstRepeatingElement([10, 5, 3, 4, 3, 5, 6]));
console.log("First repeating in [1, 2, 3, 4]:", firstRepeatingElement([1, 2, 3, 4]));`
    },
    {
        id: 83,
        title: "Merge K sorted arrays",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(N log K) | Space: O(N)",
        description: "Merge K sorted arrays into a single completely sorted array using a divide-and-conquer approach.",
        example: "Input: [[1, 4, 7], [2, 5, 8], [3, 6, 9]]\nOutput: [1, 2, 3, 4, 5, 6, 7, 8, 9]",
        code: `function mergeKSortedArrays(arrays) {
    if (!arrays.length) return [];

    function mergeTwo(arr1, arr2) {
        const merged = [];
        let i = 0, j = 0;
        while (i < arr1.length && j < arr2.length) {
            if (arr1[i] <= arr2[j]) merged.push(arr1[i++]);
            else merged.push(arr2[j++]);
        }
        return merged.concat(arr1.slice(i)).concat(arr2.slice(j));
    }

    while (arrays.length > 1) {
        const next = [];
        for (let i = 0; i < arrays.length; i += 2) {
            if (i + 1 < arrays.length) {
                next.push(mergeTwo(arrays[i], arrays[i + 1]));
            } else {
                next.push(arrays[i]);
            }
        }
        arrays = next;
    }
    return arrays[0];
}

// Test cases
console.log("Merged K arrays:", mergeKSortedArrays([[1, 4, 7], [2, 5, 8], [3, 6, 9]]));`
    },
    {
        id: 84,
        title: "Find the Kth-smallest element",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(N log N) or O(N) QuickSelect | Space: O(1)",
        description: "Find the Kth smallest element in an unsorted array.",
        example: "Input: arr = [7, 10, 4, 3, 20, 15], k = 3\nOutput: 7",
        code: `function kthSmallest(arr, k) {
    // In-place sort or quickselect
    arr.sort((a, b) => a - b);
    return arr[k - 1];
}

// Test cases
console.log("3rd smallest in [7, 10, 4, 3, 20, 15]:", kthSmallest([7, 10, 4, 3, 20, 15], 3));
console.log("4th smallest in [7, 10, 4, 20, 15]:", kthSmallest([7, 10, 4, 20, 15], 4));`
    },
    {
        id: 85,
        title: "Find the longest consecutive sequence",
        category: "Heap & Hashing",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(N)",
        description: "Given an unsorted array of integers, find the length of the longest consecutive elements sequence in O(N) time using a Hash Set.",
        example: "Input: [100, 4, 200, 1, 3, 2]\nOutput: 4 (sequence is [1, 2, 3, 4])",
        code: `function longestConsecutive(nums) {
    const numSet = new Set(nums);
    let longestStreak = 0;

    for (let num of numSet) {
        // Only start counting if num is the beginning of a sequence
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentStreak = 1;

            while (numSet.has(currentNum + 1)) {
                currentNum += 1;
                currentStreak += 1;
            }
            longestStreak = Math.max(longestStreak, currentStreak);
        }
    }
    return longestStreak;
}

// Test cases
console.log("Longest consecutive in [100, 4, 200, 1, 3, 2]:", longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log("Longest consecutive in [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]:", longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));`
    },

    /* ==========================================
       9. GRAPHS 🕸️ (Problems 86 - 95)
       ========================================== */
    {
        id: 86,
        title: "Represent a graph using an adjacency list",
        category: "Graphs",
        difficulty: "Beginner",
        complexity: "Time: O(V + E) | Space: O(V + E)",
        description: "Design an undirected graph using an Adjacency List (Map of vertices to neighbor arrays) with addVertex and addEdge methods.",
        example: "Add vertices A, B, C; edges A-B, B-C",
        code: `class Graph {
    constructor() {
        this.adjacencyList = new Map();
    }

    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }

    addEdge(v1, v2) {
        this.addVertex(v1);
        this.addVertex(v2);
        this.adjacencyList.get(v1).push(v2);
        this.adjacencyList.get(v2).push(v1);
    }

    print() {
        const res = {};
        for (let [k, v] of this.adjacencyList) {
            res[k] = v;
        }
        return res;
    }
}

// Test cases
const g = new Graph();
g.addEdge("A", "B");
g.addEdge("B", "C");
g.addEdge("A", "C");
console.log("Adjacency List Graph:", g.print());`
    },
    {
        id: 87,
        title: "Implement Breadth-First Search (BFS)",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V + E) | Space: O(V)",
        description: "Traverse a graph level by level starting from a source node using a Queue and Visited set.",
        example: "Start at A -> visits [A, B, C, D...]",
        code: `function bfs(graph, start) {
    const visited = new Set();
    const queue = [start];
    const order = [];

    visited.add(start);

    while (queue.length > 0) {
        const vertex = queue.shift();
        order.push(vertex);

        for (let neighbor of (graph[vertex] || [])) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }
    return order;
}

// Test cases
const sampleGraph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
};

console.log("BFS Traversal from A:", bfs(sampleGraph, 'A'));`
    },
    {
        id: 88,
        title: "Implement Depth-First Search (DFS)",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V + E) | Space: O(V)",
        description: "Traverse a graph depth-first exploring as far as possible along each branch using recursion and a visited set.",
        example: "Start at A -> visits deeply before backtracking",
        code: `function dfs(graph, start) {
    const visited = new Set();
    const order = [];

    function traverse(vertex) {
        if (!vertex || visited.has(vertex)) return;
        visited.add(vertex);
        order.push(vertex);

        for (let neighbor of (graph[vertex] || [])) {
            if (!visited.has(neighbor)) {
                traverse(neighbor);
            }
        }
    }

    traverse(start);
    return order;
}

// Test cases
const graph = {
    'A': ['B', 'C'],
    'B': ['D'],
    'C': ['E'],
    'D': [],
    'E': ['F'],
    'F': []
};

console.log("DFS Traversal from A:", dfs(graph, 'A'));`
    },
    {
        id: 89,
        title: "Detect a cycle in an undirected graph",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V + E) | Space: O(V)",
        description: "Detect if an undirected graph contains a cycle using DFS with parent tracking.",
        example: "Graph: 0-1, 1-2, 2-0 -> true",
        code: `function hasCycleUndirected(adj) {
    const visited = new Set();

    function dfs(node, parent) {
        visited.add(node);

        for (let neighbor of (adj[node] || [])) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor, node)) return true;
            } else if (neighbor !== parent) {
                return true; // Visited and not parent => cycle
            }
        }
        return false;
    }

    for (let node in adj) {
        if (!visited.has(Number(node))) {
            if (dfs(Number(node), -1)) return true;
        }
    }
    return false;
}

// Test cases
const cyclic = { 0: [1, 2], 1: [0, 2], 2: [0, 1] };
console.log("Has cycle in triangle graph?", hasCycleUndirected(cyclic));

const acyclic = { 0: [1], 1: [0, 2], 2: [1] };
console.log("Has cycle in linear tree?", hasCycleUndirected(acyclic));`
    },
    {
        id: 90,
        title: "Detect a cycle in a directed graph",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V + E) | Space: O(V)",
        description: "Detect cycle in a directed graph using DFS with a Recursion Stack (visited + inStack sets).",
        example: "0 -> 1 -> 2 -> 0 -> true",
        code: `function hasCycleDirected(adj) {
    const visited = new Set();
    const recStack = new Set();

    function dfs(node) {
        visited.add(node);
        recStack.add(node);

        for (let neighbor of (adj[node] || [])) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor)) return true;
            } else if (recStack.has(neighbor)) {
                return true;
            }
        }

        recStack.delete(node);
        return false;
    }

    for (let node in adj) {
        if (!visited.has(node)) {
            if (dfs(node)) return true;
        }
    }
    return false;
}

// Test cases
const directedCycle = { 'A': ['B'], 'B': ['C'], 'C': ['A'] };
console.log("Cycle in A->B->C->A:", hasCycleDirected(directedCycle));

const dag = { 'A': ['B', 'C'], 'B': ['D'], 'C': ['D'], 'D': [] };
console.log("Cycle in DAG:", hasCycleDirected(dag));`
    },
    {
        id: 91,
        title: "Find the shortest path in an unweighted graph",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V + E) | Space: O(V)",
        description: "Find the shortest path and minimum edge distance between two nodes using Breadth-First Search (BFS).",
        example: "Shortest path from A to E",
        code: `function shortestPathBFS(graph, start, end) {
    const queue = [[start, [start]]];
    const visited = new Set([start]);

    while (queue.length > 0) {
        const [node, path] = queue.shift();
        if (node === end) return { distance: path.length - 1, path };

        for (let neighbor of (graph[node] || [])) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push([neighbor, [...path, neighbor]]);
            }
        }
    }
    return null;
}

// Test cases
const graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D'],
    'C': ['A', 'E'],
    'D': ['B', 'E'],
    'E': ['C', 'D']
};

console.log("Shortest path from A to E:", shortestPathBFS(graph, 'A', 'E'));`
    },
    {
        id: 92,
        title: "Implement Dijkstra's algorithm",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O((V + E) log V) | Space: O(V)",
        description: "Find the shortest distance from a starting source node to all other vertices in a weighted graph with non-negative edge weights.",
        example: "Distances from start node A",
        code: `function dijkstra(graph, start) {
    const distances = {};
    const visited = new Set();

    for (let node in graph) {
        distances[node] = Infinity;
    }
    distances[start] = 0;

    while (true) {
        let minNode = null;
        let minDist = Infinity;

        for (let node in distances) {
            if (!visited.has(node) && distances[node] < minDist) {
                minDist = distances[node];
                minNode = node;
            }
        }

        if (minNode === null) break;
        visited.add(minNode);

        for (let neighbor in graph[minNode]) {
            const weight = graph[minNode][neighbor];
            const newDist = distances[minNode] + weight;
            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
            }
        }
    }
    return distances;
}

// Test cases
const weightedGraph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 1, 'D': 5 },
    'C': { 'A': 2, 'B': 1, 'D': 8, 'E': 10 },
    'D': { 'B': 5, 'C': 8, 'E': 2 },
    'E': { 'C': 10, 'D': 2 }
};

console.log("Shortest distances from A:", dijkstra(weightedGraph, 'A'));`
    },
    {
        id: 93,
        title: "Implement topological sorting",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V + E) | Space: O(V)",
        description: "Linear ordering of vertices in a Directed Acyclic Graph (DAG) using Kahn's algorithm with in-degrees.",
        example: "Input: Courses with prerequisites\nOutput: Valid topological order",
        code: `function topologicalSort(numNodes, edges) {
    const inDegree = new Array(numNodes).fill(0);
    const adj = Array.from({ length: numNodes }, () => []);

    for (let [u, v] of edges) {
        adj[u].push(v);
        inDegree[v]++;
    }

    const queue = [];
    for (let i = 0; i < numNodes; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }

    const order = [];
    while (queue.length > 0) {
        const u = queue.shift();
        order.push(u);

        for (let v of adj[u]) {
            inDegree[v]--;
            if (inDegree[v] === 0) queue.push(v);
        }
    }

    return order.length === numNodes ? order : "Cycle detected (Not a DAG)";
}

// Test cases (Edges u -> v)
const edges = [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]];
console.log("Topological sort order:", topologicalSort(6, edges));`
    },
    {
        id: 94,
        title: "Find the Minimum Spanning Tree using Prim's algorithm",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(V^2) or O(E log V) | Space: O(V)",
        description: "Greedy algorithm that grows a Minimum Spanning Tree starting from a single vertex by adding the cheapest edge connecting to the tree.",
        example: "MST weight and selected edges",
        code: `function primMST(graph) {
    const vertices = Object.keys(graph);
    const inMST = new Set([vertices[0]]);
    const mstEdges = [];
    let totalWeight = 0;

    while (inMST.size < vertices.length) {
        let minEdge = null;
        let minWeight = Infinity;

        for (let u of inMST) {
            for (let v in graph[u]) {
                if (!inMST.has(v) && graph[u][v] < minWeight) {
                    minWeight = graph[u][v];
                    minEdge = { u, v, weight: minWeight };
                }
            }
        }

        if (!minEdge) break;
        inMST.add(minEdge.v);
        mstEdges.push(minEdge);
        totalWeight += minEdge.weight;
    }

    return { totalWeight, mstEdges };
}

// Test cases
const graph = {
    '0': { '1': 4, '7': 8 },
    '1': { '0': 4, '2': 8, '7': 11 },
    '7': { '0': 8, '1': 11, '8': 7, '6': 1 },
    '6': { '7': 1, '8': 6, '5': 2 },
    '2': { '1': 8, '8': 2 },
    '8': { '2': 2, '7': 7, '6': 6 },
    '5': { '6': 2 }
};

console.log("Prim's MST Result:", primMST(graph));`
    },
    {
        id: 95,
        title: "Find the Minimum Spanning Tree using Kruskal's algorithm",
        category: "Graphs",
        difficulty: "Intermediate",
        complexity: "Time: O(E log E) | Space: O(V)",
        description: "Find an MST by sorting all edges by weight and greedily picking them using Disjoint Set Union (Union-Find) to prevent cycles.",
        example: "Sorted edges + DSU union",
        code: `class DSU {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
    }
    find(i) {
        if (this.parent[i] === i) return i;
        return this.parent[i] = this.find(this.parent[i]);
    }
    union(i, j) {
        const rootI = this.find(i);
        const rootJ = this.find(j);
        if (rootI !== rootJ) {
            this.parent[rootI] = rootJ;
            return true;
        }
        return false;
    }
}

function kruskalMST(numVertices, edges) {
    // Sort edges by weight
    edges.sort((a, b) => a[2] - b[2]);
    const dsu = new DSU(numVertices);
    const mst = [];
    let totalWeight = 0;

    for (let [u, v, weight] of edges) {
        if (dsu.union(u, v)) {
            mst.push({ u, v, weight });
            totalWeight += weight;
        }
    }
    return { totalWeight, mst };
}

// Test cases: [u, v, weight]
const edges = [
    [0, 1, 10], [0, 2, 6], [0, 3, 5],
    [1, 3, 15], [2, 3, 4]
];

console.log("Kruskal's MST:", kruskalMST(4, edges));`
    },

    /* ==========================================
       10. DYNAMIC PROGRAMMING (DP) 🧩 (Problems 96 - 105)
       ========================================== */
    {
        id: 96,
        title: "Fibonacci using dynamic programming",
        category: "Dynamic Programming",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Calculate the Nth Fibonacci number using bottom-up DP tabulation with two state variables.",
        example: "Input: 10\nOutput: 55",
        code: `function fibonacciDP(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;

    let prev2 = 0;
    let prev1 = 1;

    for (let i = 2; i <= n; i++) {
        let curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

// Test cases
console.log("Fibonacci(10):", fibonacciDP(10));
console.log("Fibonacci(20):", fibonacciDP(20));
console.log("Fibonacci(45):", fibonacciDP(45));`
    },
    {
        id: 97,
        title: "Climbing Stairs",
        category: "Dynamic Programming",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
        example: "Input: n = 4\nOutput: 5 ways",
        code: `function climbStairs(n) {
    if (n <= 2) return n;
    let oneStepBefore = 2;
    let twoStepsBefore = 1;

    for (let i = 3; i <= n; i++) {
        let current = oneStepBefore + twoStepsBefore;
        twoStepsBefore = oneStepBefore;
        oneStepBefore = current;
    }
    return oneStepBefore;
}

// Test cases
console.log("Ways to climb 3 stairs:", climbStairs(3)); // 3
console.log("Ways to climb 4 stairs:", climbStairs(4)); // 5
console.log("Ways to climb 5 stairs:", climbStairs(5)); // 8`
    },
    {
        id: 98,
        title: "Minimum Cost Climbing Stairs",
        category: "Dynamic Programming",
        difficulty: "Beginner",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Given an integer array cost where cost[i] is the cost of ith step, find the minimum cost to reach the top floor starting from index 0 or 1.",
        example: "Input: cost = [10, 15, 20]\nOutput: 15",
        code: `function minCostClimbingStairs(cost) {
    let downOne = cost[1];
    let downTwo = cost[0];

    for (let i = 2; i < cost.length; i++) {
        let current = cost[i] + Math.min(downOne, downTwo);
        downTwo = downOne;
        downOne = current;
    }
    return Math.min(downOne, downTwo);
}

// Test cases
console.log("Min cost for [10, 15, 20]:", minCostClimbingStairs([10, 15, 20]));
console.log("Min cost for [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]:", minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]));`
    },
    {
        id: 99,
        title: "House Robber",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(N) | Space: O(1)",
        description: "Determine the maximum amount of money you can rob tonight without alerting the police (cannot rob adjacent houses).",
        example: "Input: [2, 7, 9, 3, 1]\nOutput: 12 (rob house 1, 3, 5: 2 + 9 + 1 = 12)",
        code: `function rob(nums) {
    if (!nums || nums.length === 0) return 0;
    if (nums.length === 1) return nums[0];

    let prev2 = 0;
    let prev1 = 0;

    for (let num of nums) {
        let temp = Math.max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = temp;
    }
    return prev1;
}

// Test cases
console.log("Max robbed in [1, 2, 3, 1]:", rob([1, 2, 3, 1])); // 4
console.log("Max robbed in [2, 7, 9, 3, 1]:", rob([2, 7, 9, 3, 1])); // 12`
    },
    {
        id: 100,
        title: "Coin Change",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(Amount * Coins) | Space: O(Amount)",
        description: "Compute the fewest number of coins that you need to make up a given amount. If that amount of money cannot be made up, return -1.",
        example: "Input: coins = [1, 2, 5], amount = 11\nOutput: 3 (5 + 5 + 1)",
        code: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;

    for (let coin of coins) {
        for (let i = coin; i <= amount; i++) {
            dp[i] = Math.min(dp[i], dp[i - coin] + 1);
        }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
}

// Test cases
console.log("Coins needed for 11 using [1, 2, 5]:", coinChange([1, 2, 5], 11));
console.log("Coins needed for 3 using [2]:", coinChange([2], 3));
console.log("Coins needed for 0:", coinChange([1], 0));`
    },
    {
        id: 101,
        title: "0/1 Knapsack",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(N * W) | Space: O(W)",
        description: "Given weights and values of N items, put these items in a knapsack of capacity W to get the maximum total value.",
        example: "Input: values = [60, 100, 120], weights = [10, 20, 30], W = 50\nOutput: 220",
        code: `function knapSack(values, weights, W) {
    const n = values.length;
    const dp = new Array(W + 1).fill(0);

    for (let i = 0; i < n; i++) {
        for (let w = W; w >= weights[i]; w--) {
            dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
        }
    }
    return dp[W];
}

// Test cases
const values = [60, 100, 120];
const weights = [10, 20, 30];
const W = 50;

console.log("Max knapsack value:", knapSack(values, weights, W));`
    },
    {
        id: 102,
        title: "Longest Common Subsequence (LCS)",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(M * N) | Space: O(M * N)",
        description: "Given two strings text1 and text2, return the length of their longest common subsequence using 2D DP.",
        example: "Input: text1 = 'abcde', text2 = 'ace'\nOutput: 3 (subsequence 'ace')",
        code: `function longestCommonSubsequence(text1, text2) {
    const m = text1.length;
    const n = text2.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}

// Test cases
console.log("LCS of 'abcde' & 'ace':", longestCommonSubsequence("abcde", "ace"));
console.log("LCS of 'abc' & 'abc':", longestCommonSubsequence("abc", "abc"));
console.log("LCS of 'abc' & 'def':", longestCommonSubsequence("abc", "def"));`
    },
    {
        id: 103,
        title: "Longest Increasing Subsequence (LIS)",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(N^2) | Space: O(N)",
        description: "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
        example: "Input: [10, 9, 2, 5, 3, 7, 101, 18]\nOutput: 4 ([2, 3, 7, 101])",
        code: `function lengthOfLIS(nums) {
    if (!nums || nums.length === 0) return 0;
    const dp = new Array(nums.length).fill(1);
    let maxLIS = 1;

    for (let i = 1; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        maxLIS = Math.max(maxLIS, dp[i]);
    }
    return maxLIS;
}

// Test cases
console.log("LIS in [10, 9, 2, 5, 3, 7, 101, 18]:", lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]));
console.log("LIS in [0, 1, 0, 3, 2, 3]:", lengthOfLIS([0, 1, 0, 3, 2, 3]));`
    },
    {
        id: 104,
        title: "Subset Sum Problem",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(N * Sum) | Space: O(Sum)",
        description: "Given a set of non-negative integers and a value sum, determine if there is a subset of the given set with sum equal to given sum.",
        example: "Input: arr = [3, 34, 4, 12, 5, 2], sum = 9\nOutput: true (subset: [4, 5])",
        code: `function isSubsetSum(arr, targetSum) {
    const dp = new Array(targetSum + 1).fill(false);
    dp[0] = true;

    for (let num of arr) {
        for (let j = targetSum; j >= num; j--) {
            if (dp[j - num]) {
                dp[j] = true;
            }
        }
    }
    return dp[targetSum];
}

// Test cases
console.log("Is subset sum 9 possible in [3, 34, 4, 12, 5, 2]?", isSubsetSum([3, 34, 4, 12, 5, 2], 9));
console.log("Is subset sum 30 possible in [3, 34, 4, 12, 5, 2]?", isSubsetSum([3, 34, 4, 12, 5, 2], 30));`
    },
    {
        id: 105,
        title: "Edit Distance",
        category: "Dynamic Programming",
        difficulty: "Intermediate",
        complexity: "Time: O(M * N) | Space: O(M * N)",
        description: "Given two strings word1 and word2, return the minimum number of operations (insert, delete, replace) required to convert word1 to word2.",
        example: "Input: word1 = 'horse', word2 = 'ros'\nOutput: 3",
        code: `function minDistance(word1, word2) {
    const m = word1.length;
    const n = word2.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // deletion
                    dp[i][j - 1],     // insertion
                    dp[i - 1][j - 1]  // replacement
                );
            }
        }
    }
    return dp[m][n];
}

// Test cases
console.log("Edit distance 'horse' -> 'ros':", minDistance("horse", "ros"));
console.log("Edit distance 'intention' -> 'execution':", minDistance("intention", "execution"));`
    }
];

// Attach to window for global access
if (typeof window !== "undefined") {
    window.dsaProblems = dsaProblems;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = dsaProblems;
}
