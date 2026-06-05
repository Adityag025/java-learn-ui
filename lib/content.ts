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
      {
        id: "heaps",
        title: "Heaps & Priority Queues",
        icon: "⛰️",
        description: "Min/max heaps, PriorityQueue API, Top-K and median problems",
        lessons: [
          {
            id: "heap-basics",
            title: "Heap Basics & PriorityQueue",
            content: `## Heap

A **heap** is a complete binary tree satisfying the heap property:
- **Min-heap:** parent ≤ children (root = smallest element)
- **Max-heap:** parent ≥ children (root = largest element)

**Operations:**
| Op | Time |
|----|------|
| Insert (offer) | O(log n) |
| Remove min/max (poll) | O(log n) |
| Peek min/max | O(1) |
| Build heap from array | O(n) |

In Java, \`PriorityQueue<T>\` is a **min-heap** by default.
Use \`Collections.reverseOrder()\` or a custom comparator for max-heap.

**Use cases:** Top-K elements, median of stream, Dijkstra's algorithm, task scheduling.`,
            code: `import java.util.*;

public class HeapDemo {

    // Top-K largest elements using min-heap — O(n log k)
    static int[] topKLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int n : nums) {
            minHeap.offer(n);
            if (minHeap.size() > k) minHeap.poll();  // evict smallest
        }
        int[] result = new int[k];
        for (int i = k - 1; i >= 0; i--) result[i] = minHeap.poll();
        return result;
    }

    // Kth largest element
    static int kthLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int n : nums) {
            minHeap.offer(n);
            if (minHeap.size() > k) minHeap.poll();
        }
        return minHeap.peek();
    }

    // Merge K sorted arrays using min-heap — O(n log k)
    static int[] mergeKSorted(int[][] arrays) {
        // [value, arrayIdx, elementIdx]
        PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        int total = 0;
        for (int i = 0; i < arrays.length; i++) {
            if (arrays[i].length > 0) heap.offer(new int[]{arrays[i][0], i, 0});
            total += arrays[i].length;
        }
        int[] result = new int[total];
        int idx = 0;
        while (!heap.isEmpty()) {
            int[] cur = heap.poll();
            result[idx++] = cur[0];
            int ai = cur[1], ei = cur[2];
            if (ei + 1 < arrays[ai].length)
                heap.offer(new int[]{arrays[ai][ei + 1], ai, ei + 1});
        }
        return result;
    }

    public static void main(String[] args) {
        int[] nums = {3, 2, 1, 5, 6, 4};
        System.out.println("Top-3: " + Arrays.toString(topKLargest(nums, 3)));  // [4,5,6]
        System.out.println("2nd largest: " + kthLargest(nums, 2));              // 5

        int[][] arrays = {{1, 4, 7}, {2, 5, 8}, {3, 6, 9}};
        System.out.println("Merged: " + Arrays.toString(mergeKSorted(arrays)));
        // [1, 2, 3, 4, 5, 6, 7, 8, 9]

        // Max-heap example
        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.offer(5); maxHeap.offer(1); maxHeap.offer(3);
        System.out.println("Max-heap peek: " + maxHeap.peek());  // 5
    }
}`,
            quiz: [
              {
                q: "Java's `PriorityQueue` is by default a:",
                options: ["Max-heap", "Min-heap", "Sorted list", "FIFO queue"],
                answer: 1,
                explanation: "`PriorityQueue` is a min-heap — `poll()` always removes the smallest element.",
              },
              {
                q: "To find the Kth largest element efficiently, you use a min-heap of size:",
                options: ["n", "n/2", "k", "log n"],
                answer: 2,
                explanation: "Keep only k elements in the min-heap. The root (smallest of the k largest) is the Kth largest.",
              },
            ],
          },
          {
            id: "median-stream",
            title: "Median of a Data Stream",
            content: `## Median of Data Stream

**Problem:** Find the median after each number is inserted into a stream.

**Trick — two heaps:**
- **Max-heap** (left half): stores the smaller half of numbers
- **Min-heap** (right half): stores the larger half of numbers

**Invariant:**
- Both heaps balanced (size differs by at most 1)
- max-heap.peek() ≤ min-heap.peek()
- Median = top of larger heap, or average of both tops

**Time: O(log n) per insert · O(1) for median**`,
            code: `import java.util.*;

public class MedianFinder {
    // Max-heap: left (smaller) half
    private PriorityQueue<Integer> left  = new PriorityQueue<>(Collections.reverseOrder());
    // Min-heap: right (larger) half
    private PriorityQueue<Integer> right = new PriorityQueue<>();

    public void addNum(int num) {
        left.offer(num);
        right.offer(left.poll());       // balance: push largest of left to right
        if (left.size() < right.size())
            left.offer(right.poll());   // keep left >= right in size
    }

    public double findMedian() {
        if (left.size() > right.size()) return left.peek();
        return (left.peek() + right.peek()) / 2.0;
    }

    public static void main(String[] args) {
        MedianFinder mf = new MedianFinder();
        int[] stream = {5, 2, 8, 3, 9, 1};
        for (int n : stream) {
            mf.addNum(n);
            System.out.printf("Added %d  → median = %.1f%n", n, mf.findMedian());
        }
        // Added 5 → median = 5.0
        // Added 2 → median = 3.5
        // Added 8 → median = 5.0
        // Added 3 → median = 4.0
        // Added 9 → median = 5.0
        // Added 1 → median = 4.0
    }
}`,
            quiz: [
              {
                q: "In the two-heap approach for median, the left heap is a:",
                options: ["Min-heap of smaller half", "Max-heap of larger half", "Max-heap of smaller half", "Min-heap of all numbers"],
                answer: 2,
                explanation: "Left = max-heap of smaller half so its top is the largest of the smaller numbers.",
              },
              {
                q: "Time complexity for each `addNum` with the two-heap approach:",
                options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
                answer: 1,
                explanation: "Each insert does at most 2 heap pushes/pops — O(log n).",
              },
            ],
          },
        ],
      },
      {
        id: "graphs",
        title: "Graphs",
        icon: "🕸️",
        description: "BFS, DFS, topological sort, cycle detection, shortest paths",
        lessons: [
          {
            id: "bfs-dfs",
            title: "Graph BFS & DFS",
            content: `## Graph Representation

**Adjacency List** (most common): \`Map<Integer, List<Integer>>\` or \`List<List<Integer>>\`
**Adjacency Matrix**: \`int[n][n]\` — good for dense graphs

## BFS vs DFS

| | BFS | DFS |
|---|---|---|
| Structure | Queue | Stack / Recursion |
| Finds | Shortest path (unweighted) | Any path, cycles |
| Space | O(w) width | O(h) height |
| Use cases | Level order, shortest path | Topological sort, connected components |

**Visited set is critical** — prevents infinite loops in cyclic graphs.`,
            code: `import java.util.*;

public class GraphTraversal {

    // BFS — shortest path in unweighted graph
    static int bfsShortestPath(Map<Integer,List<Integer>> graph, int src, int dst) {
        Queue<Integer> queue = new LinkedList<>();
        Set<Integer> visited = new HashSet<>();
        queue.offer(src); visited.add(src);
        int steps = 0;
        while (!queue.isEmpty()) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                int node = queue.poll();
                if (node == dst) return steps;
                for (int neighbor : graph.getOrDefault(node, List.of())) {
                    if (!visited.contains(neighbor)) {
                        visited.add(neighbor);
                        queue.offer(neighbor);
                    }
                }
            }
            steps++;
        }
        return -1;
    }

    // DFS — count connected components
    static int countComponents(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        boolean[] visited = new boolean[n];
        int components = 0;
        for (int i = 0; i < n; i++) {
            if (!visited[i]) { dfs(adj, visited, i); components++; }
        }
        return components;
    }

    static void dfs(List<List<Integer>> adj, boolean[] visited, int node) {
        visited[node] = true;
        for (int neighbor : adj.get(node))
            if (!visited[neighbor]) dfs(adj, visited, neighbor);
    }

    // Number of islands (2D grid DFS)
    static int numIslands(char[][] grid) {
        int count = 0;
        for (int r = 0; r < grid.length; r++)
            for (int c = 0; c < grid[0].length; c++)
                if (grid[r][c] == '1') { sink(grid, r, c); count++; }
        return count;
    }

    static void sink(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') return;
        grid[r][c] = '0';
        sink(grid, r+1, c); sink(grid, r-1, c);
        sink(grid, r, c+1); sink(grid, r, c-1);
    }

    public static void main(String[] args) {
        // Graph: 0-1-2, 0-3
        Map<Integer,List<Integer>> g = new HashMap<>();
        g.put(0, List.of(1, 3)); g.put(1, List.of(0, 2));
        g.put(2, List.of(1));    g.put(3, List.of(0));
        System.out.println("BFS 0→2: " + bfsShortestPath(g, 0, 2));  // 2

        System.out.println("Components: " + countComponents(5,
            new int[][]{{0,1},{1,2},{3,4}}));  // 2

        char[][] grid = {{'1','1','0'},{'0','1','0'},{'0','0','1'}};
        System.out.println("Islands: " + numIslands(grid));  // 2
    }
}`,
            quiz: [
              {
                q: "BFS finds the shortest path in graphs that are:",
                options: ["Weighted", "Unweighted", "Directed only", "Trees only"],
                answer: 1,
                explanation: "BFS explores level by level, so the first time it reaches a node is via the shortest path — but only in unweighted graphs.",
              },
              {
                q: "Why do we need a `visited` set in graph traversal?",
                options: ["To count nodes", "To prevent infinite loops in cyclic graphs", "To sort nodes", "To find weights"],
                answer: 1,
                explanation: "Without visited tracking, BFS/DFS loops forever in graphs with cycles.",
              },
            ],
          },
          {
            id: "topological-sort",
            title: "Topological Sort & Cycle Detection",
            content: `## Topological Sort

Orders nodes of a **Directed Acyclic Graph (DAG)** so every edge goes from earlier to later.

**Use cases:** course prerequisites, build order, dependency resolution

**Two algorithms:**

**1. Kahn's Algorithm (BFS):**
- Compute in-degrees; start with in-degree = 0 nodes
- Remove a node → decrement neighbors' in-degrees → add new 0-in-degree nodes
- If result length < n → cycle detected

**2. DFS-based:**
- Post-order DFS, push to stack when done
- Reverse stack = topological order`,
            code: `import java.util.*;

public class TopologicalSort {

    // Kahn's Algorithm — BFS approach
    static int[] topoSort(int n, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        int[] inDegree = new int[n];
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] pre : prerequisites) {
            adj.get(pre[1]).add(pre[0]);
            inDegree[pre[0]]++;
        }
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < n; i++) if (inDegree[i] == 0) queue.offer(i);
        int[] order = new int[n];
        int idx = 0;
        while (!queue.isEmpty()) {
            int node = queue.poll();
            order[idx++] = node;
            for (int next : adj.get(node))
                if (--inDegree[next] == 0) queue.offer(next);
        }
        return idx == n ? order : new int[]{};  // empty = cycle
    }

    // Detect cycle in directed graph (DFS with 3-color marking)
    // 0=unvisited, 1=in-stack, 2=done
    static boolean hasCycle(int n, List<List<Integer>> adj) {
        int[] color = new int[n];
        for (int i = 0; i < n; i++)
            if (color[i] == 0 && dfsCycle(adj, color, i)) return true;
        return false;
    }

    static boolean dfsCycle(List<List<Integer>> adj, int[] color, int node) {
        color[node] = 1;  // in current DFS path
        for (int next : adj.get(node)) {
            if (color[next] == 1) return true;   // back edge = cycle
            if (color[next] == 0 && dfsCycle(adj, color, next)) return true;
        }
        color[node] = 2;  // fully processed
        return false;
    }

    public static void main(String[] args) {
        // Courses: 0←1, 1←2, 0←3  (finish 1 before 0, etc.)
        int[][] prereqs = {{1,0},{2,1},{3,0}};
        System.out.println("Topo order: " + Arrays.toString(topoSort(4, prereqs)));
        // [0, 3, 1, 2]  (one valid order)

        // Cycle check: 0→1→2→0
        List<List<Integer>> cyclic = new ArrayList<>();
        for (int i = 0; i < 3; i++) cyclic.add(new ArrayList<>());
        cyclic.get(0).add(1); cyclic.get(1).add(2); cyclic.get(2).add(0);
        System.out.println("Has cycle: " + hasCycle(3, cyclic));  // true
    }
}`,
            quiz: [
              {
                q: "Topological sort only works on:",
                options: ["Undirected graphs", "Directed Acyclic Graphs (DAGs)", "Weighted graphs", "Complete graphs"],
                answer: 1,
                explanation: "Topological sort requires a DAG — a cycle means there's no valid ordering.",
              },
              {
                q: "In Kahn's algorithm, what signals a cycle exists?",
                options: [
                  "Queue becomes empty immediately",
                  "Result array length < n",
                  "In-degree never reaches 0",
                  "A node is visited twice",
                ],
                answer: 1,
                explanation: "If result has fewer than n nodes, some nodes were never reachable (stuck in a cycle).",
              },
            ],
          },
        ],
      },
      {
        id: "backtracking",
        title: "Backtracking",
        icon: "🔙",
        description: "Subsets, permutations, combination sum, N-Queens",
        lessons: [
          {
            id: "subsets-permutations",
            title: "Subsets & Permutations",
            content: `## Backtracking Template

\`\`\`
backtrack(start, current):
    record(current)              // add to result (or check condition)
    for choice in choices:
        make choice              // add to current
        backtrack(next, current) // recurse
        undo choice              // remove from current (backtrack)
\`\`\`

**Subsets:** choose to include/exclude each element — 2ⁿ subsets
**Permutations:** arrange n elements — n! permutations

**Key insight:** Backtracking = DFS on a decision tree, pruning invalid branches early.`,
            code: `import java.util.*;

public class Backtracking {

    // All subsets — O(2^n)
    static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrackSubsets(nums, 0, new ArrayList<>(), result);
        return result;
    }

    static void backtrackSubsets(int[] nums, int start, List<Integer> cur, List<List<Integer>> res) {
        res.add(new ArrayList<>(cur));  // every state is a valid subset
        for (int i = start; i < nums.length; i++) {
            cur.add(nums[i]);
            backtrackSubsets(nums, i + 1, cur, res);
            cur.remove(cur.size() - 1);  // undo
        }
    }

    // All permutations — O(n!)
    static List<List<Integer>> permutations(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrackPerms(nums, used, new ArrayList<>(), result);
        return result;
    }

    static void backtrackPerms(int[] nums, boolean[] used, List<Integer> cur, List<List<Integer>> res) {
        if (cur.size() == nums.length) { res.add(new ArrayList<>(cur)); return; }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            cur.add(nums[i]);
            backtrackPerms(nums, used, cur, res);
            cur.remove(cur.size() - 1);
            used[i] = false;
        }
    }

    // Combination Sum — choose numbers (with reuse) that sum to target
    static List<List<Integer>> combinationSum(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> result = new ArrayList<>();
        backtrackCombo(candidates, 0, target, new ArrayList<>(), result);
        return result;
    }

    static void backtrackCombo(int[] cands, int start, int remain, List<Integer> cur, List<List<Integer>> res) {
        if (remain == 0) { res.add(new ArrayList<>(cur)); return; }
        for (int i = start; i < cands.length; i++) {
            if (cands[i] > remain) break;  // pruning — sorted array
            cur.add(cands[i]);
            backtrackCombo(cands, i, remain - cands[i], cur, res);
            cur.remove(cur.size() - 1);
        }
    }

    public static void main(String[] args) {
        System.out.println("Subsets of [1,2,3]: " + subsets(new int[]{1,2,3}));
        System.out.println("Permutations of [1,2,3]: " + permutations(new int[]{1,2,3}).size() + " permutations");
        System.out.println("Combo sum target=7: " + combinationSum(new int[]{2,3,6,7}, 7));
        // [[2,2,3],[7]]
    }
}`,
            quiz: [
              {
                q: "What is 'backtracking' in the context of DFS?",
                options: [
                  "Restarting from the root",
                  "Undoing the last choice and trying the next option",
                  "Skipping already-visited nodes",
                  "Running BFS in reverse",
                ],
                answer: 1,
                explanation: "Backtracking undoes the last choice (removes it from current state) and explores the next option.",
              },
              {
                q: "How many subsets does a set of n elements have?",
                options: ["n!", "n²", "2ⁿ", "n log n"],
                answer: 2,
                explanation: "Each element is either included or excluded — 2 choices × n elements = 2ⁿ subsets.",
              },
            ],
          },
          {
            id: "n-queens",
            title: "N-Queens & Word Search",
            content: `## N-Queens

Place N queens on an N×N chessboard so no two queens attack each other.

**Attack conditions:** same row, same column, same diagonal

**Pruning:** before placing at (row, col), check:
- No queen in same column
- No queen in same diagonal (row - col)
- No queen in same anti-diagonal (row + col)

## Word Search

Find a word in a 2D grid by moving horizontally/vertically (no cell reuse).
Classic backtracking: mark visited, try all 4 directions, unmark on backtrack.`,
            code: `import java.util.*;

public class NQueensWordSearch {

    // N-Queens — count solutions
    static int totalNQueens(int n) {
        return solve(n, 0, new HashSet<>(), new HashSet<>(), new HashSet<>());
    }

    static int solve(int n, int row, Set<Integer> cols, Set<Integer> diag, Set<Integer> antiDiag) {
        if (row == n) return 1;
        int count = 0;
        for (int col = 0; col < n; col++) {
            if (cols.contains(col) || diag.contains(row-col) || antiDiag.contains(row+col)) continue;
            cols.add(col); diag.add(row-col); antiDiag.add(row+col);
            count += solve(n, row+1, cols, diag, antiDiag);
            cols.remove(col); diag.remove(row-col); antiDiag.remove(row+col);
        }
        return count;
    }

    // Word Search in 2D grid
    static boolean wordSearch(char[][] board, String word) {
        for (int r = 0; r < board.length; r++)
            for (int c = 0; c < board[0].length; c++)
                if (dfs(board, word, r, c, 0)) return true;
        return false;
    }

    static boolean dfs(char[][] board, String word, int r, int c, int idx) {
        if (idx == word.length()) return true;
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return false;
        if (board[r][c] != word.charAt(idx)) return false;

        char tmp = board[r][c];
        board[r][c] = '#';  // mark visited
        boolean found = dfs(board, word, r+1, c, idx+1) ||
                        dfs(board, word, r-1, c, idx+1) ||
                        dfs(board, word, r, c+1, idx+1) ||
                        dfs(board, word, r, c-1, idx+1);
        board[r][c] = tmp;  // restore (backtrack)
        return found;
    }

    public static void main(String[] args) {
        System.out.println("4-Queens solutions: " + totalNQueens(4));  // 2
        System.out.println("8-Queens solutions: " + totalNQueens(8));  // 92

        char[][] board = {{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};
        System.out.println("ABCCED found: " + wordSearch(board, "ABCCED"));  // true
        System.out.println("ABCB found: "   + wordSearch(board, "ABCB"));    // false
    }
}`,
            quiz: [
              {
                q: "In N-Queens, to detect diagonal attacks we track (row - col) because:",
                options: [
                  "Rows increase faster",
                  "All cells on the same diagonal share the same (row - col) value",
                  "Columns are numbered differently",
                  "It avoids integer overflow",
                ],
                answer: 1,
                explanation: "For any diagonal going top-left to bottom-right, (row - col) is constant for all cells on it.",
              },
              {
                q: "In Word Search backtracking, why do we restore `board[r][c]` after recursion?",
                options: [
                  "To save memory",
                  "To allow other paths to reuse that cell",
                  "Required by Java",
                  "To print the board",
                ],
                answer: 1,
                explanation: "Restoring undoes the 'visited' mark so other search branches can use that cell.",
              },
            ],
          },
        ],
      },
      {
        id: "greedy",
        title: "Greedy Algorithms",
        icon: "💰",
        description: "Interval scheduling, jump game, activity selection",
        lessons: [
          {
            id: "greedy-basics",
            title: "Greedy Strategy & Interval Problems",
            content: `## Greedy Algorithms

Make the **locally optimal choice** at each step, hoping it leads to a global optimum.

**When greedy works:** the problem has **greedy choice property** — a local optimum leads to a global optimum (provable by exchange argument).

**Common greedy patterns:**
- Sort by end time → interval scheduling
- Sort by start time → merge intervals
- Always take the largest/smallest → fractional knapsack
- Jump as far as possible → jump game

**Contrast with DP:** DP considers all subproblems. Greedy makes one choice and never revisits.`,
            code: `import java.util.*;

public class Greedy {

    // Meeting Rooms II — min rooms needed
    static int minMeetingRooms(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);  // sort by start
        PriorityQueue<Integer> endTimes = new PriorityQueue<>(); // min-heap of end times
        for (int[] interval : intervals) {
            if (!endTimes.isEmpty() && endTimes.peek() <= interval[0])
                endTimes.poll();  // reuse room (meeting ended)
            endTimes.offer(interval[1]);
        }
        return endTimes.size();
    }

    // Merge Intervals
    static int[][] mergeIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
        List<int[]> merged = new ArrayList<>();
        for (int[] cur : intervals) {
            if (merged.isEmpty() || merged.get(merged.size()-1)[1] < cur[0])
                merged.add(cur);
            else
                merged.get(merged.size()-1)[1] = Math.max(merged.get(merged.size()-1)[1], cur[1]);
        }
        return merged.toArray(new int[0][]);
    }

    // Jump Game — can reach last index?
    static boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;
            maxReach = Math.max(maxReach, i + nums[i]);
        }
        return true;
    }

    // Jump Game II — min jumps to reach last index
    static int minJumps(int[] nums) {
        int jumps = 0, curEnd = 0, farthest = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == curEnd) { jumps++; curEnd = farthest; }
        }
        return jumps;
    }

    public static void main(String[] args) {
        int[][] meetings = {{0,30},{5,10},{15,20}};
        System.out.println("Min rooms: " + minMeetingRooms(meetings));  // 2

        int[][] intervals = {{1,3},{2,6},{8,10},{15,18}};
        System.out.println("Merged: " + Arrays.deepToString(mergeIntervals(intervals)));
        // [[1,6],[8,10],[15,18]]

        System.out.println("Can jump [2,3,1,1,4]: " + canJump(new int[]{2,3,1,1,4})); // true
        System.out.println("Can jump [3,2,1,0,4]: " + canJump(new int[]{3,2,1,0,4})); // false
        System.out.println("Min jumps [2,3,1,1,4]: " + minJumps(new int[]{2,3,1,1,4})); // 2
    }
}`,
            quiz: [
              {
                q: "Greedy works correctly when:",
                options: [
                  "The problem has overlapping subproblems",
                  "Local optimal choices lead to a global optimum",
                  "The input is sorted",
                  "The answer is always the maximum",
                ],
                answer: 1,
                explanation: "This is the greedy choice property. Not all problems have it — that's when you need DP instead.",
              },
              {
                q: "In Jump Game, `maxReach` tracks:",
                options: [
                  "Number of jumps taken",
                  "The farthest index reachable from positions seen so far",
                  "The current position",
                  "The minimum jump length",
                ],
                answer: 1,
                explanation: "`maxReach` = max(i + nums[i]) for all i visited — it's the farthest we can reach.",
              },
            ],
          },
        ],
      },
      {
        id: "bit-manipulation",
        title: "Bit Manipulation",
        icon: "🔣",
        description: "XOR tricks, bit masking, counting bits, power of two",
        lessons: [
          {
            id: "bit-basics",
            title: "Bit Tricks & XOR Patterns",
            content: `## Bit Operations

| Op | Symbol | Example |
|----|--------|---------|
| AND | \`&\` | 1&1=1, 1&0=0 |
| OR  | \`|\` | 1\|0=1, 0\|0=0 |
| XOR | \`^\` | 1^1=0, 1^0=1 |
| NOT | \`~\` | ~0=−1 |
| Left shift | \`<<\` | 1<<3 = 8 |
| Right shift | \`>>\` | 8>>2 = 2 |

**Essential tricks:**
- \`n & (n-1)\` — clears the lowest set bit
- \`n & (-n)\` — isolates the lowest set bit
- \`a ^ a = 0\`, \`a ^ 0 = a\` — XOR cancels duplicates
- \`n & 1 == 1\` — check if n is odd
- \`n >> 1\` — divide by 2

**XOR property:** a ^ b ^ b = a — used to find the unique/missing element.`,
            code: `public class BitManipulation {

    // Check if n is power of 2
    static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
        // Powers of 2 have exactly one bit set; n-1 flips all lower bits
    }

    // Count set bits (Brian Kernighan's)
    static int countBits(int n) {
        int count = 0;
        while (n != 0) { n &= (n - 1); count++; }  // clear lowest set bit
        return count;
    }

    // Single number — find the one non-duplicate
    static int singleNumber(int[] nums) {
        int result = 0;
        for (int n : nums) result ^= n;  // duplicates cancel: a^a=0
        return result;
    }

    // Missing number in [0..n]
    static int missingNumber(int[] nums) {
        int xor = nums.length;
        for (int i = 0; i < nums.length; i++) xor ^= i ^ nums[i];
        return xor;
    }

    // Get / set / clear / flip a specific bit
    static int getBit(int n, int i)   { return (n >> i) & 1; }
    static int setBit(int n, int i)   { return n | (1 << i); }
    static int clearBit(int n, int i) { return n & ~(1 << i); }
    static int flipBit(int n, int i)  { return n ^ (1 << i); }

    // Reverse bits of 32-bit integer
    static int reverseBits(int n) {
        int result = 0;
        for (int i = 0; i < 32; i++) {
            result = (result << 1) | (n & 1);
            n >>= 1;
        }
        return result;
    }

    public static void main(String[] args) {
        System.out.println("isPowerOfTwo(16): " + isPowerOfTwo(16)); // true
        System.out.println("isPowerOfTwo(18): " + isPowerOfTwo(18)); // false
        System.out.println("countBits(13):    " + countBits(13));    // 3 (1101)
        System.out.println("singleNumber([4,1,2,1,2]): " + singleNumber(new int[]{4,1,2,1,2})); // 4
        System.out.println("missingNumber([3,0,1]):    " + missingNumber(new int[]{3,0,1}));     // 2
        System.out.println("getBit(13,2): " + getBit(13,2)); // 1  (13=1101, bit2=1)
        System.out.println("setBit(8,1):  " + setBit(8,1));  // 10 (1000 | 0010)
    }
}`,
            quiz: [
              {
                q: "Why does `n & (n-1)` clear the lowest set bit?",
                options: [
                  "It adds 1 to n",
                  "n-1 flips the lowest set bit and all bits below it; AND zeroes them out",
                  "It shifts bits right",
                  "It performs modulo division",
                ],
                answer: 1,
                explanation: "For n=1100, n-1=1011. AND gives 1000 — the lowest set bit is cleared.",
              },
              {
                q: "XOR of a number with itself equals:",
                options: ["The number", "0", "1", "Its complement"],
                answer: 1,
                explanation: "a ^ a = 0. This is why XOR can find the unique element — all duplicates cancel to 0.",
              },
            ],
          },
        ],
      },
      {
        id: "monotonic-stack",
        title: "Monotonic Stack",
        icon: "📉",
        description: "Next greater/smaller element, daily temperatures, histogram",
        lessons: [
          {
            id: "monotonic-stack-basics",
            title: "Monotonic Stack Patterns",
            content: `## Monotonic Stack

A stack that maintains elements in **monotonically increasing or decreasing order**.

**When to use:**
- Next Greater Element (NGE) — first element to the right that is larger
- Next Smaller Element (NSE)
- Daily temperatures
- Largest rectangle in histogram

**Template (Next Greater Element):**
\`\`\`
for each element right-to-left (or left-to-right):
    while stack not empty and stack.top() <= current:
        pop()
    answer[i] = stack.isEmpty() ? -1 : stack.top()
    push(current)
\`\`\`

**Time: O(n)** — each element pushed and popped at most once.`,
            code: `import java.util.*;

public class MonotonicStack {

    // Next Greater Element for each position
    static int[] nextGreaterElement(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();  // stores indices
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
                result[stack.pop()] = nums[i];
            }
            stack.push(i);
        }
        return result;
    }

    // Daily Temperatures — days until warmer
    static int[] dailyTemperatures(int[] temps) {
        int n = temps.length;
        int[] result = new int[n];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
                int idx = stack.pop();
                result[idx] = i - idx;
            }
            stack.push(i);
        }
        return result;
    }

    // Largest Rectangle in Histogram — O(n)
    static int largestRectangle(int[] heights) {
        Deque<Integer> stack = new ArrayDeque<>();
        int maxArea = 0;
        for (int i = 0; i <= heights.length; i++) {
            int h = (i == heights.length) ? 0 : heights[i];
            while (!stack.isEmpty() && heights[stack.peek()] > h) {
                int height = heights[stack.pop()];
                int width  = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, height * width);
            }
            stack.push(i);
        }
        return maxArea;
    }

    // Trapping Rain Water — O(n)
    static int trapRainWater(int[] height) {
        Deque<Integer> stack = new ArrayDeque<>();
        int water = 0;
        for (int i = 0; i < height.length; i++) {
            while (!stack.isEmpty() && height[stack.peek()] < height[i]) {
                int bottom = stack.pop();
                if (stack.isEmpty()) break;
                int left = stack.peek();
                int w = i - left - 1;
                int h = Math.min(height[left], height[i]) - height[bottom];
                water += w * h;
            }
            stack.push(i);
        }
        return water;
    }

    public static void main(String[] args) {
        System.out.println("NGE: " + Arrays.toString(nextGreaterElement(new int[]{2,1,2,4,3})));
        // [4, 2, 4, -1, -1]

        System.out.println("Temperatures: " + Arrays.toString(dailyTemperatures(new int[]{73,74,75,71,69,72,76,73})));
        // [1, 1, 4, 2, 1, 1, 0, 0]

        System.out.println("Largest rect: " + largestRectangle(new int[]{2,1,5,6,2,3}));  // 10
        System.out.println("Rain water:   " + trapRainWater(new int[]{0,1,0,2,1,0,1,3,2,1,2,1})); // 6
    }
}`,
            quiz: [
              {
                q: "A monotonic stack for Next Greater Element processes elements in:",
                options: ["O(n²) — nested loops", "O(n) — each element pushed/popped once", "O(log n) — binary search", "O(n log n) — sorting"],
                answer: 1,
                explanation: "Each element is pushed once and popped at most once → O(n) total operations.",
              },
              {
                q: "In the Daily Temperatures problem, the stack stores:",
                options: ["Temperature values", "Days already answered", "Indices of unresolved days", "Maximum temperatures"],
                answer: 2,
                explanation: "We store indices of days waiting for a warmer day. When a warmer day arrives, we compute the gap.",
              },
            ],
          },
        ],
      },
      {
        id: "union-find",
        title: "Union-Find (Disjoint Set)",
        icon: "🔗",
        description: "Connected components, cycle detection, Kruskal's MST",
        lessons: [
          {
            id: "union-find-basics",
            title: "Union-Find with Path Compression",
            content: `## Union-Find (Disjoint Set Union)

Efficiently tracks which elements belong to the same group (component).

**Two operations:**
- **find(x):** which group does x belong to? (returns root)
- **union(x, y):** merge x's group and y's group

**Optimizations:**
1. **Path compression:** flatten tree during find — every node points to root
2. **Union by rank:** always attach smaller tree under larger

With both: nearly **O(1)** amortized (technically O(α(n)) — inverse Ackermann)

**Use cases:** connected components, cycle detection in undirected graphs, Kruskal's MST, accounts merge.`,
            code: `public class UnionFind {
    private int[] parent, rank;
    private int components;

    public UnionFind(int n) {
        parent = new int[n]; rank = new int[n]; components = n;
        for (int i = 0; i < n; i++) parent[i] = i;
    }

    // Find with path compression
    public int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);  // path compression
        return parent[x];
    }

    // Union by rank — returns false if already connected (cycle)
    public boolean union(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;  // same component = cycle
        if (rank[px] < rank[py])    { int t = px; px = py; py = t; }
        parent[py] = px;
        if (rank[px] == rank[py]) rank[px]++;
        components--;
        return true;
    }

    public boolean connected(int x, int y) { return find(x) == find(y); }
    public int getComponents() { return components; }

    // Application 1: Count connected components
    static int countComponents(int n, int[][] edges) {
        UnionFind uf = new UnionFind(n);
        for (int[] e : edges) uf.union(e[0], e[1]);
        return uf.getComponents();
    }

    // Application 2: Detect cycle in undirected graph
    static boolean hasCycle(int n, int[][] edges) {
        UnionFind uf = new UnionFind(n);
        for (int[] e : edges)
            if (!uf.union(e[0], e[1])) return true;  // already connected = cycle
        return false;
    }

    // Application 3: Kruskal's Minimum Spanning Tree
    static int kruskalMST(int n, int[][] edges) {  // edges: [u, v, weight]
        java.util.Arrays.sort(edges, (a, b) -> a[2] - b[2]);  // sort by weight
        UnionFind uf = new UnionFind(n);
        int totalWeight = 0, edgesUsed = 0;
        for (int[] e : edges) {
            if (uf.union(e[0], e[1])) {
                totalWeight += e[2];
                if (++edgesUsed == n - 1) break;  // MST has n-1 edges
            }
        }
        return totalWeight;
    }

    public static void main(String[] args) {
        System.out.println("Components: " + countComponents(5, new int[][]{{0,1},{1,2},{3,4}}));  // 2
        System.out.println("Has cycle: "  + hasCycle(3, new int[][]{{0,1},{1,2},{2,0}}));         // true

        // MST: nodes 0-3, edges with weights
        int[][] weighted = {{0,1,1},{0,2,4},{1,2,2},{1,3,5},{2,3,1}};
        System.out.println("MST weight: " + kruskalMST(4, weighted));  // 4
    }
}`,
            quiz: [
              {
                q: "Path compression in Union-Find makes each `find` call:",
                options: [
                  "O(n)",
                  "O(log n)",
                  "Nearly O(1) amortized",
                  "O(n log n)",
                ],
                answer: 2,
                explanation: "Path compression flattens the tree so future finds are O(1). Combined with union by rank, it's nearly constant amortized.",
              },
              {
                q: "In Union-Find, a cycle is detected when:",
                options: [
                  "A node has two parents",
                  "`union(x,y)` finds x and y already have the same root",
                  "The rank exceeds log n",
                  "Components count reaches 1",
                ],
                answer: 1,
                explanation: "If find(x) == find(y) before union, they're already connected — adding this edge creates a cycle.",
              },
            ],
          },
        ],
      },
      {
        id: "string-algorithms",
        title: "String Algorithms",
        icon: "🔤",
        description: "Pattern matching, palindromes, anagrams, string DP",
        lessons: [
          {
            id: "string-patterns",
            title: "Sliding Window on Strings & Anagrams",
            content: `## String Sliding Window

Most string problems use a sliding window with a frequency map:
- Expand right, shrink left when constraint violated
- Use \`int[26]\` for lowercase letters (faster than HashMap)

**Common problems:**
- Permutation / anagram in string
- Minimum window substring
- Longest substring with at most K distinct characters

## String Hashing Trick

\`Arrays.equals(count1, count2)\` compares two \`int[26]\` frequency arrays in O(26) = O(1).`,
            code: `import java.util.*;

public class StringAlgorithms {

    // Check if s2 contains a permutation of s1
    static boolean containsPermutation(String s1, String s2) {
        if (s1.length() > s2.length()) return false;
        int[] need = new int[26], window = new int[26];
        for (char c : s1.toCharArray()) need[c-'a']++;
        int k = s1.length();
        for (int i = 0; i < s2.length(); i++) {
            window[s2.charAt(i)-'a']++;
            if (i >= k) window[s2.charAt(i-k)-'a']--;
            if (Arrays.equals(need, window)) return true;
        }
        return false;
    }

    // All anagram start indices in s
    static List<Integer> findAnagrams(String s, String p) {
        List<Integer> result = new ArrayList<>();
        if (p.length() > s.length()) return result;
        int[] need = new int[26], window = new int[26];
        for (char c : p.toCharArray()) need[c-'a']++;
        int k = p.length();
        for (int i = 0; i < s.length(); i++) {
            window[s.charAt(i)-'a']++;
            if (i >= k) window[s.charAt(i-k)-'a']--;
            if (Arrays.equals(need, window)) result.add(i-k+1);
        }
        return result;
    }

    // Minimum window substring containing all chars of t
    static String minWindowSubstring(String s, String t) {
        int[] need = new int[128];
        for (char c : t.toCharArray()) need[c]++;
        int have = 0, total = t.length(), left = 0;
        int[] best = {-1, 0, 0};  // [length, left, right]
        for (int right = 0; right < s.length(); right++) {
            if (need[s.charAt(right)]-- > 0) have++;
            while (have == total) {
                if (best[0] == -1 || right - left + 1 < best[0])
                    best = new int[]{right - left + 1, left, right};
                if (++need[s.charAt(left++)] > 0) have--;
            }
        }
        return best[0] == -1 ? "" : s.substring(best[1], best[2]+1);
    }

    // Longest palindromic substring — expand around center
    static String longestPalindrome(String s) {
        int start = 0, maxLen = 1;
        for (int i = 0; i < s.length(); i++) {
            for (int[] range : new int[][]{{i,i},{i,i+1}}) {  // odd and even
                int l = range[0], r = range[1];
                while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
                if (r - l - 1 > maxLen) { maxLen = r-l-1; start = l+1; }
            }
        }
        return s.substring(start, start + maxLen);
    }

    public static void main(String[] args) {
        System.out.println(containsPermutation("ab", "eidbaooo"));    // true
        System.out.println(findAnagrams("cbaebabacd", "abc"));        // [0, 6]
        System.out.println(minWindowSubstring("ADOBECODEBANC", "ABC")); // BANC
        System.out.println(longestPalindrome("babad"));               // bab or aba
        System.out.println(longestPalindrome("raceacar"));            // raceacar? → aceca
    }
}`,
            quiz: [
              {
                q: "Using `int[26]` instead of HashMap for lowercase letter frequencies is:",
                options: [
                  "Less readable but same speed",
                  "Faster — O(1) comparison vs O(n) for HashMap",
                  "Required by Java",
                  "Only works for ASCII",
                ],
                answer: 1,
                explanation: "`Arrays.equals(int[26], int[26])` compares 26 elements — O(26) = O(1) in practice, much faster than HashMap.",
              },
              {
                q: "Expanding around center for palindromes handles even-length palindromes by:",
                options: [
                  "Adding a dummy character",
                  "Starting with two adjacent characters as center",
                  "Running backwards",
                  "Using DP",
                ],
                answer: 1,
                explanation: "Odd: center is one character. Even: center is two adjacent equal characters. Both cases are covered by trying both.",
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
