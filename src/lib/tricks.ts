/** The key idea behind the optimal solution, by problem slug. Shown in the problem pane. */
export type Trick = {
  /** the one insight that makes it click */
  idea: string;
  /** optimal time / space */
  cost: string;
};

export const TRICKS: Record<string, Trick> = {
  "two-sum": {
    idea: "One pass with a hash map value→index. For each x look up target−x first, then store x, so you never pair an element with itself.",
    cost: "O(n) time, O(n) space",
  },
  "contains-duplicate": {
    idea: "Add each number to a set; if it's already there, return true. (Sorting and comparing neighbours trades the space for O(n log n).)",
    cost: "O(n) time, O(n) space",
  },
  "valid-anagram": {
    idea: "Different lengths → false. Otherwise one count array of 26: +1 for each char of s, −1 for each char of t, all zeros means anagram. Use a hash map if Unicode is allowed.",
    cost: "O(n) time, O(1) space",
  },
  "group-anagrams": {
    idea: "Anagrams share a key: the sorted word, or better a 26-count tuple (no sort). Map key → list of words and return the values.",
    cost: "O(n·k) time with count keys, O(n·k) space",
  },
  "top-k-frequent-elements": {
    idea: "Bucket sort by frequency: count values, then put each value in buckets[count] (size n+1). Read buckets from highest count down until you have k. Beats the heap's n log k.",
    cost: "O(n) time, O(n) space",
  },
  "product-of-array-except-self": {
    idea: "No division. Pass 1 left→right: out[i] = product of everything left of i. Pass 2 right→left: multiply out[i] by a running product of everything right of i.",
    cost: "O(n) time, O(1) extra space",
  },
  "valid-sudoku": {
    idea: "One pass, three sets per index: rows[r], cols[c], boxes[(r//3, c//3)]. Any repeat inside one of them means invalid. The box id is just integer-dividing the coordinates by 3.",
    cost: "O(81) = O(1)",
  },
  "encode-and-decode-strings": {
    idea: "Length-prefix every string: \"4#abcd\". To decode, read digits up to '#', then take exactly that many chars and jump past them. Works even if the strings contain '#' or digits, which a plain delimiter can't.",
    cost: "O(total chars) time and space",
  },
  "longest-consecutive-sequence": {
    idea: "Put everything in a set. Only start counting from x when x−1 is NOT in the set (x is a sequence start), then walk x+1, x+2… while present. Each number is walked once, so it's linear without sorting.",
    cost: "O(n) time, O(n) space",
  },
  "valid-palindrome": {
    idea: "Two pointers from the ends, skip non-alphanumeric characters, compare lowercased. No cleaned copy needed.",
    cost: "O(n) time, O(1) space",
  },
  "two-sum-ii-input-array-is-sorted": {
    idea: "Sorted means two pointers: sum too small → move left up, too big → move right down. Each move rules out a whole row of pairs, and no map is needed.",
    cost: "O(n) time, O(1) space",
  },
  "3sum": {
    idea: "Sort, fix nums[i] (skip repeated values), then run Two Sum II with two pointers on the rest. After a hit move both pointers and skip duplicates on the left. Stop once nums[i] > 0.",
    cost: "O(n²) time, O(1) extra space",
  },
  "container-with-most-water": {
    idea: "Pointers at both ends, area = min(h[l], h[r]) × width. Always move the shorter side: the width only shrinks, so keeping the shorter wall can never beat the current area.",
    cost: "O(n) time, O(1) space",
  },
  "merge-sorted-array": {
    idea: "Merge from the BACK. Pointers at the last real element of each array and at the last slot of nums1; write the larger one there. Nothing gets overwritten, and any leftover nums2 is copied in at the end.",
    cost: "O(m+n) time, O(1) space",
  },
  "remove-duplicates-from-sorted-array": {
    idea: "Slow write pointer, fast read pointer. When nums[fast] differs from nums[slow], advance slow and copy it. The answer is slow+1. Duplicates are always adjacent because it's sorted.",
    cost: "O(n) time, O(1) space",
  },
  "remove-element": {
    idea: "Write pointer: copy every element that isn't val to nums[w++]. Return w. If val is rare, swap with the last element and shrink instead, to avoid copying everything.",
    cost: "O(n) time, O(1) space",
  },
  "sort-array-by-parity": {
    idea: "Two pointers l and r. If nums[l] is even, l++. Otherwise swap it with nums[r] and r−−. Evens collect at the front in place.",
    cost: "O(n) time, O(1) space",
  },
  "move-zeroes": {
    idea: "Keep a write index for the next non-zero spot. Swap nums[i] with nums[write] whenever nums[i] ≠ 0. Zeros drift to the end and the order of non-zeros stays stable.",
    cost: "O(n) time, O(1) space",
  },
  "max-consecutive-ones": {
    idea: "Running count: +1 on a 1, reset to 0 on a 0, and track the max as you go.",
    cost: "O(n) time, O(1) space",
  },
  "squares-of-a-sorted-array": {
    idea: "The largest square is at one of the two ends (negatives square big). Two pointers on the ends, and fill the result from the back with whichever square is larger.",
    cost: "O(n) time, O(n) output",
  },
  "height-checker": {
    idea: "Compare to the sorted version and count mismatches. Heights are ≤ 100, so counting sort gives the sorted order in O(n) without building and sorting a copy.",
    cost: "O(n) time, O(1) space",
  },
  "duplicate-zeros": {
    idea: "Two passes. First count how many zeros fit in the first n slots to find where the finished array ends. Then fill from the back, writing each zero twice. The trap: a zero landing on the very last slot is written only once.",
    cost: "O(n) time, O(1) space",
  },
  "valid-mountain-array": {
    idea: "Walk up while strictly increasing, then walk down while strictly decreasing. Valid only if the peak isn't the first or last index and the downhill walk reaches the end.",
    cost: "O(n) time, O(1) space",
  },
  "replace-elements-with-greatest-element-on-right-side": {
    idea: "Go right→left with a running max (start at −1). For each i: save the old value, set arr[i] = max, then max = max(max, old value).",
    cost: "O(n) time, O(1) space",
  },
  "find-numbers-with-even-number-of-digits": {
    idea: "Count digits with len(str(x)) or floor(log10(x))+1 and test it's even. Since x ≤ 10^5 you can also check the ranges 10–99, 1000–9999 and 100000 directly.",
    cost: "O(n) time, O(1) space",
  },
  "check-if-n-and-its-double-exist": {
    idea: "One pass with a set. For each x check whether 2x is in the set, or x/2 (when x is even) is. Then add x. Checking before adding handles zero correctly, since it needs two zeros.",
    cost: "O(n) time, O(n) space",
  },
  "maximum-subarray": {
    idea: "Kadane's: cur = max(x, cur + x), best = max(best, cur). If the running sum goes negative it can only hurt, so start fresh at the next element.",
    cost: "O(n) time, O(1) space",
  },
  "valid-parentheses": {
    idea: "Stack. Push openers; on a closer the top must be its matching opener (a closer→opener map keeps it short). Valid only if the stack is empty at the end.",
    cost: "O(n) time, O(n) space",
  },
  "longest-substring-without-repeating-characters": {
    idea: "Sliding window plus a map char→last index. On a repeat, jump left to max(left, last[c] + 1) instead of shrinking one step at a time. The max stops left from moving backwards.",
    cost: "O(n) time, O(min(n, alphabet)) space",
  },
  "best-time-to-buy-and-sell-stock": {
    idea: "Track the lowest price so far. At each price, profit = price − min, and best is the max of those. You only ever need the cheapest day before today.",
    cost: "O(n) time, O(1) space",
  },
  "maximum-product-subarray": {
    idea: "A negative flips the biggest into the smallest, so track both the max AND min product ending here. At each x: new max/min come from x, x·max and x·min. Answer is the best max.",
    cost: "O(n) time, O(1) space",
  },
  "minimum-size-subarray-sum": {
    idea: "All numbers are positive, so a sliding window works. Grow the right end, and while sum ≥ target record the length and shrink from the left. Each index enters and leaves once.",
    cost: "O(n) time, O(1) space",
  },
  "max-consecutive-ones-iii": {
    idea: "Longest window with at most k zeros. Extend right; when zeros > k, move left until it's back to k. Answer is the largest window length seen.",
    cost: "O(n) time, O(1) space",
  },
  "min-stack": {
    idea: "Store (value, min-so-far) on every push, so the min is always the top's second field. A second stack of minimums works too. Everything is O(1).",
    cost: "O(1) per op, O(n) space",
  },
  "evaluate-reverse-polish-notation": {
    idea: "Stack of numbers. On an operator pop b first, then a, and push a op b (order matters for − and ÷). Division truncates toward zero: use int(a / b) in Python, not //.",
    cost: "O(n) time, O(n) space",
  },
  "car-fleet": {
    idea: "Sort cars by position, closest to the target first. Compute each arrival time (target − pos) / speed. A car with a larger time than the fleet ahead can't catch it and starts a new fleet; otherwise it merges. Count the new fleets.",
    cost: "O(n log n) time, O(n) space",
  },
  "daily-temperatures": {
    idea: "Monotonic stack of indices with decreasing temperatures. When today is warmer than the top, pop it and set answer[top] = i − top. Whatever is left never gets a warmer day.",
    cost: "O(n) time, O(n) space",
  },
  "binary-search": {
    idea: "lo=0, hi=n−1, loop while lo ≤ hi, mid = lo + (hi − lo) // 2, and discard the half that can't contain the target (mid ± 1). Getting the bounds consistent is the whole problem.",
    cost: "O(log n) time, O(1) space",
  },
  "search-a-2d-matrix": {
    idea: "Rows are sorted and chained, so the matrix is one sorted array of m·n items. Binary search over indexes 0..m·n−1 and map mid to row = mid // n, col = mid % n.",
    cost: "O(log(m·n)) time, O(1) space",
  },
  "koko-eating-bananas": {
    idea: "Binary search on the answer, the speed k in [1, max(piles)]. A speed is feasible if Σ ceil(p / k) ≤ h, and feasibility only goes false→true as k grows, so find the smallest feasible k. Ceil without floats: (p + k − 1) // k.",
    cost: "O(n · log max(piles)) time, O(1) space",
  },
  "longest-repeating-character-replacement": {
    idea: "Window is valid when length − (count of its most frequent char) ≤ k. Keep maxFreq as a high-water mark that is never decreased: it only matters when it grows, so the window never needs to shrink, only slide.",
    cost: "O(n) time, O(26) space",
  },
};
