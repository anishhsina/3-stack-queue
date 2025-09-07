const codeExamples = {
  "stack-impl": {
    cpp: `#include <vector>
#include <stdexcept>

template<typename T>
class Stack {
private:
    std::vector<T> data;
    
public:
    void push(const T& item) {
        data.push_back(item);
    }
    
    void pop() {
        if (isEmpty()) {
            throw std::runtime_error("Stack is empty");
        }
        data.pop_back();
    }
    
    T top() const {
        if (isEmpty()) {
            throw std::runtime_error("Stack is empty");
        }
        return data.back();
    }
    
    bool isEmpty() const {
        return data.empty();
    }
    
    size_t size() const {
        return data.size();
    }
};`,
    java: `import java.util.*;

public class Stack<T> {
    private List<T> data;
    
    public Stack() {
        data = new ArrayList<>();
    }
    
    public void push(T item) {
        data.add(item);
    }
    
    public void pop() {
        if (isEmpty()) {
            throw new RuntimeException("Stack is empty");
        }
        data.remove(data.size() - 1);
    }
    
    public T top() {
        if (isEmpty()) {
            throw new RuntimeException("Stack is empty");
        }
        return data.get(data.size() - 1);
    }
    
    public boolean isEmpty() {
        return data.isEmpty();
    }
    
    public int size() {
        return data.size();
    }
}`,
    python: `class Stack:
    def __init__(self):
        self.data = []
    
    def push(self, item):
        self.data.append(item)
    
    def pop(self):
        if self.is_empty():
            raise Exception("Stack is empty")
        return self.data.pop()
    
    def top(self):
        if self.is_empty():
            raise Exception("Stack is empty")
        return self.data[-1]
    
    def is_empty(self):
        return len(self.data) == 0
    
    def size(self):
        return len(self.data)`,
    javascript: `class Stack {
    constructor() {
        this.data = [];
    }
    
    push(item) {
        this.data.push(item);
    }
    
    pop() {
        if (this.isEmpty()) {
            throw new Error("Stack is empty");
        }
        return this.data.pop();
    }
    
    top() {
        if (this.isEmpty()) {
            throw new Error("Stack is empty");
        }
        return this.data[this.data.length - 1];
    }
    
    isEmpty() {
        return this.data.length === 0;
    }
    
    size() {
        return this.data.length;
    }
}`,
  },
  "queue-stacks": {
    cpp: `#include <stack>

template<typename T>
class QueueUsingStacks {
private:
    std::stack<T> input;
    std::stack<T> output;
    
    void transfer() {
        while (!input.empty()) {
            output.push(input.top());
            input.pop();
        }
    }
    
public:
    void enqueue(const T& item) {
        input.push(item);
    }
    
    void dequeue() {
        if (isEmpty()) {
            throw std::runtime_error("Queue is empty");
        }
        
        if (output.empty()) {
            transfer();
        }
        output.pop();
    }
    
    T front() {
        if (isEmpty()) {
            throw std::runtime_error("Queue is empty");
        }
        
        if (output.empty()) {
            transfer();
        }
        return output.top();
    }
    
    bool isEmpty() const {
        return input.empty() && output.empty();
    }
};`,
    java: `import java.util.*;

public class QueueUsingStacks<T> {
    private Stack<T> input;
    private Stack<T> output;
    
    public QueueUsingStacks() {
        input = new Stack<>();
        output = new Stack<>();
    }
    
    private void transfer() {
        while (!input.isEmpty()) {
            output.push(input.pop());
        }
    }
    
    public void enqueue(T item) {
        input.push(item);
    }
    
    public void dequeue() {
        if (isEmpty()) {
            throw new RuntimeException("Queue is empty");
        }
        
        if (output.isEmpty()) {
            transfer();
        }
        output.pop();
    }
    
    public T front() {
        if (isEmpty()) {
            throw new RuntimeException("Queue is empty");
        }
        
        if (output.isEmpty()) {
            transfer();
        }
        return output.peek();
    }
    
    public boolean isEmpty() {
        return input.isEmpty() && output.isEmpty();
    }
}`,
    python: `class QueueUsingStacks:
    def __init__(self):
        self.input_stack = []
        self.output_stack = []
    
    def _transfer(self):
        while self.input_stack:
            self.output_stack.append(self.input_stack.pop())
    
    def enqueue(self, item):
        self.input_stack.append(item)
    
    def dequeue(self):
        if self.is_empty():
            raise Exception("Queue is empty")
        
        if not self.output_stack:
            self._transfer()
        return self.output_stack.pop()
    
    def front(self):
        if self.is_empty():
            raise Exception("Queue is empty")
        
        if not self.output_stack:
            self._transfer()
        return self.output_stack[-1]
    
    def is_empty(self):
        return len(self.input_stack) == 0 and len(self.output_stack) == 0`,
    javascript: `class QueueUsingStacks {
    constructor() {
        this.inputStack = [];
        this.outputStack = [];
    }
    
    transfer() {
        while (this.inputStack.length > 0) {
            this.outputStack.push(this.inputStack.pop());
        }
    }
    
    enqueue(item) {
        this.inputStack.push(item);
    }
    
    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        
        if (this.outputStack.length === 0) {
            this.transfer();
        }
        return this.outputStack.pop();
    }
    
    front() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        
        if (this.outputStack.length === 0) {
            this.transfer();
        }
        return this.outputStack[this.outputStack.length - 1];
    }
    
    isEmpty() {
        return this.inputStack.length === 0 && this.outputStack.length === 0;
    }
}`,
  },
  "next-greater": {
    cpp: `#include <vector>
#include <stack>

std::vector<int> nextGreaterElement(const std::vector<int>& nums) {
    int n = nums.size();
    std::vector<int> result(n, -1);
    std::stack<int> st; // Store indices
    
    for (int i = 0; i < n; i++) {
        // Pop elements smaller than current element
        while (!st.empty() && nums[st.top()] < nums[i]) {
            result[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    
    return result;
}

// For circular array
std::vector<int> nextGreaterCircular(const std::vector<int>& nums) {
    int n = nums.size();
    std::vector<int> result(n, -1);
    std::stack<int> st;
    
    // Process array twice for circular behavior
    for (int i = 0; i < 2 * n; i++) {
        while (!st.empty() && nums[st.top()] < nums[i % n]) {
            result[st.top()] = nums[i % n];
            st.pop();
        }
        if (i < n) {
            st.push(i);
        }
    }
    
    return result;
}`,
    java: `import java.util.*;

public class NextGreaterElement {
    public static int[] nextGreaterElement(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Stack<Integer> stack = new Stack<>(); // Store indices
        
        for (int i = 0; i < n; i++) {
            // Pop elements smaller than current element
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
                result[stack.pop()] = nums[i];
            }
            stack.push(i);
        }
        
        return result;
    }
    
    // For circular array
    public static int[] nextGreaterCircular(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Stack<Integer> stack = new Stack<>();
        
        // Process array twice for circular behavior
        for (int i = 0; i < 2 * n; i++) {
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i % n]) {
                result[stack.pop()] = nums[i % n];
            }
            if (i < n) {
                stack.push(i);
            }
        }
        
        return result;
    }
}`,
    python: `def next_greater_element(nums):
    n = len(nums)
    result = [-1] * n
    stack = []  # Store indices
    
    for i in range(n):
        # Pop elements smaller than current element
        while stack and nums[stack[-1]] < nums[i]:
            result[stack.pop()] = nums[i]
        stack.append(i)
    
    return result

# For circular array
def next_greater_circular(nums):
    n = len(nums)
    result = [-1] * n
    stack = []
    
    # Process array twice for circular behavior
    for i in range(2 * n):
        while stack and nums[stack[-1]] < nums[i % n]:
            result[stack.pop()] = nums[i % n]
        if i < n:
            stack.append(i)
    
    return result`,
    javascript: `function nextGreaterElement(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = []; // Store indices
    
    for (let i = 0; i < n; i++) {
        // Pop elements smaller than current element
        while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[i]) {
            result[stack.pop()] = nums[i];
        }
        stack.push(i);
    }
    
    return result;
}

// For circular array
function nextGreaterCircular(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = [];
    
    // Process array twice for circular behavior
    for (let i = 0; i < 2 * n; i++) {
        while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[i % n]) {
            result[stack.pop()] = nums[i % n];
        }
        if (i < n) {
            stack.push(i);
        }
    }
    
    return result;
}`,
  },
  "valid-parentheses": {
    cpp: `#include <stack>
#include <string>
#include <unordered_map>

bool isValid(const std::string& s) {
    std::stack<char> st;
    std::unordered_map<char, char> pairs = {
        {')', '('},
        {'}', '{'},
        {']', '['}
    };
    
    for (char c : s) {
        if (pairs.find(c) != pairs.end()) {
            // Closing bracket
            if (st.empty() || st.top() != pairs[c]) {
                return false;
            }
            st.pop();
        } else {
            // Opening bracket
            st.push(c);
        }
    }
    
    return st.empty();
}

// Extended version with more bracket types
bool isValidExtended(const std::string& s) {
    std::stack<char> st;
    
    for (char c : s) {
        switch (c) {
            case '(':
            case '{':
            case '[':
                st.push(c);
                break;
            case ')':
                if (st.empty() || st.top() != '(') return false;
                st.pop();
                break;
            case '}':
                if (st.empty() || st.top() != '{') return false;
                st.pop();
                break;
            case ']':
                if (st.empty() || st.top() != '[') return false;
                st.pop();
                break;
        }
    }
    
    return st.empty();
}`,
    java: `import java.util.*;

public class ValidParentheses {
    public static boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        Map<Character, Character> pairs = new HashMap<>();
        pairs.put(')', '(');
        pairs.put('}', '{');
        pairs.put(']', '[');
        
        for (char c : s.toCharArray()) {
            if (pairs.containsKey(c)) {
                // Closing bracket
                if (stack.isEmpty() || stack.pop() != pairs.get(c)) {
                    return false;
                }
            } else {
                // Opening bracket
                stack.push(c);
            }
        }
        
        return stack.isEmpty();
    }
    
    // Extended version with switch statement
    public static boolean isValidExtended(String s) {
        Stack<Character> stack = new Stack<>();
        
        for (char c : s.toCharArray()) {
            switch (c) {
                case '(':
                case '{':
                case '[':
                    stack.push(c);
                    break;
                case ')':
                    if (stack.isEmpty() || stack.pop() != '(') return false;
                    break;
                case '}':
                    if (stack.isEmpty() || stack.pop() != '{') return false;
                    break;
                case ']':
                    if (stack.isEmpty() || stack.pop() != '[') return false;
                    break;
            }
        }
        
        return stack.isEmpty();
    }
}`,
    python: `def is_valid(s):
    stack = []
    pairs = {')': '(', '}': '{', ']': '['}
    
    for char in s:
        if char in pairs:
            # Closing bracket
            if not stack or stack.pop() != pairs[char]:
                return False
        else:
            # Opening bracket
            stack.append(char)
    
    return len(stack) == 0

# Extended version with explicit checks
def is_valid_extended(s):
    stack = []
    
    for char in s:
        if char in '({[':
            stack.append(char)
        elif char == ')':
            if not stack or stack.pop() != '(':
                return False
        elif char == '}':
            if not stack or stack.pop() != '{':
                return False
        elif char == ']':
            if not stack or stack.pop() != '[':
                return False
    
    return len(stack) == 0`,
    javascript: `function isValid(s) {
    const stack = [];
    const pairs = {')': '(', '}': '{', ']': '['};
    
    for (const char of s) {
        if (char in pairs) {
            // Closing bracket
            if (stack.length === 0 || stack.pop() !== pairs[char]) {
                return false;
            }
        } else {
            // Opening bracket
            stack.push(char);
        }
    }
    
    return stack.length === 0;
}

// Extended version with switch statement
function isValidExtended(s) {
    const stack = [];
    
    for (const char of s) {
        switch (char) {
            case '(':
            case '{':
            case '[':
                stack.push(char);
                break;
            case ')':
                if (stack.length === 0 || stack.pop() !== '(') return false;
                break;
            case '}':
                if (stack.length === 0 || stack.pop() !== '{') return false;
                break;
            case ']':
                if (stack.length === 0 || stack.pop() !== '[') return false;
                break;
        }
    }
    
    return stack.length === 0;
}`,
  },
  "min-stack": {
    cpp: `#include <stack>
#include <climits>

class MinStack {
private:
    std::stack<int> dataStack;
    std::stack<int> minStack;
    
public:
    MinStack() {
        minStack.push(INT_MAX);
    }
    
    void push(int val) {
        dataStack.push(val);
        minStack.push(std::min(val, minStack.top()));
    }
    
    void pop() {
        if (!dataStack.empty()) {
            dataStack.pop();
            minStack.pop();
        }
    }
    
    int top() {
        return dataStack.top();
    }
    
    int getMin() {
        return minStack.top();
    }
};

// Space optimized version
class MinStackOptimized {
private:
    std::stack<long> st;
    long minVal;
    
public:
    MinStackOptimized() {
        minVal = LONG_MAX;
    }
    
    void push(int val) {
        if (st.empty()) {
            st.push(0);
            minVal = val;
        } else {
            st.push(val - minVal);
            if (val < minVal) {
                minVal = val;
            }
        }
    }
    
    void pop() {
        if (st.empty()) return;
        
        long top = st.top();
        st.pop();
        
        if (top < 0) {
            minVal = minVal - top;
        }
    }
    
    int top() {
        long top = st.top();
        return (top < 0) ? (int)minVal : (int)(minVal + top);
    }
    
    int getMin() {
        return (int)minVal;
    }
};`,
    java: `import java.util.*;

public class MinStack {
    private Stack<Integer> dataStack;
    private Stack<Integer> minStack;
    
    public MinStack() {
        dataStack = new Stack<>();
        minStack = new Stack<>();
        minStack.push(Integer.MAX_VALUE);
    }
    
    public void push(int val) {
        dataStack.push(val);
        minStack.push(Math.min(val, minStack.peek()));
    }
    
    public void pop() {
        if (!dataStack.isEmpty()) {
            dataStack.pop();
            minStack.pop();
        }
    }
    
    public int top() {
        return dataStack.peek();
    }
    
    public int getMin() {
        return minStack.peek();
    }
}

// Space optimized version
class MinStackOptimized {
    private Stack<Long> stack;
    private long minVal;
    
    public MinStackOptimized() {
        stack = new Stack<>();
        minVal = Long.MAX_VALUE;
    }
    
    public void push(int val) {
        if (stack.isEmpty()) {
            stack.push(0L);
            minVal = val;
        } else {
            stack.push((long)val - minVal);
            if (val < minVal) {
                minVal = val;
            }
        }
    }
    
    public void pop() {
        if (stack.isEmpty()) return;
        
        long top = stack.pop();
        if (top < 0) {
            minVal = minVal - top;
        }
    }
    
    public int top() {
        long top = stack.peek();
        return (int)(top < 0 ? minVal : minVal + top);
    }
    
    public int getMin() {
        return (int)minVal;
    }
}`,
    python: `class MinStack:
    def __init__(self):
        self.data_stack = []
        self.min_stack = [float('inf')]
    
    def push(self, val):
        self.data_stack.append(val)
        self.min_stack.append(min(val, self.min_stack[-1]))
    
    def pop(self):
        if self.data_stack:
            self.data_stack.pop()
            self.min_stack.pop()
    
    def top(self):
        return self.data_stack[-1]
    
    def get_min(self):
        return self.min_stack[-1]

# Space optimized version
class MinStackOptimized:
    def __init__(self):
        self.stack = []
        self.min_val = float('inf')
    
    def push(self, val):
        if not self.stack:
            self.stack.append(0)
            self.min_val = val
        else:
            self.stack.append(val - self.min_val)
            if val < self.min_val:
                self.min_val = val
    
    def pop(self):
        if not self.stack:
            return
        
        top = self.stack.pop()
        if top < 0:
            self.min_val = self.min_val - top
    
    def top(self):
        top = self.stack[-1]
        return self.min_val if top < 0 else self.min_val + top
    
    def get_min(self):
        return self.min_val`,
    javascript: `class MinStack {
    constructor() {
        this.dataStack = [];
        this.minStack = [Number.MAX_SAFE_INTEGER];
    }
    
    push(val) {
        this.dataStack.push(val);
        this.minStack.push(Math.min(val, this.minStack[this.minStack.length - 1]));
    }
    
    pop() {
        if (this.dataStack.length > 0) {
            this.dataStack.pop();
            this.minStack.pop();
        }
    }
    
    top() {
        return this.dataStack[this.dataStack.length - 1];
    }
    
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}

// Space optimized version
class MinStackOptimized {
    constructor() {
        this.stack = [];
        this.minVal = Number.MAX_SAFE_INTEGER;
    }
    
    push(val) {
        if (this.stack.length === 0) {
            this.stack.push(0);
            this.minVal = val;
        } else {
            this.stack.push(val - this.minVal);
            if (val < this.minVal) {
                this.minVal = val;
            }
        }
    }
    
    pop() {
        if (this.stack.length === 0) return;
        
        const top = this.stack.pop();
        if (top < 0) {
            this.minVal = this.minVal - top;
        }
    }
    
    top() {
        const top = this.stack[this.stack.length - 1];
        return top < 0 ? this.minVal : this.minVal + top;
    }
    
    getMin() {
        return this.minVal;
    }
}`,
  },
  "sliding-window": {
    cpp: `#include <vector>
#include <deque>

std::vector<int> maxSlidingWindow(const std::vector<int>& nums, int k) {
    std::vector<int> result;
    std::deque<int> dq; // Store indices
    
    for (int i = 0; i < nums.size(); i++) {
        // Remove indices outside current window
        while (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }
        
        // Remove indices of smaller elements
        while (!dq.empty() && nums[dq.back()] < nums[i]) {
            dq.pop_back();
        }
        
        dq.push_back(i);
        
        // Add to result when window size is k
        if (i >= k - 1) {
            result.push_back(nums[dq.front()]);
        }
    }
    
    return result;
}

// Using stack-based approach (less efficient but educational)
std::vector<int> maxSlidingWindowStack(const std::vector<int>& nums, int k) {
    std::vector<int> result;
    
    for (int i = 0; i <= (int)nums.size() - k; i++) {
        int maxVal = nums[i];
        for (int j = i + 1; j < i + k; j++) {
            maxVal = std::max(maxVal, nums[j]);
        }
        result.push_back(maxVal);
    }
    
    return result;
}`,
    java: `import java.util.*;

public class SlidingWindowMaximum {
    public static int[] maxSlidingWindow(int[] nums, int k) {
        List<Integer> result = new ArrayList<>();
        Deque<Integer> deque = new ArrayDeque<>(); // Store indices
        
        for (int i = 0; i < nums.length; i++) {
            // Remove indices outside current window
            while (!deque.isEmpty() && deque.peekFirst() <= i - k) {
                deque.pollFirst();
            }
            
            // Remove indices of smaller elements
            while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
                deque.pollLast();
            }
            
            deque.offerLast(i);
            
            // Add to result when window size is k
            if (i >= k - 1) {
                result.add(nums[deque.peekFirst()]);
            }
        }
        
        return result.stream().mapToInt(i -> i).toArray();
    }
    
    // Using brute force approach
    public static int[] maxSlidingWindowBrute(int[] nums, int k) {
        List<Integer> result = new ArrayList<>();
        
        for (int i = 0; i <= nums.length - k; i++) {
            int maxVal = nums[i];
            for (int j = i + 1; j < i + k; j++) {
                maxVal = Math.max(maxVal, nums[j]);
            }
            result.add(maxVal);
        }
        
        return result.stream().mapToInt(i -> i).toArray();
    }
}`,
    python: `from collections import deque

def max_sliding_window(nums, k):
    result = []
    dq = deque()  # Store indices
    
    for i in range(len(nums)):
        # Remove indices outside current window
        while dq and dq[0] <= i - k:
            dq.popleft()
        
        # Remove indices of smaller elements
        while dq and nums[dq[-1]] < nums[i]:
            dq.pop()
        
        dq.append(i)
        
        # Add to result when window size is k
        if i >= k - 1:
            result.append(nums[dq[0]])
    
    return result

# Using brute force approach
def max_sliding_window_brute(nums, k):
    result = []
    
    for i in range(len(nums) - k + 1):
        max_val = max(nums[i:i + k])
        result.append(max_val)
    
    return result`,
    javascript: `function maxSlidingWindow(nums, k) {
    const result = [];
    const deque = []; // Store indices
    
    for (let i = 0; i < nums.length; i++) {
        // Remove indices outside current window
        while (deque.length > 0 && deque[0] <= i - k) {
            deque.shift();
        }
        
        // Remove indices of smaller elements
        while (deque.length > 0 && nums[deque[deque.length - 1]] < nums[i]) {
            deque.pop();
        }
        
        deque.push(i);
        
        // Add to result when window size is k
        if (i >= k - 1) {
            result.push(nums[deque[0]]);
        }
    }
    
    return result;
}

// Using brute force approach
function maxSlidingWindowBrute(nums, k) {
    const result = [];
    
    for (let i = 0; i <= nums.length - k; i++) {
        let maxVal = nums[i];
        for (let j = i + 1; j < i + k; j++) {
            maxVal = Math.max(maxVal, nums[j]);
        }
        result.push(maxVal);
    }
    
    return result;
}`,
  },
  "lru-cache": {
    cpp: `#include <unordered_map>

class LRUCache {
private:
    struct Node {
        int key, value;
        Node* prev;
        Node* next;
        Node(int k = 0, int v = 0) : key(k), value(v), prev(nullptr), next(nullptr) {}
    };
    
    int capacity;
    Node* head;
    Node* tail;
    std::unordered_map<int, Node*> cache;
    
    void addToHead(Node* node) {
        node->prev = head;
        node->next = head->next;
        
        head->next->prev = node;
        head->next = node;
    }
    
    void removeNode(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }
    
    void moveToHead(Node* node) {
        removeNode(node);
        addToHead(node);
    }
    
    Node* removeTail() {
        Node* lastNode = tail->prev;
        removeNode(lastNode);
        return lastNode;
    }
    
public:
    LRUCache(int capacity) : capacity(capacity) {
        head = new Node();
        tail = new Node();
        
        head->next = tail;
        tail->prev = head;
    }
    
    int get(int key) {
        if (cache.find(key) != cache.end()) {
            Node* node = cache[key];
            moveToHead(node);
            return node->value;
        }
        return -1;
    }
    
    void put(int key, int value) {
        if (cache.find(key) != cache.end()) {
            Node* node = cache[key];
            node->value = value;
            moveToHead(node);
        } else {
            Node* newNode = new Node(key, value);
            
            if (cache.size() >= capacity) {
                Node* tail = removeTail();
                cache.erase(tail->key);
                delete tail;
            }
            
            cache[key] = newNode;
            addToHead(newNode);
        }
    }
    
    ~LRUCache() {
        for (auto& pair : cache) {
            delete pair.second;
        }
        delete head;
        delete tail;
    }
};`,
    java: `import java.util.*;

public class LRUCache {
    private class Node {
        int key, value;
        Node prev, next;
        
        Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }
    
    private int capacity;
    private Node head, tail;
    private Map<Integer, Node> cache;
    
    public LRUCache(int capacity) {
        this.capacity = capacity;
        cache = new HashMap<>();
        
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }
    
    private void addToHead(Node node) {
        node.prev = head;
        node.next = head.next;
        
        head.next.prev = node;
        head.next = node;
    }
    
    private void removeNode(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    private void moveToHead(Node node) {
        removeNode(node);
        addToHead(node);
    }
    
    private Node removeTail() {
        Node lastNode = tail.prev;
        removeNode(lastNode);
        return lastNode;
    }
    
    public int get(int key) {
        Node node = cache.get(key);
        if (node != null) {
            moveToHead(node);
            return node.value;
        }
        return -1;
    }
    
    public void put(int key, int value) {
        Node node = cache.get(key);
        
        if (node != null) {
            node.value = value;
            moveToHead(node);
        } else {
            Node newNode = new Node(key, value);
            
            if (cache.size() >= capacity) {
                Node tail = removeTail();
                cache.remove(tail.key);
            }
            
            cache.put(key, newNode);
            addToHead(newNode);
        }
    }
}`,
    python: `class LRUCache:
    class Node:
        def __init__(self, key=0, value=0):
            self.key = key
            self.value = value
            self.prev = None
            self.next = None
    
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}
        
        # Create dummy head and tail nodes
        self.head = self.Node()
        self.tail = self.Node()
        self.head.next = self.tail
        self.tail.prev = self.head
    
    def _add_to_head(self, node):
        node.prev = self.head
        node.next = self.head.next
        
        self.head.next.prev = node
        self.head.next = node
    
    def _remove_node(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev
    
    def _move_to_head(self, node):
        self._remove_node(node)
        self._add_to_head(node)
    
    def _remove_tail(self):
        last_node = self.tail.prev
        self._remove_node(last_node)
        return last_node
    
    def get(self, key):
        node = self.cache.get(key)
        if node:
            self._move_to_head(node)
            return node.value
        return -1
    
    def put(self, key, value):
        node = self.cache.get(key)
        
        if node:
            node.value = value
            self._move_to_head(node)
        else:
            new_node = self.Node(key, value)
            
            if len(self.cache) >= self.capacity:
                tail = self._remove_tail()
                del self.cache[tail.key]
            
            self.cache[key] = new_node
            self._add_to_head(new_node)`,
    javascript: `class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
        
        // Create dummy head and tail nodes
        this.head = { key: 0, value: 0, prev: null, next: null };
        this.tail = { key: 0, value: 0, prev: null, next: null };
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    
    addToHead(node) {
        node.prev = this.head;
        node.next = this.head.next;
        
        this.head.next.prev = node;
        this.head.next = node;
    }
    
    removeNode(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    moveToHead(node) {
        this.removeNode(node);
        this.addToHead(node);
    }
    
    removeTail() {
        const lastNode = this.tail.prev;
        this.removeNode(lastNode);
        return lastNode;
    }
    
    get(key) {
        const node = this.cache.get(key);
        if (node) {
            this.moveToHead(node);
            return node.value;
        }
        return -1;
    }
    
    put(key, value) {
        const node = this.cache.get(key);
        
        if (node) {
            node.value = value;
            this.moveToHead(node);
        } else {
            const newNode = { key, value, prev: null, next: null };
            
            if (this.cache.size >= this.capacity) {
                const tail = this.removeTail();
                this.cache.delete(tail.key);
            }
            
            this.cache.set(key, newNode);
            this.addToHead(newNode);
        }
    }
}`,
  },
  "circular-queue": {
    cpp: `#include <vector>

class CircularQueue {
private:
    std::vector<int> data;
    int front;
    int rear;
    int size;
    int capacity;
    
public:
    CircularQueue(int k) : capacity(k), front(0), rear(-1), size(0) {
        data.resize(k);
    }
    
    bool enQueue(int value) {
        if (isFull()) {
            return false;
        }
        rear = (rear + 1) % capacity;
        data[rear] = value;
        size++;
        return true;
    }
    
    bool deQueue() {
        if (isEmpty()) {
            return false;
        }
        front = (front + 1) % capacity;
        size--;
        return true;
    }
    
    int Front() {
        if (isEmpty()) {
            return -1;
        }
        return data[front];
    }
    
    int Rear() {
        if (isEmpty()) {
            return -1;
        }
        return data[rear];
    }
    
    bool isEmpty() {
        return size == 0;
    }
    
    bool isFull() {
        return size == capacity;
    }
    
    int getSize() {
        return size;
    }
};

// Alternative implementation without size variable
class CircularQueueAlt {
private:
    std::vector<int> data;
    int front;
    int rear;
    int capacity;
    
public:
    CircularQueueAlt(int k) : capacity(k + 1), front(0), rear(0) {
        data.resize(capacity);
    }
    
    bool enQueue(int value) {
        if (isFull()) {
            return false;
        }
        data[rear] = value;
        rear = (rear + 1) % capacity;
        return true;
    }
    
    bool deQueue() {
        if (isEmpty()) {
            return false;
        }
        front = (front + 1) % capacity;
        return true;
    }
    
    int Front() {
        return isEmpty() ? -1 : data[front];
    }
    
    int Rear() {
        return isEmpty() ? -1 : data[(rear - 1 + capacity) % capacity];
    }
    
    bool isEmpty() {
        return front == rear;
    }
    
    bool isFull() {
        return (rear + 1) % capacity == front;
    }
};`,
    java: `public class CircularQueue {
    private int[] data;
    private int front;
    private int rear;
    private int size;
    private int capacity;
    
    public CircularQueue(int k) {
        this.capacity = k;
        this.data = new int[k];
        this.front = 0;
        this.rear = -1;
        this.size = 0;
    }
    
    public boolean enQueue(int value) {
        if (isFull()) {
            return false;
        }
        rear = (rear + 1) % capacity;
        data[rear] = value;
        size++;
        return true;
    }
    
    public boolean deQueue() {
        if (isEmpty()) {
            return false;
        }
        front = (front + 1) % capacity;
        size--;
        return true;
    }
    
    public int Front() {
        if (isEmpty()) {
            return -1;
        }
        return data[front];
    }
    
    public int Rear() {
        if (isEmpty()) {
            return -1;
        }
        return data[rear];
    }
    
    public boolean isEmpty() {
        return size == 0;
    }
    
    public boolean isFull() {
        return size == capacity;
    }
    
    public int getSize() {
        return size;
    }
}

// Alternative implementation without size variable
class CircularQueueAlt {
    private int[] data;
    private int front;
    private int rear;
    private int capacity;
    
    public CircularQueueAlt(int k) {
        this.capacity = k + 1;
        this.data = new int[capacity];
        this.front = 0;
        this.rear = 0;
    }
    
    public boolean enQueue(int value) {
        if (isFull()) {
            return false;
        }
        data[rear] = value;
        rear = (rear + 1) % capacity;
        return true;
    }
    
    public boolean deQueue() {
        if (isEmpty()) {
            return false;
        }
        front = (front + 1) % capacity;
        return true;
    }
    
    public int Front() {
        return isEmpty() ? -1 : data[front];
    }
    
    public int Rear() {
        return isEmpty() ? -1 : data[(rear - 1 + capacity) % capacity];
    }
    
    public boolean isEmpty() {
        return front == rear;
    }
    
    public boolean isFull() {
        return (rear + 1) % capacity == front;
    }
}`,
    python: `class CircularQueue:
    def __init__(self, k):
        self.capacity = k
        self.data = [0] * k
        self.front = 0
        self.rear = -1
        self.size = 0
    
    def enqueue(self, value):
        if self.is_full():
            return False
        self.rear = (self.rear + 1) % self.capacity
        self.data[self.rear] = value
        self.size += 1
        return True
    
    def dequeue(self):
        if self.is_empty():
            return False
        self.front = (self.front + 1) % self.capacity
        self.size -= 1
        return True
    
    def front_element(self):
        if self.is_empty():
            return -1
        return self.data[self.front]
    
    def rear_element(self):
        if self.is_empty():
            return -1
        return self.data[self.rear]
    
    def is_empty(self):
        return self.size == 0
    
    def is_full(self):
        return self.size == self.capacity
    
    def get_size(self):
        return self.size

# Alternative implementation without size variable
class CircularQueueAlt:
    def __init__(self, k):
        self.capacity = k + 1
        self.data = [0] * self.capacity
        self.front = 0
        self.rear = 0
    
    def enqueue(self, value):
        if self.is_full():
            return False
        self.data[self.rear] = value
        self.rear = (self.rear + 1) % self.capacity
        return True
    
    def dequeue(self):
        if self.is_empty():
            return False
        self.front = (self.front + 1) % self.capacity
        return True
    
    def front_element(self):
        return -1 if self.is_empty() else self.data[self.front]
    
    def rear_element(self):
        if self.is_empty():
            return -1
        return self.data[(self.rear - 1 + self.capacity) % self.capacity]
    
    def is_empty(self):
        return self.front == self.rear
    
    def is_full(self):
        return (self.rear + 1) % self.capacity == self.front`,
    javascript: `class CircularQueue {
    constructor(k) {
        this.capacity = k;
        this.data = new Array(k);
        this.front = 0;
        this.rear = -1;
        this.size = 0;
    }
    
    enQueue(value) {
        if (this.isFull()) {
            return false;
        }
        this.rear = (this.rear + 1) % this.capacity;
        this.data[this.rear] = value;
        this.size++;
        return true;
    }
    
    deQueue() {
        if (this.isEmpty()) {
            return false;
        }
        this.front = (this.front + 1) % this.capacity;
        this.size--;
        return true;
    }
    
    Front() {
        if (this.isEmpty()) {
            return -1;
        }
        return this.data[this.front];
    }
    
    Rear() {
        if (this.isEmpty()) {
            return -1;
        }
        return this.data[this.rear];
    }
    
    isEmpty() {
        return this.size === 0;
    }
    
    isFull() {
        return this.size === this.capacity;
    }
    
    getSize() {
        return this.size;
    }
}

// Alternative implementation without size variable
class CircularQueueAlt {
    constructor(k) {
        this.capacity = k + 1;
        this.data = new Array(this.capacity);
        this.front = 0;
        this.rear = 0;
    }
    
    enQueue(value) {
        if (this.isFull()) {
            return false;
        }
        this.data[this.rear] = value;
        this.rear = (this.rear + 1) % this.capacity;
        return true;
    }
    
    deQueue() {
        if (this.isEmpty()) {
            return false;
        }
        this.front = (this.front + 1) % this.capacity;
        return true;
    }
    
    Front() {
        return this.isEmpty() ? -1 : this.data[this.front];
    }
    
    Rear() {
        if (this.isEmpty()) {
            return -1;
        }
        return this.data[(this.rear - 1 + this.capacity) % this.capacity];
    }
    
    isEmpty() {
        return this.front === this.rear;
    }
    
    isFull() {
        return (this.rear + 1) % this.capacity === this.front;
    }
}`,
  },
};

let currentLanguage = "cpp";

// Language selector functionality
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button
    document
      .querySelectorAll(".lang-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Update current language
    currentLanguage = btn.dataset.lang;

    // Update all visible code blocks
    updateAllCodeBlocks();
  });
});

function updateAllCodeBlocks() {
  Object.keys(codeExamples).forEach((topicId) => {
    const codeElement = document.getElementById(`${topicId}-code`);
    const langElement = document.getElementById(`${topicId}-lang`);

    if (codeElement && langElement && codeExamples[topicId][currentLanguage]) {
      codeElement.textContent = codeExamples[topicId][currentLanguage];
      codeElement.className = `language-${currentLanguage}`;

      // Update language indicator
      const langNames = {
        cpp: "C++",
        java: "Java",
        python: "Python",
        javascript: "JavaScript",
      };
      langElement.textContent = langNames[currentLanguage];

      // Re-highlight syntax
      Prism.highlightElement(codeElement);
    }
  });
}

function toggleAnswer(topicId) {
  const answerSection = document.getElementById(topicId);
  const button = document.querySelector(
    `button[onclick="toggleAnswer('${topicId}')"]`
  );

  if (answerSection.classList.contains("visible")) {
    answerSection.classList.remove("visible");
    button.textContent = "Show Implementation";
  } else {
    answerSection.classList.add("visible");
    button.textContent = "Hide Implementation";

    // Update code for current language
    const codeElement = document.getElementById(`${topicId}-code`);
    const langElement = document.getElementById(`${topicId}-lang`);

    if (codeElement && langElement && codeExamples[topicId][currentLanguage]) {
      codeElement.textContent = codeExamples[topicId][currentLanguage];
      codeElement.className = `language-${currentLanguage}`;

      const langNames = {
        cpp: "C++",
        java: "Java",
        python: "Python",
        javascript: "JavaScript",
      };
      langElement.textContent = langNames[currentLanguage];

      // Highlight syntax
      Prism.highlightElement(codeElement);
    }
  }
}

// Initialize with C++ selected
updateAllCodeBlocks();
