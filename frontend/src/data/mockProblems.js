// Sample coding problems (mock data, not from the backend).

export const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
]

export const DIFFICULTIES = ['Easy', 'Medium']

export const PROBLEMS = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    topics: ['Array', 'Hash map'],
    description:
      'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. Each input has exactly one solution, and you may not use the same element twice.',
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
    ],
    hint: 'A hash map lets you look up the number you still need in one step.',
    starterCode: {
      javascript: 'function twoSum(nums, target) {\n  // write your solution here\n}\n',
      python: 'def two_sum(nums, target):\n    # write your solution here\n    pass\n',
    },
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    difficulty: 'Easy',
    topics: ['String'],
    description:
      'Write a function that takes a string and returns it reversed.',
    examples: [
      { input: 's = "hello"', output: '"olleh"' },
      { input: 's = "Interview"', output: '"weivretnI"' },
    ],
    hint: 'Try two pointers swapping from both ends, or build the string backwards.',
    starterCode: {
      javascript: 'function reverseString(s) {\n  // write your solution here\n}\n',
      python: 'def reverse_string(s):\n    # write your solution here\n    pass\n',
    },
  },
  {
    id: 'valid-palindrome',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    topics: ['String', 'Two pointers'],
    description:
      'Return true if the string reads the same forwards and backwards, ignoring case and non-alphanumeric characters.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
      { input: 's = "race a car"', output: 'false' },
    ],
    hint: 'Clean the string first, then compare the two ends moving inwards.',
    starterCode: {
      javascript: 'function isPalindrome(s) {\n  // write your solution here\n}\n',
      python: 'def is_palindrome(s):\n    # write your solution here\n    pass\n',
    },
  },
  {
    id: 'fizzbuzz',
    title: 'FizzBuzz',
    difficulty: 'Easy',
    topics: ['Math', 'Loops'],
    description:
      'Given n, return an array of strings from 1 to n. Use "Fizz" for multiples of 3, "Buzz" for multiples of 5, and "FizzBuzz" for multiples of both. Otherwise use the number as a string.',
    examples: [
      { input: 'n = 5', output: '["1", "2", "Fizz", "4", "Buzz"]' },
    ],
    hint: 'Check the "both" case (divisible by 15) before the single cases.',
    starterCode: {
      javascript: 'function fizzBuzz(n) {\n  // write your solution here\n}\n',
      python: 'def fizz_buzz(n):\n    # write your solution here\n    pass\n',
    },
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Medium',
    topics: ['Stack', 'String'],
    description:
      'Given a string containing only ()[]{} characters, return true if every bracket is closed by the same type, in the correct order.',
    examples: [
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    hint: 'Push opening brackets on a stack and pop when you see a closing one.',
    starterCode: {
      javascript: 'function isValid(s) {\n  // write your solution here\n}\n',
      python: 'def is_valid(s):\n    # write your solution here\n    pass\n',
    },
  },
  {
    id: 'max-subarray',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    topics: ['Array', 'Dynamic programming'],
    description:
      'Given an integer array nums, find the contiguous subarray with the largest sum and return that sum.',
    examples: [
      { input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6' },
      { input: 'nums = [1]', output: '1' },
    ],
    hint: "At each position, decide whether to extend the previous subarray or start a new one (Kadane's algorithm).",
    starterCode: {
      javascript: 'function maxSubArray(nums) {\n  // write your solution here\n}\n',
      python: 'def max_sub_array(nums):\n    # write your solution here\n    pass\n',
    },
  },
]
