// Bug data for all 30 tasks
const bugData = [
  {
    id: "2",
    name: "Min Cost Path",
    category: "Logic Error / DP Index",
    description: "Find minimum cost path to reach (m,n) from (0,0) in a grid",
    bugCode: `def min_cost(cost, m, n):
    tc = [[0 for x in range(n)] for x in range(m)]
    tc[0][0] = cost[0][0]
    for i in range(1, m+1):
        tc[i][0] = tc[i-1][0] + cost[i][0]
    for j in range(1, n+1):
        tc[0][j] = tc[0][j-1] + cost[0][j]
    for i in range(1, m+1):
        for j in range(1, n+1):
            tc[i][j] = min(tc[i-1][j-1], tc[<span class="bug-highlight">i-1][j]</span>, tc[i][j-1]) + cost[i][j]  # Bug: tc[i-1][j] instead of tc[i-1][j-1]
    return tc[m][n]`,
    bug: "Uses tc[i-1][j] instead of tc[i-1][j-1] for diagonal",
    llmFound: true,
    llmTests: "5 example-based tests",
    llmFailed: "2/5",
    llmReason: "Direct test cases caught incorrect path costs",
    humanFound: true,
    humanTests: "5 properties",
    humanFailed: "3/5",
    humanReason: "Property tests detected path violations",
  },
  {
    id: "27",
    name: "Remove Digits",
    category: "Pattern/Regex Error",
    description: "Remove all digits from a list of strings",
    bugCode: `import re
def remove(list):
    pattern = '<span class="bug-highlight">[1-9]</span>'  # Bug: [1-9] instead of [0-9]
    list = [re.sub(pattern, '', i) for i in list]
    return list`,
    bug: "Pattern [1-9] doesn't match digit 0",
    llmFound: true,
    llmTests: "10 example-based tests",
    llmFailed: "Tests with '0'",
    llmReason: "LLM included test cases with '0' digit",
    humanFound: true,
    humanTests: "4 properties",
    humanFailed: "2/4",
    humanReason: "'Contains No Digits' property failed on inputs with '0'",
  },
  {
    id: "28",
    name: "Binomial Coefficient",
    category: "Error Handling",
    description: "Calculate binomial coefficient C(n,k)",
    bugCode: `def binomial_Coeff(n, k):
    if k < 0 or k > n:
        return <span class="bug-highlight">-1</span>  # Bug: returns -1 instead of 0 or raising error
    if k == 0 or k == n:
        return 1
    return binomial_Coeff(n-1, k-1) + binomial_Coeff(n-1, k)`,
    bug: "Returns -1 for invalid inputs instead of 0",
    llmFound: false,
    llmTests: "Example tests",
    llmFailed: "0",
    llmReason: "Didn't test invalid input cases",
    humanFound: true,
    humanTests: "Property tests",
    humanFailed: "Multiple",
    humanReason: "Properties caught invalid return value",
  },
  {
    id: "58",
    name: "Opposite Signs",
    category: "Boundary Error",
    description: "Check if two integers have opposite signs",
    bugCode: `def opposite_Signs(x, y):
    return (x * y) < <span class="bug-highlight">-1</span>  # Bug: < -1 instead of < 0`,
    bug: "Uses < -1 instead of < 0, fails for (±1, ∓1)",
    llmFound: false,
    llmTests: "14 example tests",
    llmFailed: "0/14",
    llmReason: "Missed exact boundary case (1,-1)",
    humanFound: false,
    humanTests: "4 properties",
    humanFailed: "0/4",
    humanReason: "Random generation missed the specific pair",
  },
  {
    id: "69",
    name: "Is Sublist",
    category: "Off-by-one Error",
    description: "Check if list contains given contiguous sublist",
    bugCode: `def is_sublist(l, s):
    sub_set = False
    if s == []:
        return sub_set
    if s == l:
        return True
    for i in range(len(l)):
        if l[i] == s[0]:
            n = 1
            while <span class="bug-highlight">n >= len(s)-1</span>:  # Bug: >= instead of <
                n += 1
                if l[i+n] != s[n]:
                    break
            else:
                return True
    return sub_set`,
    bug: "Loop condition causes IndexError",
    llmFound: true,
    llmTests: "14 example tests",
    llmFailed: "2",
    llmReason: "Caught duplicate and mismatch cases",
    humanFound: true,
    humanTests: "Property tests",
    humanFailed: "Multiple",
    humanReason: "Automatically found minimal failing input",
  },
  {
    id: "92",
    name: "Is Undulating",
    category: "Off-by-one Error",
    description: "Check if number's digits alternate",
    bugCode: `def is_undulating(n):
    n = str(n)
    if len(n) <= 2:
        return False
    for i in range(<span class="bug-highlight">2, len(n)-1</span>):  # Bug: skips last digit
        if n[i] != n[i-2]:
            return False
    return True`,
    bug: "Loop skips last digit in check",
    llmFound: false,
    llmTests: "Example tests",
    llmFailed: "0",
    llmReason: "Didn't test 3-digit edge cases",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "0",
    humanReason: "Properties too general for this pattern",
  },
  {
    id: "103",
    name: "Eulerian Number",
    category: "Recursive Argument Error",
    description: "Compute Eulerian number A(n,m)",
    bugCode: `def eulerian_num(n, m):
    if m >= n or n == 0:
        return 0
    if m == 0:
        return 1
    return ((n - m) * eulerian_num(n - 1, m - 1) + 
            (m + 1) * eulerian_num(<span class="bug-highlight">n - 1, m - 1</span>))  # Bug: should be (n-1, m)`,
    bug: "Second term uses wrong argument",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Mathematical examples caught incorrect values",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Mathematical properties detected error",
  },
  {
    id: "131",
    name: "Reverse Vowels",
    category: "Missing Case Handling",
    description: "Reverse vowels in a string",
    bugCode: `def reverse_vowels(str1):
    vowels = '<span class="bug-highlight">aeiou</span>'  # Bug: missing uppercase
    str1 = list(str1)
    start = 0
    end = len(str1) - 1
    while start < end:
        if str1[start] not in vowels:
            start += 1
        elif str1[end] not in vowels:
            end -= 1
        else:
            str1[start], str1[end] = str1[end], str1[start]
            start += 1
            end -= 1
    return ''.join(str1)`,
    bug: "Only handles lowercase vowels",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Tested with uppercase letters",
    humanFound: false,
    humanTests: "Properties",
    humanFailed: "0",
    humanReason: "Properties didn't check case sensitivity",
  },
  {
    id: "138",
    name: "Sum of Powers of Two",
    category: "Logic Error",
    description: "Check if number is sum of powers of 2",
    bugCode: `def is_Sum_Of_Powers_Of_Two(n):
    if n % <span class="bug-highlight">4</span> == 0:  # Bug: should be % 2
        return False
    else:
        return True`,
    bug: "Checks divisibility by 4 instead of 2",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Examples with multiples of 2 failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Mathematical properties caught the error",
  },
  {
    id: "229",
    name: "Re-arrange Array",
    category: "Off-by-one Error",
    description: "Move all negative numbers to beginning",
    bugCode: `def re_arrange_array(arr, n):
    j = 0
    for i in range(<span class="bug-highlight">0, n-1</span>):  # Bug: should be range(0, n)
        if arr[i] < 0:
            temp = arr[i]
            arr[i] = arr[j]
            arr[j] = temp
            j += 1
    return arr`,
    bug: "Loop skips last element",
    llmFound: false,
    llmTests: "Example tests",
    llmFailed: "0",
    llmReason: "Didn't test arrays where last element is negative",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Property about negative positioning failed",
  },
  {
    id: "244",
    name: "Next Perfect Square",
    category: "Formula Error",
    description: "Find next perfect square greater than N",
    bugCode: `def next_Perfect_Square(N):
    import math
    nextN = math.floor(math.sqrt(<span class="bug-highlight">N-1</span>))  # Bug: should be sqrt(N)
    return (nextN + 1) * (nextN + 1)`,
    bug: "Uses sqrt(N-1) instead of sqrt(N)",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Perfect square inputs failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Properties caught boundary violations",
  },
  {
    id: "347",
    name: "Count Squares",
    category: "Formula Error",
    description: "Count squares in m x n grid",
    bugCode: `def count_Squares(m, n):
    if m < n:
        temp = m
        m = n
        n = temp
    return (m * (m + 1) * (<span class="bug-highlight">3 * m - n</span>) // 6)  # Bug: should be 3*m-n+1`,
    bug: "Missing +1 in formula",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Calculated examples showed mismatch",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Count validation properties failed",
  },
  {
    id: "451",
    name: "Remove Whitespaces",
    category: "Regex Pattern Error",
    description: "Remove all whitespace from text",
    bugCode: `import re
def remove_whitespaces(text):
    return re.sub(<span class="bug-highlight">' +'</span>, '', text)  # Bug: should be '\\s+'`,
    bug: "Only removes spaces, not tabs/newlines",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Tests with tabs and newlines failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Whitespace detection properties failed",
  },
  {
    id: "505",
    name: "Re-Order Array",
    category: "Off-by-one Error",
    description: "Move all zeroes to end of array",
    bugCode: `def re_order(A):
    k = 0
    for i in A:
        if i:
            A[k] = i
            k = k + 1
    for i in range(<span class="bug-highlight">k+1</span>, len(A)):  # Bug: k+1 instead of k
        A[i] = 0
    return A`,
    bug: "Loop starts from k+1 instead of k",
    llmFound: true,
    llmTests: "9 example tests",
    llmFailed: "3/9",
    llmReason: "Examples exposed missing zero at position k",
    humanFound: false,
    humanTests: "5 properties",
    humanFailed: "0/5",
    humanReason: "Properties too general, didn't check positions",
  },
  {
    id: "515",
    name: "Modular Sum",
    category: "Array Index Error",
    description: "Check if subset exists with sum divisible by m",
    bugCode: `def modular_sum(arr, n, m):
    if (n > m):
        return True
    DP = [False for i in range(m)]
    for i in range(n):
        if (<span class="bug-highlight">DP[1]</span>):  # Bug: DP[1] instead of DP[0]
            return True
        # ... rest of algorithm
    return DP[0]`,
    bug: "Checks DP[1] instead of DP[0]",
    llmFound: false,
    llmTests: "10 example tests",
    llmFailed: "0/10",
    llmReason: "Examples didn't trigger the subtle flaw",
    humanFound: true,
    humanTests: "5 properties",
    humanFailed: "2/5",
    humanReason: "Mathematical invariants exposed incorrect check",
  },
  {
    id: "531",
    name: "Min Coins",
    category: "Off-by-one Error",
    description: "Find minimum coins to make value V",
    bugCode: `def min_coins(coins, m, V):
    dp = [float('inf')] * (V + 1)
    dp[0] = 0
    for i in range(1, V + 1):
        for j in range(<span class="bug-highlight">0, m-1</span>):  # Bug: should be range(0, m)
            if coins[j] <= i:
                dp[i] = min(dp[i], dp[i - coins[j]] + 1)
    return dp[V] if dp[V] != float('inf') else -1`,
    bug: "Loop ignores last coin",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Cases where last coin matters failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Optimal solution properties failed",
  },
  {
    id: "650",
    name: "Are Equal",
    category: "Off-by-one Error",
    description: "Check if arrays contain same elements",
    bugCode: `def are_Equal(arr1, arr2, n):
    arr1.sort()
    arr2.sort()
    for i in range(<span class="bug-highlight">0, n-1</span>):  # Bug: should be range(0, n)
        if arr1[i] != arr2[i]:
            return False
    return True`,
    bug: "Loop stops one element early",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Arrays differing in last element failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Element comparison properties caught it",
  },
  {
    id: "661",
    name: "Max Sum Three Consecutive",
    category: "Array Index Error",
    description: "Max sum with no three consecutive elements",
    bugCode: `def max_sum_of_three_consecutive(arr, n):
    # ... initialization
    for i in range(3, n):
        sum[i] = max(max(sum[i-1], sum[i-2] + arr[i]), 
                     arr[i] + arr[i-1] + sum[<span class="bug-highlight">i-4</span>])  # Bug: i-4 instead of i-3
    return sum[n-1]`,
    bug: "Uses sum[i-4] instead of sum[i-3]",
    llmFound: true,
    llmTests: "10 example tests",
    llmFailed: "3/10",
    llmReason: "Longer arrays exposed incorrect indexing",
    humanFound: true,
    humanTests: "4 properties",
    humanFailed: "1/4",
    humanReason: "Property checking all possibilities detected flaw",
  },
  {
    id: "687",
    name: "Recursive GCD",
    category: "Operator Error",
    description: "Find GCD using recursion",
    bugCode: `def recur_gcd(a, b):
    low = min(a, b)
    high = max(a, b)
    if low == 0:
        return high
    elif low == 1:
        return 1
    else:
        return recur_gcd(low, high<span class="bug-highlight">/</span>low)  # Bug: / instead of %`,
    bug: "Uses division (/) instead of modulus (%)",
    llmFound: true,
    llmTests: "6 example tests",
    llmFailed: "2/6",
    llmReason: "Tests caught float values from division",
    humanFound: true,
    humanTests: "4 properties",
    humanFailed: "3/4",
    humanReason: "Comparison with built-in GCD revealed error",
  },
  {
    id: "732",
    name: "Replace Special Char",
    category: "Parameter Error",
    description: "Replace . and , with colons",
    bugCode: `import re
def replace_specialchar(text):
    return re.sub('[,.]', ':', text<span class="bug-highlight">, count=1</span>)  # Bug: count=1 limits to first`,
    bug: "count=1 replaces only first occurrence",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "3/3",
    llmReason: "Multiple special chars in input failed",
    humanFound: true,
    humanTests: "2 properties",
    humanFailed: "2/2",
    humanReason: "'All X replaced' property failed",
  },
  {
    id: "838",
    name: "Min Swaps",
    category: "Logic Error",
    description: "Min swaps to transform binary strings",
    bugCode: `def min_Swaps(str1, str2):
    # ... counting mismatches
    if c0 % 2 == 1 and c1 % 2 == 1:
        return result + <span class="bug-highlight">2</span>  # Bug: +2 instead of +1
    return result`,
    bug: "Returns result+2 instead of result+1",
    llmFound: false,
    llmTests: "Example tests",
    llmFailed: "0",
    llmReason: "Didn't test odd mismatch cases",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Optimal swap count property failed",
  },
  {
    id: "853",
    name: "Sum of Odd Factors",
    category: "Performance Bug",
    description: "Calculate sum of odd factors",
    bugCode: `def sum_of_odd_Factors(n):
    result = 0
    for i in range(<span class="bug-highlight">1, n + 1</span>):  # Bug: checks all, should be range(1, n+1, 2)
        if n % i == 0 and i % 2 != 0:
            result += i
    return result`,
    bug: "Inefficient: checks even numbers too",
    llmFound: false,
    llmTests: "Example tests",
    llmFailed: "0",
    llmReason: "Correctness tests can't detect performance bugs",
    humanFound: false,
    humanTests: "Properties",
    humanFailed: "0",
    humanReason: "Property tests validate correctness, not efficiency",
  },
  {
    id: "886",
    name: "Sum Average",
    category: "Operator Error",
    description: "Calculate average of numbers in list",
    bugCode: `def sum_num(numbers):
    total = 0
    for x in numbers:
        total += x
    return total <span class="bug-highlight">//</span> len(numbers)  # Bug: // instead of /`,
    bug: "Integer division truncates decimals",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Examples with non-integer averages failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Average calculation properties failed",
  },
  {
    id: "936",
    name: "Re-arrange Tuples",
    category: "Error Handling",
    description: "Rearrange tuples by key order",
    bugCode: `def re_arrange_tuples(test_list, ord_list):
    temp = dict(test_list)
    return [temp.<span class="bug-highlight">get(i, 0)</span> for i in ord_list]  # Bug: returns 0 instead of KeyError`,
    bug: "Silent failure with 0 for missing keys",
    llmFound: false,
    llmTests: "Example tests",
    llmFailed: "0",
    llmReason: "Didn't test missing key scenarios",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Key existence properties caught silent failure",
  },
  {
    id: "950",
    name: "Chinese Zodiac",
    category: "String Literal Error",
    description: "Display zodiac sign for year",
    bugCode: `def chinese_zodiac(year):
    animals = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 
               'Snake', 'Horse', '<span class="bug-highlight">sheep</span>', 'Monkey', 'Rooster', 
               'Dog', 'Pig']  # Bug: 'sheep' instead of 'Goat'
    return animals[(year - 4) % 12]`,
    bug: "Uses 'sheep' (lowercase) instead of 'Goat'",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Direct comparison with expected values failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Valid zodiac name property failed",
  },
  {
    id: "951",
    name: "Max Similar Indices",
    category: "Wrong Function Call",
    description: "Element-wise max of tuple pairs",
    bugCode: `def max_similar_indices(test_list1, test_list2):
    res = [(max(x[0], y[0]), <span class="bug-highlight">min(x[1], y[1])</span>) 
           for x, y in zip(test_list1, test_list2)]  # Bug: min instead of max
    return res`,
    bug: "Second element uses min instead of max",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Examples showed incorrect second values",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Max comparison properties failed",
  },
  {
    id: "952",
    name: "nCr Mod P",
    category: "Missing Modulo",
    description: "Binomial coefficient modulo prime",
    bugCode: `def nCr_mod_p(n, r, p):
    C = [0 for i in range(r+1)]
    C[0] = 1
    for i in range(1, n+1):
        for j in range(min(i, r), 0, -1):
            C[j] = (C[j] + C[j-1])  # Bug: missing % p
    return C[r]`,
    bug: "Missing % p operations throughout",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Modulo comparison tests failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Modulo arithmetic properties failed",
  },
  {
    id: "954",
    name: "Profit Amount",
    category: "Logic Reversal",
    description: "Calculate profit from sale",
    bugCode: `def profit_amount(actual_cost, sale_amount):
    if <span class="bug-highlight">actual_cost > sale_amount</span>:  # Bug: reversed logic
        return sale_amount - actual_cost
    return None`,
    bug: "Condition reversed, calculates loss",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Direct profit calculation tests failed",
    humanFound: true,
    humanTests: "Properties",
    humanFailed: "Multiple",
    humanReason: "Profit sign properties failed",
  },
  {
    id: "961",
    name: "Roman to Integer",
    category: "Boundary Condition Error",
    description: "Convert Roman numeral to integer",
    bugCode: `def roman_to_int(s):
    rom_val = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    int_val = 0
    for i in range(len(s)):
        if <span class="bug-highlight">i > 1</span> and rom_val[s[i]] > rom_val[s[i-1]]:  # Bug: i > 1 instead of i > 0
            int_val += rom_val[s[i]] - 2 * rom_val[s[i-1]]
        else:
            int_val += rom_val[s[i]]
    return int_val`,
    bug: "Uses i > 1 instead of i > 0",
    llmFound: false,
    llmTests: "5 example tests",
    llmFailed: "0/5",
    llmReason: "Didn't test 2-char subtraction cases like 'IV'",
    humanFound: true,
    humanTests: "3 properties",
    humanFailed: "1/3",
    humanReason: "Conversion comparison property caught error",
  },
  {
    id: "973",
    name: "Left Rotate",
    category: "Logic Error",
    description: "Left rotate string by d positions",
    bugCode: `def left_rotate(s, d):
    d = d % len(s)
    return s[<span class="bug-highlight">-d:</span>] + s[<span class="bug-highlight">:-d</span>]  # Bug: right rotation, should be s[d:] + s[:d]`,
    bug: "Implements right rotation instead of left",
    llmFound: true,
    llmTests: "Example tests",
    llmFailed: "Multiple",
    llmReason: "Direction verification tests failed",
    humanFound: false,
    humanTests: "Properties",
    humanFailed: "0",
    humanReason: "Properties checked rotation but not direction",
  },
];

function showBug(bugId) {
  // Hide all bug cards
  const cards = document.querySelectorAll(".bug-card");
  cards.forEach((card) => card.classList.remove("active"));

  // Remove active from all tabs
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => tab.classList.remove("active"));

  // Show selected bug card
  document.getElementById(bugId).classList.add("active");

  // Activate clicked tab
  event.target.classList.add("active");
}

// Generate tabs dynamically
function generateTabs() {
  const tabsContainer = document.querySelector(".tabs");
  tabsContainer.innerHTML = "";

  bugData.forEach((bug, index) => {
    const button = document.createElement("button");
    button.className = "tab" + (index === 0 ? " active" : "");
    button.onclick = () => showBug(bug.id);
    button.textContent = `Task ${bug.id}: ${bug.name}`;
    tabsContainer.appendChild(button);
  });
}

// Generate bug cards dynamically
function generateBugCards() {
  const section = document.querySelector(".section");
  const tabsDiv = section.querySelector(".tabs");

  // Remove existing bug cards
  const existingCards = section.querySelectorAll(".bug-card");
  existingCards.forEach((card) => card.remove());

  // Add new bug cards
  bugData.forEach((bug, index) => {
    const card = document.createElement("div");
    card.id = bug.id;
    card.className = "bug-card" + (index === 0 ? " active" : "");

    card.innerHTML = `
      <div class="bug-header">
        <div class="bug-title">${bug.name}</div>
        <div class="bug-category">${bug.category}</div>
      </div>
      <p><strong>Description:</strong> ${bug.description}</p>
      
      <div class="code-section">
        <pre>${bug.bugCode}</pre>
      </div>
      
      <div class="results-grid">
        <div class="result-box llm">
          <h3>🤖 LLM Testing</h3>
          <p><strong>Tests Generated:</strong> ${bug.llmTests}</p>
          <p><strong>Tests Failed:</strong> ${bug.llmFailed}</p>
          <div class="verdict ${bug.llmFound ? "found" : "not-found"}">
            ${bug.llmFound ? "✓" : "✗"} Bug ${
      bug.llmFound ? "Found" : "Not Found"
    }
          </div>
          <p><strong>Why:</strong> ${bug.llmReason}</p>
        </div>
        <div class="result-box human">
          <h3>👤 Human Testing</h3>
          <p><strong>Properties Written:</strong> ${bug.humanTests}</p>
          <p><strong>Properties Failed:</strong> ${bug.humanFailed}</p>
          <div class="verdict ${bug.humanFound ? "found" : "not-found"}">
            ${bug.humanFound ? "✓" : "✗"} Bug ${
      bug.humanFound ? "Found" : "Not Found"
    }
          </div>
          <p><strong>Why:</strong> ${bug.humanReason}</p>
        </div>
      </div>
    `;

    section.appendChild(card);
  });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  generateTabs();
  generateBugCards();
});

// Filter bugs by detection type
function filterBugs(type) {
  // Update active filter button
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  let filteredData = bugData;

  if (type === "both") {
    filteredData = bugData.filter((bug) => bug.llmFound && bug.humanFound);
  } else if (type === "llm") {
    filteredData = bugData.filter((bug) => bug.llmFound && !bug.humanFound);
  } else if (type === "human") {
    filteredData = bugData.filter((bug) => !bug.llmFound && bug.humanFound);
  } else if (type === "neither") {
    filteredData = bugData.filter((bug) => !bug.llmFound && !bug.humanFound);
  }

  // Regenerate tabs and cards with filtered data
  const tabsContainer = document.querySelector(".tabs");
  tabsContainer.innerHTML = "";

  const section = document.querySelector(".section");
  const existingCards = section.querySelectorAll(".bug-card");
  existingCards.forEach((card) => card.remove());

  // Generate filtered tabs
  filteredData.forEach((bug, index) => {
    const button = document.createElement("button");
    button.className = "tab" + (index === 0 ? " active" : "");
    button.onclick = () => showBug(bug.id);
    button.textContent = `Task ${bug.id}: ${bug.name}`;
    tabsContainer.appendChild(button);
  });

  // Generate filtered bug cards
  filteredData.forEach((bug, index) => {
    const card = document.createElement("div");
    card.id = bug.id;
    card.className = "bug-card" + (index === 0 ? " active" : "");

    card.innerHTML = `
      <div class="bug-header">
        <div class="bug-title">${bug.name}</div>
        <div class="bug-category">${bug.category}</div>
      </div>
      <p><strong>Description:</strong> ${bug.description}</p>
      
      <div class="code-section">
        <pre>${bug.bugCode}</pre>
      </div>
      
      <div class="results-grid">
        <div class="result-box llm">
          <h3>🤖 LLM Testing</h3>
          <p><strong>Tests Generated:</strong> ${bug.llmTests}</p>
          <p><strong>Tests Failed:</strong> ${bug.llmFailed}</p>
          <div class="verdict ${bug.llmFound ? "found" : "not-found"}">
            ${bug.llmFound ? "✓" : "✗"} Bug ${
      bug.llmFound ? "Found" : "Not Found"
    }
          </div>
          <p><strong>Why:</strong> ${bug.llmReason}</p>
        </div>
        <div class="result-box human">
          <h3>👤 Human Testing</h3>
          <p><strong>Properties Written:</strong> ${bug.humanTests}</p>
          <p><strong>Properties Failed:</strong> ${bug.humanFailed}</p>
          <div class="verdict ${bug.humanFound ? "found" : "not-found"}">
            ${bug.humanFound ? "✓" : "✗"} Bug ${
      bug.humanFound ? "Found" : "Not Found"
    }
          </div>
          <p><strong>Why:</strong> ${bug.humanReason}</p>
        </div>
      </div>
    `;

    section.appendChild(card);
  });
}
