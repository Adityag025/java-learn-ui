export interface QuizItem {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  content: string; // markdown
  code: string;
  language?: string;
  quiz: QuizItem[];
}

export interface Module {
  id: string;
  title: string;
  icon: string;
  description: string;
  lessons: Lesson[];
}

export interface Track {
  id: string;
  title: string;
  icon: string;
  color: string;
  modules: Module[];
}

export const tracks: Track[] = [
  {
    id: "java",
    title: "Java Fundamentals",
    icon: "☕",
    color: "from-orange-500 to-amber-500",
    modules: [
      {
        id: "basics",
        title: "Java Basics",
        icon: "☕",
        description: "Program structure, syntax, and your first Java program",
        lessons: [
          {
            id: "hello-world",
            title: "Hello World & Program Structure",
            content: `## Java Program Structure

Every Java program needs:
1. A **class** — the file name must match the class name exactly
2. A **main method** — the JVM's entry point into your program

**Key rules:**
- Java is **statically typed** — every variable must declare its type
- Java code is **compiled** to bytecode, then run on the JVM
- Statements end with a semicolon \`;\`
- Java is **case-sensitive** — \`Main\` ≠ \`main\`

The JVM looks for \`public static void main(String[] args)\` to start execution.`,
            code: `public class HelloWorld {
    public static void main(String[] args) {
        // Print with newline
        System.out.println("Hello, World!");

        // Print without newline
        System.out.print("No newline here  ");

        // Formatted output
        System.out.printf("Result: %d + %d = %d%n", 2, 3, 5);
    }
}`,
            quiz: [
              {
                q: "What is the entry point method signature in Java?",
                options: ["public void start()", "public static void main(String[] args)", "static void run()", "public init()"],
                answer: 1,
                explanation: "The JVM always looks for `public static void main(String[] args)` to start execution.",
              },
              {
                q: "Java source files use which extension?",
                options: [".class", ".jvm", ".java", ".jar"],
                answer: 2,
                explanation: "Source files use `.java`. After compilation, bytecode files use `.class`.",
              },
            ],
          },
          {
            id: "data-types",
            title: "Variables & Data Types",
            content: `## Primitive Data Types

| Type | Size | Example |
|------|------|---------|
| \`byte\` | 1 byte | -128 to 127 |
| \`short\` | 2 bytes | -32,768 to 32,767 |
| \`int\` | 4 bytes | -2B to 2B (default integer) |
| \`long\` | 8 bytes | very large numbers, suffix \`L\` |
| \`float\` | 4 bytes | \`3.14f\` |
| \`double\` | 8 bytes | \`3.14159\` (default decimal) |
| \`char\` | 2 bytes | \`'A'\`, \`'\\n'\` |
| \`boolean\` | — | \`true\` / \`false\` |

**Reference Types:** String, arrays, objects — stored as references to heap memory.

**Type Casting:**
- Widening (safe, automatic): \`int → long → double\`
- Narrowing (explicit, may lose data): \`(int) 9.7 → 9\``,
            code: `public class DataTypes {
    public static void main(String[] args) {
        int age = 25;
        double price = 9.99;
        char grade = 'A';
        boolean isStudent = true;
        String name = "Alice";
        long population = 8_000_000_000L;  // underscores for readability

        // Explicit narrowing cast (loses decimal)
        double d = 9.7;
        int i = (int) d;   // i = 9

        // var — type inferred (Java 10+)
        var city = "Mumbai";   // inferred as String

        System.out.println(name + " | age=" + age + " | grade=" + grade);
        System.out.println("isStudent=" + isStudent + " | cast=" + i);
        System.out.println("City: " + city);
    }
}`,
            quiz: [
              {
                q: "Which type stores decimal numbers by default?",
                options: ["float", "int", "double", "long"],
                answer: 2,
                explanation: "`double` is the default for decimal literals. `float` needs an `f` suffix.",
              },
              {
                q: "What is the default value of an uninitialized `int` field?",
                options: ["null", "undefined", "0", "-1"],
                answer: 2,
                explanation: "Java initializes numeric fields to 0, booleans to false, objects to null.",
              },
            ],
          },
          {
            id: "control-flow",
            title: "Control Flow",
            content: `## Control Flow Statements

- **if / else if / else** — conditional branching
- **switch** — multi-way branch; modern arrow syntax (Java 14+)
- **for** — counted iteration
- **while** — condition-first loop (may run 0 times)
- **do-while** — body runs at least once
- **for-each** — iterate over arrays or collections
- **break** — exit loop immediately
- **continue** — skip current iteration`,
            code: `public class ControlFlow {
    public static void main(String[] args) {
        // if-else
        int score = 75;
        if (score >= 90)       System.out.println("A");
        else if (score >= 75)  System.out.println("B");
        else                   System.out.println("C");

        // Switch expression (Java 14+)
        String day = "MON";
        String type = switch (day) {
            case "SAT", "SUN" -> "Weekend";
            default -> "Weekday";
        };
        System.out.println(day + " -> " + type);

        // Classic for loop
        for (int i = 1; i <= 5; i++) System.out.print(i + " ");
        System.out.println();

        // While loop
        int n = 1;
        while (n <= 3) System.out.print(n++ + " ");
        System.out.println();

        // Enhanced for (for-each)
        int[] nums = {10, 20, 30};
        for (int num : nums) System.out.print(num + " ");
    }
}`,
            quiz: [
              {
                q: "Which loop body is guaranteed to run at least once?",
                options: ["for", "while", "do-while", "for-each"],
                answer: 2,
                explanation: "`do-while` checks the condition AFTER the body, so it always runs at least once.",
              },
              {
                q: "What does `break` do inside a loop?",
                options: ["Skips current iteration", "Exits the loop entirely", "Throws an exception", "Restarts the loop"],
                answer: 1,
                explanation: "`break` immediately exits the enclosing loop or switch statement.",
              },
            ],
          },
          {
            id: "methods",
            title: "Methods & Recursion",
            content: `## Methods

Syntax: \`accessModifier returnType name(params) { body }\`

**Key concepts:**
- **Pass by value** — Java always passes copies (primitives copy the value; objects copy the reference)
- **Overloading** — same method name, different parameter types or count
- **Varargs** — \`int... nums\` accepts any number of ints
- **Recursion** — a method calling itself; always needs a **base case** to stop

**Recursion anatomy:**
\`\`\`
factorial(n):
  if n <= 1 → return 1   ← base case (stops recursion)
  return n * factorial(n-1)  ← recursive case
\`\`\``,
            code: `public class Methods {
    // Basic method
    static int add(int a, int b) { return a + b; }

    // Overloaded — same name, different types
    static double add(double a, double b) { return a + b; }

    // Varargs — flexible argument count
    static int sum(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }

    // Recursion: factorial
    static long factorial(int n) {
        if (n <= 1) return 1;            // base case
        return n * factorial(n - 1);    // recursive case
    }

    // Recursion: fibonacci
    static int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));       // 5
        System.out.println(add(2.5, 1.5));   // 4.0
        System.out.println(sum(1, 2, 3, 4)); // 10
        System.out.println(factorial(5));    // 120
        System.out.println(fib(8));          // 21
    }
}`,
            quiz: [
              {
                q: "What is the base case of `factorial(n)`?",
                options: ["n == 0 only", "n <= 1 returns 1", "n > 100", "n == 2"],
                answer: 1,
                explanation: "When n ≤ 1 the function returns 1 — this stops the recursion from going forever.",
              },
              {
                q: "Method overloading means:",
                options: ["Two classes with the same name", "Same name, different parameters", "A method calling itself", "Overriding a parent method"],
                answer: 1,
                explanation: "Overloading = same method name, different parameter signatures.",
              },
            ],
          },
          {
            id: "oop",
            title: "OOP: Classes & Objects",
            content: `## The Four Pillars of OOP

1. **Encapsulation** — hide internal state with \`private\`; expose via getters/setters
2. **Inheritance** — child class reuses parent with \`extends\`
3. **Polymorphism** — same method name behaves differently per class (\`@Override\`)
4. **Abstraction** — abstract classes and interfaces define contracts without implementation

**Keywords:** \`this\`, \`super\`, \`new\`, \`instanceof\`, \`static\`, \`final\`, \`abstract\`

An **interface** is a pure contract (all methods abstract by default). Use \`implements\`.
A class can implement multiple interfaces but extend only one class.`,
            code: `// Encapsulation
class BankAccount {
    private double balance;
    public BankAccount(double initial) { this.balance = initial; }
    public void deposit(double amt)    { if (amt > 0) balance += amt; }
    public double getBalance()         { return balance; }
}

// Inheritance + Polymorphism
class Animal {
    String name;
    Animal(String name) { this.name = name; }
    String sound() { return "..."; }
}

class Dog extends Animal {
    Dog(String name) { super(name); }
    @Override
    String sound() { return "Woof!"; }
}

// Interface
interface Drawable {
    void draw();
    default String color() { return "black"; }
}

class Circle implements Drawable {
    public void draw() { System.out.println("Drawing circle"); }
}

public class OOPDemo {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount(1000);
        acc.deposit(500);
        System.out.println("Balance: " + acc.getBalance());  // 1500.0

        Animal a = new Dog("Rex");           // polymorphism
        System.out.println(a.name + ": " + a.sound());  // Rex: Woof!

        Drawable d = new Circle();
        d.draw();
        System.out.println("Color: " + d.color());
    }
}`,
            quiz: [
              {
                q: "Which modifier restricts a field to within its own class?",
                options: ["public", "protected", "private", "default"],
                answer: 2,
                explanation: "`private` limits access to the declaring class only — the key to encapsulation.",
              },
              {
                q: "What keyword calls the parent class constructor?",
                options: ["this()", "parent()", "super()", "base()"],
                answer: 2,
                explanation: "`super()` calls the parent constructor and must be the first line in the child constructor.",
              },
            ],
          },
        ],
      },
      {
        id: "collections",
        title: "Java Collections",
        icon: "📦",
        description: "Arrays, ArrayList, HashMap, HashSet and the Collections API",
        lessons: [
          {
            id: "arrays-arraylist",
            title: "Arrays & ArrayList",
            content: `## Arrays vs ArrayList

| Feature | Array | ArrayList |
|---------|-------|-----------|
| Size | Fixed at creation | Dynamic |
| Types | Primitives + Objects | Objects only |
| Access | \`arr[i]\` | \`list.get(i)\` |
| Length | \`.length\` (field) | \`.size()\` (method) |

Use **arrays** when size is known. Use **ArrayList** when size changes.

**Common ArrayList methods:** \`add\`, \`remove\`, \`get\`, \`size\`, \`contains\`, \`indexOf\`, \`clear\`, \`sort\``,
            code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;

public class ArraysDemo {
    public static void main(String[] args) {
        // Array
        int[] arr = {5, 3, 1, 4, 2};
        Arrays.sort(arr);
        System.out.println(Arrays.toString(arr));   // [1, 2, 3, 4, 5]

        // 2D array
        int[][] matrix = {{1,2},{3,4},{5,6}};
        System.out.println(matrix[1][0]);           // 3

        // ArrayList
        ArrayList<String> list = new ArrayList<>();
        list.add("Apple");
        list.add("Banana");
        list.add("Cherry");
        list.remove("Banana");
        Collections.sort(list);
        System.out.println(list);           // [Apple, Cherry]
        System.out.println(list.get(0));    // Apple
        System.out.println(list.size());    // 2
        System.out.println(list.contains("Cherry"));  // true
    }
}`,
            quiz: [
              {
                q: "How do you get the number of elements in an ArrayList?",
                options: ["list.length", "list.count()", "list.size()", "list.length()"],
                answer: 2,
                explanation: "ArrayList uses `.size()`. Arrays use `.length` (a field, not a method).",
              },
              {
                q: "Can an `int[]` array grow after creation?",
                options: ["Yes, with resize()", "No, arrays are fixed-size", "Yes, automatically", "Only in Java 11+"],
                answer: 1,
                explanation: "Arrays have a fixed length set at creation. Use ArrayList for dynamic sizing.",
              },
            ],
          },
          {
            id: "hashmap-hashset",
            title: "HashMap & HashSet",
            content: `## HashMap — Key → Value

- Keys must be **unique**; values can repeat
- \`put(key, val)\` — insert or overwrite
- \`get(key)\` — retrieve; returns \`null\` if missing
- \`getOrDefault(key, fallback)\` — safe retrieval
- Average **O(1)** for get/put

## HashSet — Unique Values Only

- Backed by HashMap internally
- No duplicates, no guaranteed order
- **O(1)** average for add/contains/remove

**Tip:** Iterating a HashMap gives \`Map.Entry<K,V>\` pairs via \`entrySet()\`.`,
            code: `import java.util.*;

public class MapSetDemo {
    public static void main(String[] args) {
        // HashMap
        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob",   82);
        scores.put("Alice", 98);  // overwrites 95

        System.out.println(scores.get("Alice"));              // 98
        System.out.println(scores.getOrDefault("Eve", 0));   // 0

        for (Map.Entry<String, Integer> e : scores.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }

        // Frequency count pattern
        String s = "banana";
        HashMap<Character, Integer> freq = new HashMap<>();
        for (char c : s.toCharArray())
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        System.out.println(freq);   // {b=1, a=3, n=2}

        // HashSet
        HashSet<Integer> set = new HashSet<>(Arrays.asList(1,2,3,2,1));
        System.out.println(set);              // [1, 2, 3]
        System.out.println(set.contains(2)); // true
    }
}`,
            quiz: [
              {
                q: "What happens when you `put` an existing key into a HashMap?",
                options: ["Throws an exception", "Adds a duplicate", "Overwrites the value", "Ignores the call"],
                answer: 2,
                explanation: "HashMap overwrites the old value when the key already exists.",
              },
              {
                q: "Which collection automatically prevents duplicate values?",
                options: ["ArrayList", "LinkedList", "HashMap", "HashSet"],
                answer: 3,
                explanation: "HashSet stores only unique elements — duplicates are silently ignored.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "dsa",
    title: "DSA Concepts",
    icon: "🧠",
    color: "from-purple-500 to-indigo-500",
    modules: [
      {
        id: "arrays-strings",
        title: "Arrays & Strings",
        icon: "🔢",
        description: "Two pointers, sliding window, binary search",
        lessons: [
          {
            id: "two-pointers",
            title: "Two Pointers",
            content: `## Two Pointers Technique

Use two indices that move through the array — typically from both ends inward.

**When to use:**
- Finding a pair with a target sum in a **sorted** array
- Checking if a string is a **palindrome**
- Removing duplicates in-place from a sorted array

**Template:**
\`\`\`
left = 0, right = n-1
while left < right:
    if condition met → record result
    else if need larger sum → left++
    else → right--
\`\`\`

**Time: O(n) · Space: O(1)**`,
            code: `public class TwoPointers {

    // Check palindrome — O(n)
    static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            if (s.charAt(l) != s.charAt(r)) return false;
            l++; r--;
        }
        return true;
    }

    // Two sum in sorted array (1-indexed result)
    static int[] twoSum(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l < r) {
            int sum = nums[l] + nums[r];
            if (sum == target)     return new int[]{l+1, r+1};
            else if (sum < target) l++;
            else                   r--;
        }
        return new int[]{-1, -1};
    }

    // Remove duplicates in-place from sorted array
    static int removeDuplicates(int[] nums) {
        int k = 1;
        for (int i = 1; i < nums.length; i++)
            if (nums[i] != nums[i-1]) nums[k++] = nums[i];
        return k;   // k = count of unique elements
    }

    public static void main(String[] args) {
        System.out.println(isPalindrome("racecar"));  // true
        System.out.println(isPalindrome("hello"));    // false

        int[] sorted = {2, 7, 11, 15};
        System.out.println(java.util.Arrays.toString(twoSum(sorted, 9))); // [1, 2]

        int[] dup = {1, 1, 2, 3, 3};
        System.out.println(removeDuplicates(dup));    // 3
    }
}`,
            quiz: [
              {
                q: "Two Pointers on a sorted array runs in:",
                options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"],
                answer: 2,
                explanation: "Each pointer moves at most n steps total — O(n).",
              },
              {
                q: "For palindrome check, pointers start at:",
                options: ["Both at index 0", "Both ends, moving inward", "Both at the middle", "Random positions"],
                answer: 1,
                explanation: "Left starts at 0, right at the last index; they move toward each other.",
              },
            ],
          },
          {
            id: "sliding-window",
            title: "Sliding Window",
            content: `## Sliding Window

A window (subarray or substring) that slides rightward — expanding or shrinking based on a condition.

**Fixed window:** both ends move together (sum of k elements)

**Variable window:** right expands, left shrinks when a constraint is violated

**When to use:**
- Max/min subarray of exact size k
- Longest substring with no repeating characters
- Smallest subarray with sum ≥ target

**Time: O(n) · Space: O(1) or O(k)**`,
            code: `import java.util.HashMap;

public class SlidingWindow {

    // Max sum of subarray of size k — fixed window
    static int maxSumK(int[] nums, int k) {
        int windowSum = 0;
        for (int i = 0; i < k; i++) windowSum += nums[i];
        int maxSum = windowSum;
        for (int i = k; i < nums.length; i++) {
            windowSum += nums[i] - nums[i - k];   // slide: add right, drop left
            maxSum = Math.max(maxSum, windowSum);
        }
        return maxSum;
    }

    // Longest substring without repeating characters — variable window
    static int longestUnique(String s) {
        HashMap<Character, Integer> map = new HashMap<>();
        int maxLen = 0, left = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (map.containsKey(c) && map.get(c) >= left)
                left = map.get(c) + 1;   // shrink window
            map.put(c, right);
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }

    public static void main(String[] args) {
        int[] arr = {2, 1, 5, 1, 3, 2};
        System.out.println(maxSumK(arr, 3));          // 9  (5+1+3)

        System.out.println(longestUnique("abcabcbb")); // 3 (abc)
        System.out.println(longestUnique("pwwkew"));   // 3 (wke)
        System.out.println(longestUnique("bbbbb"));    // 1
    }
}`,
            quiz: [
              {
                q: "Sliding window is most useful for finding:",
                options: ["A single element", "Optimal contiguous subarray/substring", "Sorted order", "Graph connectivity"],
                answer: 1,
                explanation: "Sliding window efficiently solves contiguous subarray/substring problems in O(n).",
              },
              {
                q: "In a fixed window of size k, how do you slide it one step right?",
                options: ["Rebuild the window", "Add nums[i], remove nums[i-k]", "Sort the window", "Use binary search"],
                answer: 1,
                explanation: "Add the new right element and drop the leftmost element — O(1) per step.",
              },
            ],
          },
          {
            id: "binary-search",
            title: "Binary Search",
            content: `## Binary Search

Halves the search space each step on a **sorted** collection.

**Template:**
\`\`\`
left = 0, right = n - 1
while left <= right:
    mid = left + (right - left) / 2   // avoids overflow
    if arr[mid] == target → found
    if arr[mid] < target  → left = mid + 1
    else                  → right = mid - 1
\`\`\`

**Time: O(log n) · Space: O(1)**

**Variants:** first/last occurrence, search in rotated array, find minimum in rotated array, binary search on answer.`,
            code: `public class BinarySearch {

    // Classic — returns index or -1
    static int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            else if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    // First occurrence of target
    static int firstPosition(int[] nums, int target) {
        int left = 0, right = nums.length - 1, result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) { result = mid; right = mid - 1; }
            else if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return result;
    }

    // Search in rotated sorted array
    static int searchRotated(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[left] <= nums[mid]) {   // left half sorted
                if (nums[left] <= target && target < nums[mid]) right = mid - 1;
                else left = mid + 1;
            } else {                          // right half sorted
                if (nums[mid] < target && target <= nums[right]) left = mid + 1;
                else right = mid - 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] sorted = {1, 3, 5, 7, 9, 11};
        System.out.println(search(sorted, 7));           // 3
        System.out.println(search(sorted, 6));           // -1

        int[] dup = {1, 2, 2, 2, 3};
        System.out.println(firstPosition(dup, 2));       // 1

        int[] rotated = {4, 5, 6, 7, 0, 1, 2};
        System.out.println(searchRotated(rotated, 0));   // 4
    }
}`,
            quiz: [
              {
                q: "Binary search requires the input to be:",
                options: ["Unsorted", "Sorted", "Unique elements only", "Non-empty"],
                answer: 1,
                explanation: "Binary search relies on sorted order to eliminate half the search space each step.",
              },
              {
                q: "Why use `mid = left + (right - left) / 2`?",
                options: ["Faster math", "Avoids integer overflow", "Required by Java", "Gets a different mid"],
                answer: 1,
                explanation: "`left + right` can overflow int max. Subtracting first keeps values safe.",
              },
            ],
          },
        ],
      },
      {
        id: "linked-lists",
        title: "Linked Lists",
        icon: "🔗",
        description: "Node pointers, reversal, cycle detection, fast/slow",
        lessons: [
          {
            id: "linkedlist-basics",
            title: "LinkedList Basics & Reversal",
            content: `## Linked List

A chain of nodes where each node holds **data** and a **next pointer**.

**vs Array:**
| | Array | LinkedList |
|---|---|---|
| Access by index | O(1) | O(n) |
| Insert/delete at head | O(n) | O(1) |
| Memory | Contiguous | Scattered |

**Classic patterns:**
- **Reverse** — track prev/cur/next
- **Find middle** — slow + fast pointers (fast moves 2x)
- **Detect cycle** — Floyd's algorithm (slow/fast meet if cycle exists)
- **Merge sorted lists** — compare heads, link smaller`,
            code: `public class LinkedListDemo {
    static class Node {
        int val; Node next;
        Node(int val) { this.val = val; }
    }

    static Node build(int[] vals) {
        Node dummy = new Node(0), cur = dummy;
        for (int v : vals) { cur.next = new Node(v); cur = cur.next; }
        return dummy.next;
    }

    static void print(Node head) {
        StringBuilder sb = new StringBuilder();
        while (head != null) {
            sb.append(head.val);
            if (head.next != null) sb.append(" -> ");
            head = head.next;
        }
        System.out.println(sb);
    }

    // Reverse in-place — iterative O(n)
    static Node reverse(Node head) {
        Node prev = null, cur = head;
        while (cur != null) {
            Node next = cur.next;
            cur.next = prev;
            prev = cur;
            cur = next;
        }
        return prev;
    }

    // Find middle with slow/fast pointers
    static Node middle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    // Floyd's cycle detection
    static boolean hasCycle(Node head) {
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        Node list = build(new int[]{1, 2, 3, 4, 5});
        print(list);               // 1 -> 2 -> 3 -> 4 -> 5
        print(reverse(list));      // 5 -> 4 -> 3 -> 2 -> 1

        Node list2 = build(new int[]{1, 2, 3, 4, 5});
        System.out.println("Middle: " + middle(list2).val);  // 3
        System.out.println("Cycle: " + hasCycle(list2));     // false
    }
}`,
            quiz: [
              {
                q: "Floyd's cycle detection uses:",
                options: ["Two stacks", "A hash set", "Slow and fast pointers", "Recursion"],
                answer: 2,
                explanation: "Slow moves 1 step, fast moves 2 steps — they meet inside the cycle if one exists.",
              },
              {
                q: "Inserting at the head of a LinkedList is:",
                options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
                answer: 2,
                explanation: "Just update one pointer — no shifting needed, unlike arrays.",
              },
            ],
          },
        ],
      },
      {
        id: "stacks-queues",
        title: "Stacks & Queues",
        icon: "📚",
        description: "LIFO, FIFO, monotonic stacks, BFS patterns",
        lessons: [
          {
            id: "stack-queue-basics",
            title: "Stack (LIFO) & Queue (FIFO)",
            content: `## Stack — Last In, First Out

**push** → add to top · **pop** → remove from top · **peek** → view top — all **O(1)**

Use cases: balanced brackets, undo/redo, DFS, expression evaluation

> In Java use \`Deque<T> stack = new ArrayDeque<>()\` — the legacy \`Stack\` class is synchronized and slow.

## Queue — First In, First Out

**offer/add** → enqueue · **poll/remove** → dequeue · **peek** → view front — all **O(1)**

Use cases: BFS, task scheduling, sliding window max`,
            code: `import java.util.*;

public class StackQueueDemo {

    // Valid parentheses — classic stack problem
    static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == ']' && top != '[') return false;
                if (c == '}' && top != '{') return false;
            }
        }
        return stack.isEmpty();
    }

    // Min Stack — O(1) getMin()
    static class MinStack {
        Deque<int[]> stack = new ArrayDeque<>();  // [val, currentMin]
        void push(int val) {
            int min = stack.isEmpty() ? val : Math.min(val, stack.peek()[1]);
            stack.push(new int[]{val, min});
        }
        void pop()   { stack.pop(); }
        int top()    { return stack.peek()[0]; }
        int getMin() { return stack.peek()[1]; }
    }

    public static void main(String[] args) {
        System.out.println(isValid("()[]{}"));  // true
        System.out.println(isValid("(]"));      // false
        System.out.println(isValid("{[()]}"));  // true

        // Queue (BFS-style processing)
        Queue<Integer> queue = new LinkedList<>();
        queue.offer(1); queue.offer(2); queue.offer(3);
        while (!queue.isEmpty()) System.out.print(queue.poll() + " ");
        System.out.println();  // 1 2 3

        MinStack ms = new MinStack();
        ms.push(5); ms.push(3); ms.push(7);
        System.out.println(ms.getMin());  // 3
    }
}`,
            quiz: [
              {
                q: "Which data structure is used for Breadth-First Search (BFS)?",
                options: ["Stack", "Queue", "Heap", "Set"],
                answer: 1,
                explanation: "BFS processes nodes level by level — FIFO order, which is exactly what a Queue provides.",
              },
              {
                q: "Why prefer `ArrayDeque` over `Stack` in Java?",
                options: ["ArrayDeque is older", "Stack has more methods", "ArrayDeque is faster (no synchronization)", "They are identical"],
                answer: 2,
                explanation: "`Stack` is synchronized (thread-safe overhead). `ArrayDeque` is faster for single-threaded use.",
              },
            ],
          },
        ],
      },
      {
        id: "trees",
        title: "Trees & Graphs",
        icon: "🌲",
        description: "Binary trees, BST, traversals, BFS/DFS",
        lessons: [
          {
            id: "tree-traversals",
            title: "Binary Tree Traversals",
            content: `## Binary Tree Traversals

| Order | Sequence | Use case |
|-------|----------|----------|
| **Inorder** | Left → Root → Right | BST gives sorted output |
| **Preorder** | Root → Left → Right | Copy/serialize a tree |
| **Postorder** | Left → Right → Root | Delete tree, evaluate expression |
| **Level-order** | Row by row (BFS) | Shortest path, find depth |

**BST property:** left subtree values < root < right subtree values

**Key algorithms:** max depth, lowest common ancestor (LCA), check balanced, path sum`,
            code: `import java.util.*;

public class BinaryTree {
    static class Node {
        int val; Node left, right;
        Node(int val) { this.val = val; }
    }

    // Inorder: Left → Root → Right
    static void inorder(Node root) {
        if (root == null) return;
        inorder(root.left);
        System.out.print(root.val + " ");
        inorder(root.right);
    }

    // Level-order (BFS) — returns list of levels
    static List<List<Integer>> levelOrder(Node root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<Node> q = new LinkedList<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>();
            for (int i = 0; i < size; i++) {
                Node cur = q.poll();
                level.add(cur.val);
                if (cur.left  != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
        }
        return res;
    }

    static int maxDepth(Node root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    // LCA in BST
    static Node lca(Node root, int p, int q) {
        if (root.val > p && root.val > q) return lca(root.left, p, q);
        if (root.val < p && root.val < q) return lca(root.right, p, q);
        return root;
    }

    public static void main(String[] args) {
        //      4
        //     / \\
        //    2   6
        //   / \\ / \\
        //  1  3 5  7
        Node root = new Node(4);
        root.left = new Node(2); root.right = new Node(6);
        root.left.left = new Node(1); root.left.right = new Node(3);
        root.right.left = new Node(5); root.right.right = new Node(7);

        System.out.print("Inorder: "); inorder(root); System.out.println();
        System.out.println("Levels: " + levelOrder(root));
        System.out.println("MaxDepth: " + maxDepth(root));
        System.out.println("LCA(1,3): " + lca(root, 1, 3).val);   // 2
    }
}`,
            quiz: [
              {
                q: "Inorder traversal of a BST gives nodes in:",
                options: ["Random order", "Descending order", "Ascending order", "Level order"],
                answer: 2,
                explanation: "BST inorder (Left→Root→Right) visits nodes in ascending sorted order.",
              },
              {
                q: "Level-order traversal uses which data structure internally?",
                options: ["Stack", "Heap", "Queue", "Set"],
                answer: 2,
                explanation: "Level-order is BFS — a Queue (FIFO) processes each level left to right.",
              },
            ],
          },
        ],
      },
      {
        id: "sorting",
        title: "Sorting Algorithms",
        icon: "🔀",
        description: "Merge sort, quick sort, heap sort — with complexity analysis",
        lessons: [
          {
            id: "sorting-algorithms",
            title: "Sorting Algorithms Compared",
            content: `## Algorithm Complexity

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | ✅ |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | ✅ |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | ❌ |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | ❌ |

**Stable:** equal elements keep their original relative order.

**In practice:** Java's \`Arrays.sort()\` uses **Dual-Pivot Quicksort** for primitives and **TimSort** (merge+insertion) for objects.`,
            code: `import java.util.Arrays;

public class Sorting {

    // Merge Sort — O(n log n), stable, O(n) space
    static void mergeSort(int[] arr, int l, int r) {
        if (l >= r) return;
        int mid = l + (r - l) / 2;
        mergeSort(arr, l, mid);
        mergeSort(arr, mid + 1, r);
        merge(arr, l, mid, r);
    }

    static void merge(int[] arr, int l, int mid, int r) {
        int[] left  = Arrays.copyOfRange(arr, l, mid + 1);
        int[] right = Arrays.copyOfRange(arr, mid + 1, r + 1);
        int i = 0, j = 0, k = l;
        while (i < left.length && j < right.length)
            arr[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];
        while (i < left.length)  arr[k++] = left[i++];
        while (j < right.length) arr[k++] = right[j++];
    }

    // Quick Sort — O(n log n) avg, O(n²) worst
    static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int p = partition(arr, low, high);
            quickSort(arr, low, p - 1);
            quickSort(arr, p + 1, high);
        }
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high], i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                int tmp = arr[++i]; arr[i] = arr[j]; arr[j] = tmp;
            }
        }
        int tmp = arr[i+1]; arr[i+1] = arr[high]; arr[high] = tmp;
        return i + 1;
    }

    public static void main(String[] args) {
        int[] a = {5, 2, 8, 1, 9, 3};
        mergeSort(a, 0, a.length - 1);
        System.out.println("Merge: " + Arrays.toString(a));  // [1,2,3,5,8,9]

        int[] b = {5, 2, 8, 1, 9, 3};
        quickSort(b, 0, b.length - 1);
        System.out.println("Quick: " + Arrays.toString(b));  // [1,2,3,5,8,9]
    }
}`,
            quiz: [
              {
                q: "Which algorithm has O(n log n) worst case AND is stable?",
                options: ["Quick Sort", "Heap Sort", "Merge Sort", "Insertion Sort"],
                answer: 2,
                explanation: "Merge Sort is always O(n log n) and stable. Quick Sort can degrade to O(n²).",
              },
              {
                q: "What is the space complexity of Merge Sort?",
                options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                answer: 2,
                explanation: "Merge Sort needs O(n) extra space for the temporary arrays during merging.",
              },
            ],
          },
        ],
      },
      {
        id: "dynamic-programming",
        title: "Dynamic Programming",
        icon: "🧩",
        description: "Memoization, tabulation, classic DP problems",
        lessons: [
          {
            id: "dp-fundamentals",
            title: "DP Fundamentals",
            content: `## Dynamic Programming

Break a problem into **overlapping subproblems**, solve each once, store results.

**Two approaches:**

**1. Top-down (Memoization):** Recursion + cache
\`\`\`
memo = {}
fib(n):
  if n in memo → return memo[n]
  memo[n] = fib(n-1) + fib(n-2)
  return memo[n]
\`\`\`

**2. Bottom-up (Tabulation):** Fill a DP table iteratively — no recursion overhead

**Identify DP by:** "count ways", "max/min value", "is it possible", "how many paths"

**Classic problems:** Fibonacci, Coin Change, Knapsack, LCS, LIS, Edit Distance`,
            code: `import java.util.Arrays;

public class DynamicProgramming {

    // Fibonacci — top-down memoization
    static long[] memo = new long[100];
    static long fib(int n) {
        if (n <= 1) return n;
        if (memo[n] != 0) return memo[n];
        return memo[n] = fib(n-1) + fib(n-2);
    }

    // Coin Change — min coins to reach amount
    static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);   // "infinity"
        dp[0] = 0;
        for (int i = 1; i <= amount; i++)
            for (int coin : coins)
                if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }

    // Longest Increasing Subsequence — O(n²)
    static int lis(int[] nums) {
        int n = nums.length;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        int max = 1;
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++)
                if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            max = Math.max(max, dp[i]);
        }
        return max;
    }

    // 0/1 Knapsack
    static int knapsack(int[] weights, int[] values, int cap) {
        int n = weights.length;
        int[][] dp = new int[n+1][cap+1];
        for (int i = 1; i <= n; i++)
            for (int w = 0; w <= cap; w++) {
                dp[i][w] = dp[i-1][w];
                if (weights[i-1] <= w)
                    dp[i][w] = Math.max(dp[i][w], dp[i-1][w-weights[i-1]] + values[i-1]);
            }
        return dp[n][cap];
    }

    public static void main(String[] args) {
        System.out.println("Fib(40)  = " + fib(40));                      // 102334155
        System.out.println("Coins(36)= " + coinChange(new int[]{1,5,10,25}, 36)); // 3
        System.out.println("LIS      = " + lis(new int[]{10,9,2,5,3,7,101,18})); // 4
        System.out.println("Knapsack = " + knapsack(new int[]{2,3,4,5}, new int[]{3,4,5,6}, 5)); // 7
    }
}`,
            quiz: [
              {
                q: "Memoization avoids:",
                options: ["Stack overflow", "Recomputing the same subproblems", "Memory leaks", "Infinite loops"],
                answer: 1,
                explanation: "Memoization caches results, turning exponential recursion into polynomial time.",
              },
              {
                q: "In Coin Change DP, `dp[i]` represents:",
                options: ["Coins used so far", "Min coins to make amount i", "Max value at capacity i", "Number of ways to make i"],
                answer: 1,
                explanation: "`dp[i]` = minimum number of coins needed to sum to exactly i.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export const complexityData = {
  dataStructures: [
    { name: "Array access", avg: "O(1)", worst: "O(1)" },
    { name: "Array search", avg: "O(n)", worst: "O(n)" },
    { name: "Array insert/delete", avg: "O(n)", worst: "O(n)" },
    { name: "LinkedList insert head", avg: "O(1)", worst: "O(1)" },
    { name: "LinkedList access", avg: "O(n)", worst: "O(n)" },
    { name: "HashMap get/put", avg: "O(1)", worst: "O(n)" },
    { name: "HashSet add/contains", avg: "O(1)", worst: "O(n)" },
    { name: "Stack push/pop", avg: "O(1)", worst: "O(1)" },
    { name: "Queue enqueue/dequeue", avg: "O(1)", worst: "O(1)" },
    { name: "BST search/insert", avg: "O(log n)", worst: "O(n)" },
    { name: "Heap insert", avg: "O(log n)", worst: "O(log n)" },
    { name: "Heap get-min/max", avg: "O(1)", worst: "O(1)" },
  ],
  sorting: [
    { name: "Bubble Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true },
    { name: "Insertion Sort", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true },
    { name: "Merge Sort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: true },
    { name: "Quick Sort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)", stable: false },
    { name: "Heap Sort", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(1)", stable: false },
    { name: "Counting Sort", best: "O(n+k)", avg: "O(n+k)", worst: "O(n+k)", space: "O(k)", stable: true },
  ],
};
