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
  "trapping-rain-water": {
    idea: "Water above a bar = min(tallest to its left, tallest to its right) − its height. Two pointers with a running max on each side: always process the side with the smaller max, because the other side has a wall at least that tall, so that side's water is already known.",
    cost: "O(n) time, O(1) space",
  },
  "search-in-rotated-sorted-array": {
    idea: "Binary search where one half of [l, r] is always sorted. If nums[l] ≤ nums[mid] the left half is sorted: go left only if the target lies inside it, else go right. Otherwise mirror it with the right half.",
    cost: "O(log n) time, O(1) space",
  },
  "find-minimum-in-rotated-sorted-array": {
    idea: "Compare mid to the RIGHT end. If nums[mid] > nums[r] the minimum is to the right (l = mid + 1), else mid could be the minimum (r = mid). Loop while l < r and return nums[l].",
    cost: "O(log n) time, O(1) space",
  },
  "permutation-in-string": {
    idea: "Fixed-size sliding window of length len(s1). Keep 26 letter counts for the window and for s1, slide one step (add the new char, remove the old one), and check whether the counts match. A 'matches' counter makes each check O(1).",
    cost: "O(n) time, O(26) space",
  },
  "largest-rectangle-in-histogram": {
    idea: "Monotonic increasing stack of (start index, height). A shorter bar ends every taller bar before it: pop them, area = height × (i − start), and the new bar inherits the earliest popped start. Flush what's left at the end using n as the right edge.",
    cost: "O(n) time, O(n) space",
  },
  "median-of-two-sorted-arrays": {
    idea: "Binary search the partition on the SMALLER array. Pick i in A and j = (m + n + 1) // 2 − i in B. The split is correct when A[i−1] ≤ B[j] and B[j−1] ≤ A[i] (use ±∞ at the edges). The median comes from the max of the left side, plus the min of the right side if m + n is even.",
    cost: "O(log min(m, n)) time, O(1) space",
  },
  "minimum-window-substring": {
    idea: "Sliding window with a need-count map and a counter of characters still missing. Expand right until nothing is missing, then shrink left while the window stays valid, recording the shortest. Only count a character as satisfied when its need reaches exactly 0.",
    cost: "O(n + m) time, O(alphabet) space",
  },
  "sliding-window-maximum": {
    idea: "Monotonic decreasing deque of indices. Before adding i, pop from the back while those values are smaller (they can never be a max again). Pop the front if it has left the window. The front is the max of the current window.",
    cost: "O(n) time, O(k) space",
  },
};

/** What the optimal solution is built from: the data structure(s), and the algorithm/pattern. */
export type Dsa = {
  ds: string;
  algo: string;
};

export const DSA: Record<string, Dsa> = {
  "two-sum": { ds: "Hash map (value → index)", algo: "One-pass lookup" },
  "contains-duplicate": { ds: "Hash set", algo: "Membership check" },
  "valid-anagram": { ds: "Array of 26 counts (or hash map)", algo: "Frequency counting" },
  "group-anagrams": { ds: "Hash map (key → list of words)", algo: "Canonical-key grouping" },
  "top-k-frequent-elements": { ds: "Hash map + bucket array (index = frequency)", algo: "Bucket sort (heap is the alternative)" },
  "product-of-array-except-self": { ds: "Array", algo: "Prefix and suffix products" },
  "valid-sudoku": { ds: "Hash sets (rows, columns, boxes)", algo: "Single-pass duplicate check" },
  "encode-and-decode-strings": { ds: "String", algo: "Length-prefix encoding" },
  "longest-consecutive-sequence": { ds: "Hash set", algo: "Sequence-start detection" },
  "valid-palindrome": { ds: "String", algo: "Two pointers" },
  "two-sum-ii-input-array-is-sorted": { ds: "Sorted array", algo: "Two pointers" },
  "3sum": { ds: "Sorted array", algo: "Sort + two pointers" },
  "container-with-most-water": { ds: "Array", algo: "Two pointers (greedy)" },
  "merge-sorted-array": { ds: "Arrays", algo: "Three pointers, merging from the back" },
  "remove-duplicates-from-sorted-array": { ds: "Sorted array", algo: "Slow/fast pointers, in place" },
  "remove-element": { ds: "Array", algo: "Write pointer, in place" },
  "sort-array-by-parity": { ds: "Array", algo: "Two-pointer partition" },
  "move-zeroes": { ds: "Array", algo: "Write pointer + swap" },
  "max-consecutive-ones": { ds: "Array", algo: "Running counter" },
  "squares-of-a-sorted-array": { ds: "Sorted array", algo: "Two pointers, filling from the back" },
  "height-checker": { ds: "Array of counts (heights ≤ 100)", algo: "Counting sort" },
  "duplicate-zeros": { ds: "Array", algo: "Two passes, filling from the back" },
  "valid-mountain-array": { ds: "Array", algo: "Linear scan (climb, then descend)" },
  "replace-elements-with-greatest-element-on-right-side": { ds: "Array", algo: "Right-to-left running maximum" },
  "find-numbers-with-even-number-of-digits": { ds: "Integers (or strings)", algo: "Digit counting" },
  "check-if-n-and-its-double-exist": { ds: "Hash set", algo: "One-pass lookup" },
  "maximum-subarray": { ds: "Array", algo: "Kadane's algorithm (dynamic programming)" },
  "valid-parentheses": { ds: "Stack + hash map (closer → opener)", algo: "Stack matching" },
  "longest-substring-without-repeating-characters": { ds: "Hash map (char → last index)", algo: "Sliding window" },
  "best-time-to-buy-and-sell-stock": { ds: "Array", algo: "One pass with a running minimum" },
  "maximum-product-subarray": { ds: "Array", algo: "Dynamic programming (track max and min)" },
  "minimum-size-subarray-sum": { ds: "Array", algo: "Sliding window (variable size)" },
  "max-consecutive-ones-iii": { ds: "Array", algo: "Sliding window (variable size)" },
  "min-stack": { ds: "Stack of (value, min-so-far) pairs", algo: "Auxiliary minimum tracking" },
  "evaluate-reverse-polish-notation": { ds: "Stack", algo: "Stack evaluation" },
  "car-fleet": { ds: "Array of (position, time) pairs + stack", algo: "Sort, then scan from the target" },
  "daily-temperatures": { ds: "Stack of indices", algo: "Monotonic stack" },
  "binary-search": { ds: "Sorted array", algo: "Binary search" },
  "search-a-2d-matrix": { ds: "2D array treated as one sorted array", algo: "Binary search on a flattened index" },
  "koko-eating-bananas": { ds: "Array", algo: "Binary search on the answer" },
  "longest-repeating-character-replacement": { ds: "Array of 26 counts", algo: "Sliding window" },
  "trapping-rain-water": { ds: "Array", algo: "Two pointers (or prefix/suffix maximums)" },
  "search-in-rotated-sorted-array": { ds: "Rotated sorted array", algo: "Modified binary search" },
  "find-minimum-in-rotated-sorted-array": { ds: "Rotated sorted array", algo: "Modified binary search" },
  "permutation-in-string": { ds: "Two arrays of 26 counts", algo: "Fixed-size sliding window" },
  "largest-rectangle-in-histogram": { ds: "Stack of (start index, height)", algo: "Monotonic stack" },
  "median-of-two-sorted-arrays": { ds: "Two sorted arrays", algo: "Binary search on the partition" },
  "minimum-window-substring": { ds: "Hash map of needed counts", algo: "Sliding window" },
  "sliding-window-maximum": { ds: "Deque of indices", algo: "Monotonic deque" },
};
