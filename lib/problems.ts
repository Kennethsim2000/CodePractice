export type Difficulty = "Easy" | "Medium" | "Hard";

export type Category =
  | "Vector"
  | "STL"
  | "Memory Management"
  | "Concurrency"
  | "Data Structures"
  | "Systems Programming"
  | "Bitwise Operations"
  | "Strings"
  | "Optional";

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface Problem {
  id: number;
  title: string;
  category: Category;
  difficulty: Difficulty;
  tags: string[];
  description: string;
  starterCode: string;
  answer: string;
  testCases: TestCase[];
}

export const questions: Problem[] = [
  // ── Iterators & Ranges ─────────────────────────────────────────────────────
  {
    id: 6,
    title: "Print Every Other Element",
    category: "STL",
    difficulty: "Easy",
    tags: ["Iterators", "advance"],
    description: `Given a list of integers, print every other element starting from the first (indices 0, 2, 4, …), one per line.

Input format: a single line of space-separated integers.

Example
-------
Input:
1 2 3 4 5 6

Output:
1
3
5

Hint
----
Use an iterator starting at v.begin().
std::advance(it, 2) moves an iterator forward by 2 positions, but it does NOT
stop at v.end() — calling it when fewer than 2 elements remain is undefined behavior.
Guard with: if (distance(it, v.end()) >= 2) advance(it, 2); else break;
Check it != v.end() before dereferencing.`,

    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    // Use an iterator and std::advance to step through every 2 elements.

    return 0;
}
`,

    answer: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    auto it = v.begin();

    while (it != v.end()) {
        cout << *it << "\\n";

        if (distance(it, v.end()) >= 2)
            advance(it, 2);
        else
            break;
    }

    return 0;
}
`,

    testCases: [
      { input: "1 2 3 4 5 6", expectedOutput: "1\n3\n5" },
      { input: "10 20 30", expectedOutput: "10\n30" },
      { input: "7", expectedOutput: "7" },
      { input: "1 2", expectedOutput: "1" },
      { input: "4 8 15 16 23 42", expectedOutput: "4\n15\n23" },
    ],
  },

  {
    id: 7,
    title: "Index of First Negative",
    category: "STL",
    difficulty: "Easy",
    tags: ["Iterators", "distance", "find_if"],
    description: `Given a list of integers, print the index of the first negative number. Print -1 if none exists.

Input format: a single line of space-separated integers.

Example
-------
Input:
3 5 -2 8 -4

Output:
2

Hint
----
std::find_if(first, last, pred) returns an iterator to the first element where pred returns true.
std::distance(v.begin(), it) converts that iterator back to an index.
If find_if reaches the end, it returns v.end().`,

    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    // find_if takes a predicate (lambda or function).

    // TODO: check if the iterator returned is the end, else call std::distance to obtain the index

    return 0;
}
`,

    answer: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    auto it = find_if(v.begin(), v.end(), [](int n) {
        return n < 0;
    });

    if (it == v.end()) {
        cout << -1 << "\\n";
    } else {
        cout << distance(v.begin(), it) << "\\n";
    }

    return 0;
}
`,

    testCases: [
      { input: "3 5 -2 8 -4", expectedOutput: "2" },
      { input: "1 2 3 4 5", expectedOutput: "-1" },
      { input: "-7 0 1", expectedOutput: "0" },
      { input: "0 0 0 -1", expectedOutput: "3" },
      { input: "-1", expectedOutput: "0" },
    ],
  },

  // ── Algorithms ─────────────────────────────────────────────────────────────

  {
    id: 8,
    title: "Sum and Mean",
    category: "STL",
    difficulty: "Easy",
    tags: ["Algorithms", "accumulate"],
    description: `Given a list of integers, print their sum on the first line and their mean (rounded down to the nearest integer) on the second line.

Input format: a single line of space-separated integers.

Example
-------
Input:
1 2 3 4 5

Output:
15
3

Hint
----
std::accumulate(first, last, init) sums a range starting from init.
Integer division in C++ truncates toward zero, which equals floor for positive numbers.`,

    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    // std::accumulate lives in <numeric> (included via bits/stdc++.h).

    // TODO: print total, then total / v.size() (cast carefully to avoid unsigned issues).

    return 0;
}
`,

    answer: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    int total = accumulate(v.begin(), v.end(), 0);

    cout << total << "\\n";
    cout << total / static_cast<int>(v.size()) << "\\n";

    return 0;
}
`,

    testCases: [
      { input: "1 2 3 4 5", expectedOutput: "15\n3" },
      { input: "10 20 30", expectedOutput: "60\n20" },
      { input: "7", expectedOutput: "7\n7" },
      { input: "1 1 1 1", expectedOutput: "4\n1" },
      { input: "0 0 10", expectedOutput: "10\n3" },
    ],
  },

  {
    id: 9,
    title: "Count and Remove Duplicates",
    category: "STL",
    difficulty: "Easy",
    tags: ["Algorithms", "sort", "unique", "count"],
    description: `Given a list of integers, print:
1. The number of duplicate values (total elements minus unique elements).
2. The deduplicated list in sorted order, space-separated.

Input format: a single line of space-separated integers.

Example
-------
Input:
4 1 2 1 3 2 4

Output:
3
1 2 3 4

Hint
----
std::sort then std::unique is the classic combo.
std::unique shuffles duplicates to the end and returns an iterator to the new logical end.
Erase from that iterator to v.end() to actually remove them.
The number of duplicates = original size minus size after unique.`,

    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    int original = v.size();

    // Step 1: sort so duplicates are adjacent (required before unique).

    // Step 2: unique returns iterator to new end; erase the tail.

    // TODO: print (original - v.size()), then the deduplicated vector.

    return 0;
}
`,

    answer: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;
    while (cin >> x) v.push_back(x);

    int original = v.size();

    sort(v.begin(), v.end());

    auto newEnd = unique(v.begin(), v.end());
    v.erase(newEnd, v.end());

    cout << original - static_cast<int>(v.size()) << "\\n";

    for (int i = 0; i < v.size(); ++i) {
        if (i > 0)
            cout << " ";

        cout << v[i];
    }

    cout << "\\n";

    return 0;
}
`,

    testCases: [
      { input: "4 1 2 1 3 2 4", expectedOutput: "3\n1 2 3 4" },
      { input: "1 2 3", expectedOutput: "0\n1 2 3" },
      { input: "5 5 5 5", expectedOutput: "3\n5" },
      { input: "3 1 2 1 3", expectedOutput: "2\n1 2 3" },
    ],
  },

  {
    id: 10,
    title: "Find First Element Greater Than or Equal",
    category: "STL",
    difficulty: "Easy",
    tags: ["Algorithms", "Binary Search"],
    description: `Given a sorted list of integers, find the first element that is greater than or equal to a given target.

If no such element exists, print -1.

Input format:
The first line contains space-separated integers in sorted order.
The second line contains the target integer.

Example
-------
Input:
1 2 3 4 5
3

Output:
3

Example
-------
Input:
1 2 3 4 5
6

Output:
-1

Hint
----
You need to find the first position where the value is greater than or equal to the target.

The STL provides an algorithm that can find this position efficiently in a sorted range.

The algorithm returns an iterator, so check whether the iterator reached v.end() before dereferencing it.`,

    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;

    string line;
    getline(cin, line);

    stringstream ss(line);
    while (ss >> x) {
        v.push_back(x);
    }

    int target;
    cin >> target;

    // TODO:
    // Find the first element that is greater than or equal to target.
    // The STL provides an algorithm that returns an iterator
    // pointing to the desired position.
    //
    // Remember to check whether the iterator == v.end()
    // before dereferencing it.

    return 0;
}
`,

    answer: `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v;
    int x;

    string line;
    getline(cin, line);

    stringstream ss(line);
    while (ss >> x) {
        v.push_back(x);
    }

    int target;
    cin >> target;

    auto it = lower_bound(v.begin(), v.end(), target);

    if (it == v.end()) {
        cout << -1 << "\\n";
    } else {
        cout << *it << "\\n";
    }

    return 0;
}
`,

    testCases: [
      {
        input: "1 2 3 4 5\n3",
        expectedOutput: "3",
      },
      {
        input: "1 2 3 4 5\n6",
        expectedOutput: "-1",
      },
      {
        input: "1 3 5 7 9\n4",
        expectedOutput: "5",
      },
      {
        input: "2 2 2 4 5\n2",
        expectedOutput: "2",
      },
      {
        input: "10 20 30 40\n1",
        expectedOutput: "10",
      },
    ],
  },
  {
    id: 11,
    title: "Implement a Dynamic Vector (Part A: Memory Management)",
    category: "Vector",
    difficulty: "Medium",
    tags: ["C++", "Memory Management", "Placement New", "RAII"],
    description: `Implement the storage-management foundation of a simplified dynamic vector.

The vector stores elements in a manually managed contiguous memory buffer.
Unlike using new T[], allocate raw memory with ::operator new() and construct
individual objects with placement new.

In Part A, implement:

1. A default constructor that initializes an empty vector.
2. An initializer_list constructor that allocates enough memory and
   copy-constructs each supplied element.
3. A destructor that destroys all constructed elements and releases the raw memory.
4. size() returning the number of stored elements.
5. capacity() returning the allocated capacity.
6. operator[] for accessing elements.
7. resize() to allocate a new buffer and move existing elements into it.

The initializer_list constructor should set size and capacity to the number
of supplied elements. For example:
vector<int> v{10, 20, 30};

When resizing, assume newCapacity is greater than or equal to the current size.
The old elements must remain alive until every element has been successfully
constructed in the new buffer.

Resize exception-safety reminder:
---------------------------------
A placement-new expression can throw if T's constructor throws. Track how
many objects were successfully constructed in the new buffer. If construction
fails, destroy those objects, release the new raw memory with
::operator delete(), and rethrow the exception with throw;.

Important:
-----
::operator new() only allocates raw memory. It does NOT construct objects.

For example:
T* data = static_cast<T*>(::operator new(sizeof(T) * capacity));

Construct objects individually using placement new:
new (data + index) T(value);

Because these objects were manually constructed, explicitly call their
destructors before releasing the memory.

Use ::operator delete() to release the raw memory:
::operator delete(data);

Unlike delete or delete[], ::operator delete() does NOT call object destructors.

You do NOT need to implement push_back(), copy operations, or move operations
in this part. push_back() and automatic capacity growth are covered in Part B.`,

    starterCode: `#include <iostream>
#include <new>
#include <utility>
#include <initializer_list>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector() {
        // TODO: initialize an empty vector
    }

    vector(initializer_list<T> values) {
        // TODO:
        // 1. Allocate enough raw memory for all values.
        // 2. Copy-construct each value using placement new.
        // 3. Update len_ only after each construction succeeds.
    }

    ~vector() {
        // TODO:
        // 1. Destroy every constructed element.
        // 2. Release the raw memory using ::operator delete().
    }

    size_t size() const {
        // TODO
    }

    size_t capacity() const {
        // TODO
    }

    T& operator[](size_t index) {
        // TODO
    }

    void resize(size_t newCapacity) {
        // Assume newCapacity >= size().
        //
        // TODO:
        // 1. Allocate a new raw memory block.
        // 2. Move-construct all existing elements into the new block.
        // 3. Destroy the old elements.
        // 4. Release the old memory.
        // 5. Update data_ and capacity_.
        //
        // Remember to use try/catch for exception safety.
    }
};

int main() {
    size_t newCapacity;
    cin >> newCapacity;

    vector<int> empty;
    empty.resize(2);

    vector<int> v{10, 20, 30};
    v.resize(newCapacity);

    cout << "Empty vector: " << empty.size() << " "
         << empty.capacity() << "\\n";

    cout << "Vector: " << v.size() << " "
         << v.capacity() << "\\n";

    for (size_t i = 0; i < v.size(); ++i) {
        cout << v[i] << " ";
    }

    cout << "\\n";
    return 0;
}
`,

    answer: `#include <iostream>
#include <new>
#include <utility>
#include <initializer_list>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    vector(initializer_list<T> values)
        : data_(nullptr), len_(0), capacity_(values.size()) {

        if (capacity_ == 0) {
            return;
        }

        data_ = static_cast<T*>(
            ::operator new(sizeof(T) * capacity_));

        try {
            for (const T& value : values) {
                new (data_ + len_) T(value);
                ++len_;
            }
        } catch (...) {
            for (size_t i = 0; i < len_; ++i) {
                data_[i].~T();
            }

            ::operator delete(data_);
            throw;
        }
    }

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    size_t size() const {
        return len_;
    }

    size_t capacity() const {
        return capacity_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }
};

int main() {
    size_t newCapacity;
    cin >> newCapacity;

    vector<int> empty;
    empty.resize(2);

    vector<int> v{10, 20, 30};
    v.resize(newCapacity);

    cout << "Empty vector: " << empty.size() << " "
         << empty.capacity() << "\\n";

    cout << "Vector: " << v.size() << " "
         << v.capacity() << "\\n";

    for (size_t i = 0; i < v.size(); ++i) {
        cout << v[i] << " ";
    }

    cout << "\\n";
    return 0;
}
`,

    testCases: [
      {
        input: "3",
        expectedOutput: "Empty vector: 0 2\\nVector: 3 3\\n10 20 30",
      },
      {
        input: "4",
        expectedOutput: "Empty vector: 0 2\\nVector: 3 4\\n10 20 30",
      },
      {
        input: "8",
        expectedOutput: "Empty vector: 0 2\\nVector: 3 8\\n10 20 30",
      },
      {
        input: "16",
        expectedOutput: "Empty vector: 0 2\\nVector: 3 16\\n10 20 30",
      },
    ],
  },
  {
    id: 14,
    title: "Implement a Dynamic Vector (Part B: push_back)",
    category: "Vector",
    difficulty: "Medium",
    tags: ["C++", "Dynamic Array", "push_back", "Memory Management"],
    description: `Extend the dynamic vector from Part A by implementing push_back().

The vector already has its storage-management functions:

- A default constructor and destructor.
- size() and capacity().
- operator[].
- resize(), which allocates a new buffer and move-constructs the existing elements.

Your task is to implement push_back(const T& value).

Requirements:
-------------
1. If the vector is full, grow its capacity:
   - If capacity is 0, grow it to 1.
   - Otherwise, double the current capacity.
2. Use resize() to allocate the larger buffer when needed.
3. Construct the new element at data_ + len_ using placement new.
4. Increment len_ only after the new element has been constructed successfully.

The provided main() reads integers until EOF, appends them to the vector,
and prints its size, capacity, and elements.

You do NOT need to implement copy or move constructors/assignments.`,

    starterCode: `#include <iostream>
#include <new>
#include <utility>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    size_t size() const {
        return len_;
    }

    size_t capacity() const {
        return capacity_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }

    void push_back(const T& value) {
        // TODO:
        // 1. If full, grow capacity (0 -> 1, otherwise double it).
        // 2. Use resize() to grow the buffer.
        // 3. Placement-new construct the new element.
        // 4. Increment len_ after construction succeeds.
    }
};

int main() {
    vector<int> v;
    int x;

    while (cin >> x) {
        v.push_back(x);
    }

    cout << "size: " << v.size() << "\\n";
    cout << "capacity: " << v.capacity() << "\\n";

    for (size_t i = 0; i < v.size(); ++i) {
        cout << v[i] << " ";
    }

    cout << "\\n";
    return 0;
}
`,

    answer: `#include <iostream>
#include <new>
#include <utility>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    size_t size() const {
        return len_;
    }

    size_t capacity() const {
        return capacity_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }

    void push_back(const T& value) {
        if (len_ == capacity_) {
            size_t newCapacity =
                capacity_ == 0 ? 1 : capacity_ * 2;

            resize(newCapacity);
        }

        new (data_ + len_) T(value);
        ++len_;
    }
};

int main() {
    vector<int> v;
    int x;

    while (cin >> x) {
        v.push_back(x);
    }

    cout << "size: " << v.size() << "\\n";
    cout << "capacity: " << v.capacity() << "\\n";

    for (size_t i = 0; i < v.size(); ++i) {
        cout << v[i] << " ";
    }

    cout << "\\n";
    return 0;
}
`,

    testCases: [
      {
        input: "10 20 30 40 50",
        expectedOutput: "size: 5\\ncapacity: 8\\n10 20 30 40 50 ",
      },
      {
        input: "7",
        expectedOutput: "size: 1\\ncapacity: 1\\n7 ",
      },
      {
        input: "1 2",
        expectedOutput: "size: 2\\ncapacity: 2\\n1 2 ",
      },
      {
        input: "3 6 9 12",
        expectedOutput: "size: 4\\ncapacity: 4\\n3 6 9 12 ",
      },
    ],
  },
  {
    id: 12,
    title: "Implement Vector Copy Constructor",
    category: "Vector",
    difficulty: "Medium",
    tags: ["C++","Copy Constructor","Deep Copy","Exception Safety"],
    description: `Implement the copy constructor for a manually managed vector.

The default constructor, destructor, resize(), and push_back() are already implemented. Your task is only to implement:

    vector(const vector& other)

The copy constructor must perform a deep copy. The new vector must own its
own buffer and copy-construct each element from other. It must preserve the
source vector's size and capacity.

Exception-safety hint:
----------------------
Copy-constructing an element can throw. Use a try/catch block around the
loop that constructs elements.

Keep track of how many elements have been successfully constructed. If a
later construction throws:
1. Call the destructor for each element already constructed in the new buffer.
2. Release the new raw memory with ::operator delete().
3. Rethrow the original exception using throw;.

Remember: ::operator new() allocates raw memory only. It does not construct
objects. Placement new constructs each element individually.`,
    starterCode: `#include <iostream>
#include <new>
#include <utility>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }

    void push_back(const T& value) {
        if (len_ == capacity_) {
            size_t newCapacity =
                capacity_ == 0 ? 1 : capacity_ * 2;

            resize(newCapacity);
        }

        new (data_ + len_) T(value);
        ++len_;
    }

    // TODO: Implement the copy constructor.
    vector(const vector& other) {
    }

    size_t size() const {
        return len_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }
};

int main() {
    vector<int> original;
    original.push_back(10);
    original.push_back(20);
    original.push_back(30);

    vector<int> copy(original);

    original[0] = 999;

    cout << "Original: ";
    for (size_t i = 0; i < original.size(); ++i)
        cout << original[i] << " ";

    cout << "\\nIndependent copy: ";
    for (size_t i = 0; i < copy.size(); ++i)
        cout << copy[i] << " ";

    cout << "\\n";
    return 0;
}
`,
    answer: `#include <iostream>
#include <new>
#include <utility>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }

    void push_back(const T& value) {
        if (len_ == capacity_) {
            size_t newCapacity =
                capacity_ == 0 ? 1 : capacity_ * 2;

            resize(newCapacity);
        }

        new (data_ + len_) T(value);
        ++len_;
    }

    vector(const vector& other)
        : data_(nullptr), len_(0), capacity_(other.capacity_) {

        if (capacity_ == 0) {
            return;
        }

        data_ = static_cast<T*>(
            ::operator new(sizeof(T) * capacity_));

        try {
            for (; len_ < other.len_; ++len_) {
                new (data_ + len_) T(other.data_[len_]);
            }
        } catch (...) {
            // Destroy every element that was successfully constructed.
            for (size_t i = 0; i < len_; ++i) {
                data_[i].~T();
            }

            ::operator delete(data_);
            throw;
        }
    }

    size_t size() const {
        return len_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }
};

int main() {
    vector<int> original;
    original.push_back(10);
    original.push_back(20);
    original.push_back(30);

    vector<int> copy(original);

    original[0] = 999;

    cout << "Original: ";
    for (size_t i = 0; i < original.size(); ++i)
        cout << original[i] << " ";

    cout << "\\nIndependent copy: ";
    for (size_t i = 0; i < copy.size(); ++i)
        cout << copy[i] << " ";

    cout << "\\n";
    return 0;
}
`,
    testCases: [
      {
        input: "",
        expectedOutput:
          "Original: 999 20 30 \nIndependent copy: 10 20 30",
      },
    ],
  },
  {
    id: 15,
    title: "Implement Vector Copy Assignment",
    category: "Vector",
    difficulty: "Medium",
    tags: ["C++","Copy Assignment","Deep Copy","Exception Safety","Rule of 3"],
    description: `Implement the copy assignment operator for a manually managed vector.

The default constructor, destructor, resize(), and push_back() are already implemented. Your task is only to implement:

    vector& operator=(const vector& other)

The assignment operator must perform a deep copy and return *this.

Requirements:
1. Handle self-assignment (this == &other).
2. Allocate a new buffer with the source vector's capacity.
3. Copy-construct the source elements into the new buffer.
4. Only after all copies succeed, destroy the current elements and release
   the current buffer.
5. Take ownership of the new buffer and update size and capacity.

Exception-safety hint:
----------------------
Use try/catch around the element-copying loop and track the number of
successfully constructed elements.

If a copy throws:
1. Call the destructor for each element already constructed in the new buffer.
2. Release the new raw memory with ::operator delete().
3. Rethrow using throw;.

Do not destroy or overwrite the current vector until the new copy is complete.
This gives copy assignment the strong exception guarantee: on failure, the
left-hand side remains unchanged.`,
    starterCode: `#include <iostream>
#include <new>
#include <utility>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }

    void push_back(const T& value) {
        if (len_ == capacity_) {
            size_t newCapacity =
                capacity_ == 0 ? 1 : capacity_ * 2;

            resize(newCapacity);
        }

        new (data_ + len_) T(value);
        ++len_;
    }

    // TODO: Implement copy assignment.
    vector& operator=(const vector& other) {
        return *this;
    }

    size_t size() const {
        return len_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }
};

int main() {
    vector<int> original;
    original.push_back(10);
    original.push_back(20);
    original.push_back(30);

    vector<int> copy;
    copy.push_back(100);
    copy = original;

    original[0] = 999;

    cout << "Original: ";
    for (size_t i = 0; i < original.size(); ++i)
        cout << original[i] << " ";

    cout << "\\nIndependent copy: ";
    for (size_t i = 0; i < copy.size(); ++i)
        cout << copy[i] << " ";

    cout << "\\n";
    return 0;
}
`,
    answer: `#include <iostream>
#include <new>
#include <utility>
using namespace std;

template <typename T>
class vector {
    T* data_;
    size_t len_;
    size_t capacity_;

public:
    vector()
        : data_(nullptr), len_(0), capacity_(0) {}

    ~vector() {
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);
    }

    void resize(size_t newCapacity) {
        T* newData =
            static_cast<T*>(::operator new(sizeof(T) * newCapacity));

        size_t constructed = 0;

        try {
            for (; constructed < len_; ++constructed) {
                new (newData + constructed)
                    T(std::move(data_[constructed]));
            }
        } catch (...) {
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }

        ::operator delete(data_);

        data_ = newData;
        capacity_ = newCapacity;
    }

    void push_back(const T& value) {
        if (len_ == capacity_) {
            size_t newCapacity =
                capacity_ == 0 ? 1 : capacity_ * 2;

            resize(newCapacity);
        }

        new (data_ + len_) T(value);
        ++len_;
    }

    vector& operator=(const vector& other) {
        if (this == &other) {
            return *this;
        }

        T* newData = nullptr;
        if (other.capacity_ > 0) {
            newData = static_cast<T*>(
                ::operator new(sizeof(T) * other.capacity_));
        }

        size_t constructed = 0;

        try {
            for (; constructed < other.len_; ++constructed) {
                new (newData + constructed)
                    T(other.data_[constructed]);
            }
        } catch (...) {
            // Destroy every element that was successfully constructed.
            for (size_t i = 0; i < constructed; ++i) {
                newData[i].~T();
            }

            ::operator delete(newData);
            throw;
        }

        // Only replace the current contents after the copy succeeds.
        for (size_t i = 0; i < len_; ++i) {
            data_[i].~T();
        }
        ::operator delete(data_);

        data_ = newData;
        len_ = other.len_;
        capacity_ = other.capacity_;

        return *this;
    }

    size_t size() const {
        return len_;
    }

    T& operator[](size_t index) {
        return data_[index];
    }
};

int main() {
    vector<int> original;
    original.push_back(10);
    original.push_back(20);
    original.push_back(30);

    vector<int> copy;
    copy.push_back(100);
    copy = original;

    original[0] = 999;

    cout << "Original: ";
    for (size_t i = 0; i < original.size(); ++i)
        cout << original[i] << " ";

    cout << "\\nIndependent copy: ";
    for (size_t i = 0; i < copy.size(); ++i)
        cout << copy[i] << " ";

    cout << "\\n";
    return 0;
}
`,
    testCases: [
      {
        input: "",
        expectedOutput:
          "Original: 999 20 30 \nIndependent copy: 10 20 30",
      },
    ],
  },
  {
    id: 16,
    title: "Implement Vector Move Constructor",
    category: "Vector",
    difficulty: "Medium",
    tags: ["C++", "Move Constructor", "Move Semantics", "Resource Ownership"],
    description: "Implement the move constructor for a manually managed vector.\n\nImplement:\n    vector(vector&& other) noexcept\n\nRequirements:\n1. Transfer data_, len_, and capacity_ from other to the new vector.\n2. Reset other.data_ to nullptr.\n3. Reset other.len_ and other.capacity_ to 0.\n4. Do not allocate a new buffer or copy individual elements.\n\nThe moved-from vector must remain valid, destructible, and reusable. Its size\nshould be zero immediately after the move.",
    starterCode: "#include <iostream>\n#include <new>\n#include <utility>\nusing namespace std;\n\ntemplate <typename T>\nclass vector {\n    T* data_;\n    size_t len_;\n    size_t capacity_;\n\npublic:\n    vector() : data_(nullptr), len_(0), capacity_(0) {}\n\n    ~vector() {\n        for (size_t i = 0; i < len_; ++i) data_[i].~T();\n        ::operator delete(data_);\n    }\n\n    void push_back(const T& value) {\n        if (len_ == capacity_) {\n            size_t newCapacity = capacity_ == 0 ? 1 : capacity_ * 2;\n            T* newData = static_cast<T*>(::operator new(sizeof(T) * newCapacity));\n            for (size_t i = 0; i < len_; ++i) {\n                new (newData + i) T(std::move(data_[i]));\n                data_[i].~T();\n            }\n            ::operator delete(data_);\n            data_ = newData;\n            capacity_ = newCapacity;\n        }\n        new (data_ + len_) T(value);\n        ++len_;\n    }\n\n    size_t size() const { return len_; }\n    T& operator[](size_t index) { return data_[index]; }\n    // TODO: Implement the move constructor.\n    vector(vector&& other) noexcept {\n    }\n};\n\nint main() {\n    vector<int> original;\n    original.push_back(10);\n    original.push_back(20);\n    original.push_back(30);\n\n    vector<int> moved(std::move(original));\n\n    cout << \"Moved vector: \";\n    for (size_t i = 0; i < moved.size(); ++i) cout << moved[i] << \" \";\n    cout << \"\\nOriginal size after move: \" << original.size() << \"\\n\";\n\n    original.push_back(99);\n    cout << \"Reused original: \" << original[0] << \"\\n\";\n    return 0;\n}\n",
    answer: "#include <iostream>\n#include <new>\n#include <utility>\nusing namespace std;\n\ntemplate <typename T>\nclass vector {\n    T* data_;\n    size_t len_;\n    size_t capacity_;\n\npublic:\n    vector() : data_(nullptr), len_(0), capacity_(0) {}\n\n    ~vector() {\n        for (size_t i = 0; i < len_; ++i) data_[i].~T();\n        ::operator delete(data_);\n    }\n\n    void push_back(const T& value) {\n        if (len_ == capacity_) {\n            size_t newCapacity = capacity_ == 0 ? 1 : capacity_ * 2;\n            T* newData = static_cast<T*>(::operator new(sizeof(T) * newCapacity));\n            for (size_t i = 0; i < len_; ++i) {\n                new (newData + i) T(std::move(data_[i]));\n                data_[i].~T();\n            }\n            ::operator delete(data_);\n            data_ = newData;\n            capacity_ = newCapacity;\n        }\n        new (data_ + len_) T(value);\n        ++len_;\n    }\n\n    size_t size() const { return len_; }\n    T& operator[](size_t index) { return data_[index]; }\n    vector(vector&& other) noexcept\n        : data_(other.data_), len_(other.len_), capacity_(other.capacity_) {\n        other.data_ = nullptr;\n        other.len_ = 0;\n        other.capacity_ = 0;\n    }\n};\n\nint main() {\n    vector<int> original;\n    original.push_back(10);\n    original.push_back(20);\n    original.push_back(30);\n\n    vector<int> moved(std::move(original));\n\n    cout << \"Moved vector: \";\n    for (size_t i = 0; i < moved.size(); ++i) cout << moved[i] << \" \";\n    cout << \"\\nOriginal size after move: \" << original.size() << \"\\n\";\n\n    original.push_back(99);\n    cout << \"Reused original: \" << original[0] << \"\\n\";\n    return 0;\n}\n",
    testCases: [{ input: "", expectedOutput: "Moved vector: 10 20 30 \nOriginal size after move: 0\nReused original: 99" }],
  },
  {
    id: 17,
    title: "Implement Vector Move Assignment",
    category: "Vector",
    difficulty: "Medium",
    tags: ["C++", "Move Assignment", "Move Semantics", "Resource Ownership"],
    description: "Implement the move assignment operator for a manually managed vector.\n\nImplement:\n    vector& operator=(vector&& other) noexcept\n\nRequirements:\n1. Handle self-move-assignment (this == &other).\n2. Destroy the destination's currently constructed elements.\n3. Release the destination's current raw buffer.\n4. Transfer data_, len_, and capacity_ from other.\n5. Reset the source members to nullptr, 0, and 0.\n6. Return *this.\n\nThe moved-from source must remain valid and destructible, with size() == 0.\n\nUnlike copy assignment, move assignment does not allocate a new buffer or\ncopy elements. It transfers ownership of the existing allocation.",
    starterCode: "#include <iostream>\n#include <new>\n#include <utility>\nusing namespace std;\n\ntemplate <typename T>\nclass vector {\n    T* data_;\n    size_t len_;\n    size_t capacity_;\n\npublic:\n    vector() : data_(nullptr), len_(0), capacity_(0) {}\n\n    ~vector() {\n        for (size_t i = 0; i < len_; ++i) data_[i].~T();\n        ::operator delete(data_);\n    }\n\n    void push_back(const T& value) {\n        if (len_ == capacity_) {\n            size_t newCapacity = capacity_ == 0 ? 1 : capacity_ * 2;\n            T* newData = static_cast<T*>(::operator new(sizeof(T) * newCapacity));\n            for (size_t i = 0; i < len_; ++i) {\n                new (newData + i) T(std::move(data_[i]));\n                data_[i].~T();\n            }\n            ::operator delete(data_);\n            data_ = newData;\n            capacity_ = newCapacity;\n        }\n        new (data_ + len_) T(value);\n        ++len_;\n    }\n\n    size_t size() const { return len_; }\n    T& operator[](size_t index) { return data_[index]; }\n    // TODO: Implement move assignment.\n    vector& operator=(vector&& other) noexcept {\n        return *this;\n    }\n};\n\nint main() {\n    vector<int> source;\n    source.push_back(10);\n    source.push_back(20);\n    source.push_back(30);\n\n    vector<int> destination;\n    destination.push_back(100);\n    destination = std::move(source);\n\n    cout << \"Move-assigned vector: \";\n    for (size_t i = 0; i < destination.size(); ++i) cout << destination[i] << \" \";\n    cout << \"\\nSource size after move assignment: \" << source.size() << \"\\n\";\n\n    destination = std::move(destination);\n    cout << \"After self-move size: \" << destination.size() << \"\\n\";\n    return 0;\n}\n",
    answer: "#include <iostream>\n#include <new>\n#include <utility>\nusing namespace std;\n\ntemplate <typename T>\nclass vector {\n    T* data_;\n    size_t len_;\n    size_t capacity_;\n\npublic:\n    vector() : data_(nullptr), len_(0), capacity_(0) {}\n\n    ~vector() {\n        for (size_t i = 0; i < len_; ++i) data_[i].~T();\n        ::operator delete(data_);\n    }\n\n    void push_back(const T& value) {\n        if (len_ == capacity_) {\n            size_t newCapacity = capacity_ == 0 ? 1 : capacity_ * 2;\n            T* newData = static_cast<T*>(::operator new(sizeof(T) * newCapacity));\n            for (size_t i = 0; i < len_; ++i) {\n                new (newData + i) T(std::move(data_[i]));\n                data_[i].~T();\n            }\n            ::operator delete(data_);\n            data_ = newData;\n            capacity_ = newCapacity;\n        }\n        new (data_ + len_) T(value);\n        ++len_;\n    }\n\n    size_t size() const { return len_; }\n    T& operator[](size_t index) { return data_[index]; }\n    vector& operator=(vector&& other) noexcept {\n        if (this == &other) return *this;\n\n        for (size_t i = 0; i < len_; ++i) data_[i].~T();\n        ::operator delete(data_);\n\n        data_ = other.data_;\n        len_ = other.len_;\n        capacity_ = other.capacity_;\n\n        other.data_ = nullptr;\n        other.len_ = 0;\n        other.capacity_ = 0;\n\n        return *this;\n    }\n};\n\nint main() {\n    vector<int> source;\n    source.push_back(10);\n    source.push_back(20);\n    source.push_back(30);\n\n    vector<int> destination;\n    destination.push_back(100);\n    destination = std::move(source);\n\n    cout << \"Move-assigned vector: \";\n    for (size_t i = 0; i < destination.size(); ++i) cout << destination[i] << \" \";\n    cout << \"\\nSource size after move assignment: \" << source.size() << \"\\n\";\n\n    destination = std::move(destination);\n    cout << \"After self-move size: \" << destination.size() << \"\\n\";\n    return 0;\n}\n",
    testCases: [{ input: "", expectedOutput: "Move-assigned vector: 10 20 30 \nSource size after move assignment: 0\nAfter self-move size: 3" }],
  },
  {
    id: 18,
    title: "Implement a Bump Allocator",
    category: "Memory Management",
    difficulty: "Medium",
    tags: ["C++","Memory Allocator","Bump Allocation","Memory Alignment"],
    description: "Implement a simple bump allocator that manages a fixed-size memory buffer.\n\nThe allocator starts with an unused buffer. Each allocation reserves a contiguous\nregion by advancing an internal offset. Individual deallocation is not supported.\n\nImplement:\n1. A constructor that creates a buffer with the requested capacity.\n2. allocate(bytes, alignment), returning the starting offset of the allocation.\n3. reset(), making the entire buffer available again.\n\nRequirements:\n- Support power-of-two alignments (1, 2, 4, 8, ...).\n- Align each allocation's starting offset to the requested alignment.\n- Return size_t(-1) if bytes is zero, alignment is invalid, or the request\n  does not fit in the remaining buffer.\n- Do not change the current offset when an allocation fails.\n- reset() should make the next allocation start from offset 0.\n\nThe returned value is an offset into the managed buffer, not a real pointer.\nThis keeps the allocator's behavior easy to test.\n\nInput format:\nThe first line contains buffer capacity and number of commands.\nCommands:\nALLOC bytes alignment\nRESET\n\nFor ALLOC, print the returned offset, or -1 on failure.\nFor RESET, print RESET.",
    starterCode: "#include <iostream>\n#include <vector>\n#include <limits>\nusing namespace std;\n\nclass BumpAllocator {\n    vector<char> buffer_;\n    size_t offset_;\n\npublic:\n    BumpAllocator(size_t capacity)\n        : buffer_(capacity), offset_(0) {}\n\n    size_t allocate(size_t bytes, size_t alignment) {\n        // TODO:\n        // 1. Validate bytes and power-of-two alignment.\n        // 2. Round offset_ up to the requested alignment.\n        // 3. Check that the allocation fits in buffer_.\n        // 4. Advance offset_ and return the aligned offset.\n        // Return size_t(-1) if the allocation cannot be made.\n    }\n\n    void reset() {\n        // TODO: make the whole buffer available again.\n    }\n};\n\nint main() {\n    size_t capacity;\n    int q;\n    cin >> capacity >> q;\n\n    BumpAllocator allocator(capacity);\n\n    while (q--) {\n        string command;\n        cin >> command;\n\n        if (command == \"ALLOC\") {\n            size_t bytes, alignment;\n            cin >> bytes >> alignment;\n\n            size_t offset = allocator.allocate(bytes, alignment);\n            if (offset == size_t(-1))\n                cout << -1 << \"\\n\";\n            else\n                cout << offset << \"\\n\";\n        } else if (command == \"RESET\") {\n            allocator.reset();\n            cout << \"RESET\\n\";\n        }\n    }\n\n    return 0;\n}",
    answer: "#include <iostream>\n#include <vector>\n#include <limits>\nusing namespace std;\n\nclass BumpAllocator {\n    vector<char> buffer_;\n    size_t offset_;\n\npublic:\n    BumpAllocator(size_t capacity)\n        : buffer_(capacity), offset_(0) {}\n\n    size_t allocate(size_t bytes, size_t alignment) {\n        if (bytes == 0 || alignment == 0 ||\n            (alignment & (alignment - 1)) != 0) {\n            return size_t(-1);\n        }\n\n        size_t maxValue = numeric_limits<size_t>::max();\n        if (offset_ > maxValue - (alignment - 1))\n            return size_t(-1);\n\n        size_t alignedOffset =\n            (offset_ + alignment - 1) & ~(alignment - 1);\n\n        if (alignedOffset > buffer_.size() ||\n            bytes > buffer_.size() - alignedOffset) {\n            return size_t(-1);\n        }\n\n        offset_ = alignedOffset + bytes;\n        return alignedOffset;\n    }\n\n    void reset() {\n        offset_ = 0;\n    }\n};\n\nint main() {\n    size_t capacity;\n    int q;\n    cin >> capacity >> q;\n\n    BumpAllocator allocator(capacity);\n\n    while (q--) {\n        string command;\n        cin >> command;\n\n        if (command == \"ALLOC\") {\n            size_t bytes, alignment;\n            cin >> bytes >> alignment;\n\n            size_t offset = allocator.allocate(bytes, alignment);\n            if (offset == size_t(-1))\n                cout << -1 << \"\\n\";\n            else\n                cout << offset << \"\\n\";\n        } else if (command == \"RESET\") {\n            allocator.reset();\n            cout << \"RESET\\n\";\n        }\n    }\n\n    return 0;\n}",
    testCases: [
          {
                "input": "64 5\\nALLOC 5 1\\nALLOC 8 8\\nALLOC 4 4\\nRESET\\nALLOC 64 16",
                "expectedOutput": "0\\n8\\n16\\nRESET\\n0"
          },
          {
                "input": "16 4\\nALLOC 8 8\\nALLOC 8 8\\nALLOC 1 1\\nRESET",
                "expectedOutput": "0\\n8\\n-1\\nRESET"
          },
          {
                "input": "32 4\\nALLOC 3 3\\nALLOC 4 4\\nALLOC 0 1\\nALLOC 1 8",
                "expectedOutput": "-1\\n0\\n-1\\n8"
          },
          {
                "input": "8 2\\nALLOC 16 1\\nALLOC 4 2",
                "expectedOutput": "-1\\n0"
          }
    ],
  },
  {
    id: 19,
    title: "Implement a Free-List Allocator",
    category: "Memory Management",
    difficulty: "Medium",
    tags: ["C++","Memory Allocator","Free List","First Fit","Block Splitting"],
    description: "Extend the allocator to support variable-sized allocations and deallocations.\n\nUnlike a bump allocator, a free-list allocator can reuse memory that has been\nreleased. Represent the managed buffer as an ordered list of blocks. Each block\nstores its starting offset, size, and whether it is free.\n\nImplement:\n1. A constructor that starts with one free block covering the entire buffer.\n2. allocate(bytes) using the first-fit strategy.\n3. deallocate(offset), releasing the allocated block at that exact offset.\n\nAllocation requirements:\n- Search blocks from lowest offset to highest offset.\n- Use the first free block large enough for the request.\n- If the block is larger than requested, split it into an allocated block\n  followed by a free remainder.\n- Return the allocated block's starting offset, or -1 if no block fits.\n- A zero-byte allocation must fail.\n\nDeallocation requirements:\n- Only accept the exact starting offset of a currently allocated block.\n- Return false for an unknown offset or a block that is already free.\n- Mark the matching block as free.\n- Do not merge adjacent free blocks yet; that is Part C.\n\nInput format:\nThe first line contains buffer capacity and number of commands.\nCommands:\nALLOC bytes\nFREE offset\n\nFor ALLOC, print the offset, or -1 on failure.\nFor FREE, print FREED or INVALID.",
    starterCode: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass FreeListAllocator {\n    struct Block {\n        size_t offset;\n        size_t size;\n        bool free;\n    };\n\n    vector<Block> blocks_;\n\npublic:\n    FreeListAllocator(size_t capacity) {\n        // TODO: start with one free block covering the buffer.\n    }\n\n    size_t allocate(size_t bytes) {\n        // TODO:\n        // 1. Find the first free block large enough.\n        // 2. Mark the requested region as allocated.\n        // 3. If necessary, insert a free remainder after it.\n        // Return size_t(-1) if no block fits.\n    }\n\n    bool deallocate(size_t offset) {\n        // TODO:\n        // Find an allocated block with this exact starting offset.\n        // Mark it free and return true.\n        // Return false for invalid or already-freed offsets.\n    }\n};\n\nint main() {\n    size_t capacity;\n    int q;\n    cin >> capacity >> q;\n\n    FreeListAllocator allocator(capacity);\n\n    while (q--) {\n        string command;\n        cin >> command;\n\n        if (command == \"ALLOC\") {\n            size_t bytes;\n            cin >> bytes;\n\n            size_t offset = allocator.allocate(bytes);\n            if (offset == size_t(-1))\n                cout << -1 << \"\\n\";\n            else\n                cout << offset << \"\\n\";\n        } else if (command == \"FREE\") {\n            size_t offset;\n            cin >> offset;\n            cout << (allocator.deallocate(offset) ? \"FREED\" : \"INVALID\") << \"\\n\";\n        }\n    }\n\n    return 0;\n}",
    answer: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass FreeListAllocator {\n    struct Block {\n        size_t offset;\n        size_t size;\n        bool free;\n    };\n\n    vector<Block> blocks_;\n\npublic:\n    FreeListAllocator(size_t capacity) {\n        if (capacity > 0)\n            blocks_.push_back({0, capacity, true});\n    }\n\n    size_t allocate(size_t bytes) {\n        if (bytes == 0)\n            return size_t(-1);\n\n        for (size_t i = 0; i < blocks_.size(); ++i) {\n            if (!blocks_[i].free || blocks_[i].size < bytes)\n                continue;\n\n            size_t allocatedOffset = blocks_[i].offset;\n            size_t remaining = blocks_[i].size - bytes;\n\n            blocks_[i].size = bytes;\n            blocks_[i].free = false;\n\n            if (remaining > 0) {\n                blocks_.insert(blocks_.begin() + i + 1,\n                               {allocatedOffset + bytes, remaining, true});\n            }\n\n            return allocatedOffset;\n        }\n\n        return size_t(-1);\n    }\n\n    bool deallocate(size_t offset) {\n        for (Block& block : blocks_) {\n            if (block.offset == offset && !block.free) {\n                block.free = true;\n                return true;\n            }\n        }\n\n        return false;\n    }\n};\n\nint main() {\n    size_t capacity;\n    int q;\n    cin >> capacity >> q;\n\n    FreeListAllocator allocator(capacity);\n\n    while (q--) {\n        string command;\n        cin >> command;\n\n        if (command == \"ALLOC\") {\n            size_t bytes;\n            cin >> bytes;\n\n            size_t offset = allocator.allocate(bytes);\n            if (offset == size_t(-1))\n                cout << -1 << \"\\n\";\n            else\n                cout << offset << \"\\n\";\n        } else if (command == \"FREE\") {\n            size_t offset;\n            cin >> offset;\n            cout << (allocator.deallocate(offset) ? \"FREED\" : \"INVALID\") << \"\\n\";\n        }\n    }\n\n    return 0;\n}",
    testCases: [
          {
                "input": "32 7\\nALLOC 10\\nALLOC 8\\nFREE 0\\nALLOC 15\\nFREE 10\\nALLOC 18\\nALLOC 5",
                "expectedOutput": "0\\n10\\nFREED\\n-1\\nFREED\\n-1\\n0"
          },
          {
                "input": "16 5\\nALLOC 8\\nFREE 0\\nFREE 0\\nALLOC 16",
                "expectedOutput": "0\\nFREED\\nINVALID\\n-1"
          },
          {
                "input": "0 2\\nALLOC 1\\nFREE 0",
                "expectedOutput": "-1\\nINVALID"
          },
          {
                "input": "20 4\\nALLOC 5\\nALLOC 5\\nALLOC 10\\nFREE 5",
                "expectedOutput": "0\\n5\\n10\\nFREED"
          }
    ],
  },
  {
    id: 20,
    title: "Implement Free-List Coalescing",
    category: "Memory Management",
    difficulty: "Medium",
    tags: ["C++","Memory Allocator","Free List","Coalescing","Fragmentation"],
    description: "Improve the free-list allocator by merging adjacent free blocks.\n\nIn Part B, deallocated blocks are marked free, but neighboring free blocks remain\nseparate. This can prevent a large allocation from succeeding even when the\ntotal amount of free memory is sufficient.\n\nYour task is to implement deallocate(offset) so that after freeing a block,\nall adjacent free blocks are merged into one larger free block.\n\nRequirements:\n1. Find the allocated block with the exact starting offset.\n2. Return false if the offset is invalid or the block is already free.\n3. Mark the block as free.\n4. Merge it with adjacent free blocks.\n5. Preserve the order of blocks and their correct offsets and sizes.\n\nYou may scan the block list after freeing and repeatedly merge consecutive\nfree blocks. You do not need to implement best-fit allocation or alignment.\n\nInput format and commands are identical to Part B:\nALLOC bytes\nFREE offset\n\nFor ALLOC, print the offset, or -1 on failure.\nFor FREE, print FREED or INVALID.\n\nThe final test demonstrates why coalescing matters: two neighboring blocks\ncan satisfy a larger allocation after they are merged.",
    starterCode: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass FreeListAllocator {\n    struct Block {\n        size_t offset;\n        size_t size;\n        bool free;\n    };\n\n    vector<Block> blocks_;\n\npublic:\n    FreeListAllocator(size_t capacity) {\n        if (capacity > 0)\n            blocks_.push_back({0, capacity, true});\n    }\n\n    size_t allocate(size_t bytes) {\n        if (bytes == 0)\n            return size_t(-1);\n\n        for (size_t i = 0; i < blocks_.size(); ++i) {\n            if (!blocks_[i].free || blocks_[i].size < bytes)\n                continue;\n\n            size_t allocatedOffset = blocks_[i].offset;\n            size_t remaining = blocks_[i].size - bytes;\n\n            blocks_[i].size = bytes;\n            blocks_[i].free = false;\n\n            if (remaining > 0) {\n                blocks_.insert(blocks_.begin() + i + 1,\n                               {allocatedOffset + bytes, remaining, true});\n            }\n\n            return allocatedOffset;\n        }\n\n        return size_t(-1);\n    }\n\n    bool deallocate(size_t offset) {\n        // TODO:\n        // 1. Find the allocated block at this exact offset.\n        // 2. Mark it as free.\n        // 3. Merge consecutive free blocks.\n        // 4. Return true.\n        // Return false if the offset is invalid or already free.\n    }\n};\n\nint main() {\n    size_t capacity;\n    int q;\n    cin >> capacity >> q;\n\n    FreeListAllocator allocator(capacity);\n\n    while (q--) {\n        string command;\n        cin >> command;\n\n        if (command == \"ALLOC\") {\n            size_t bytes;\n            cin >> bytes;\n\n            size_t offset = allocator.allocate(bytes);\n            if (offset == size_t(-1))\n                cout << -1 << \"\\n\";\n            else\n                cout << offset << \"\\n\";\n        } else if (command == \"FREE\") {\n            size_t offset;\n            cin >> offset;\n            cout << (allocator.deallocate(offset) ? \"FREED\" : \"INVALID\") << \"\\n\";\n        }\n    }\n\n    return 0;\n}",
    answer: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nclass FreeListAllocator {\n    struct Block {\n        size_t offset;\n        size_t size;\n        bool free;\n    };\n\n    vector<Block> blocks_;\n\npublic:\n    FreeListAllocator(size_t capacity) {\n        if (capacity > 0)\n            blocks_.push_back({0, capacity, true});\n    }\n\n    size_t allocate(size_t bytes) {\n        if (bytes == 0)\n            return size_t(-1);\n\n        for (size_t i = 0; i < blocks_.size(); ++i) {\n            if (!blocks_[i].free || blocks_[i].size < bytes)\n                continue;\n\n            size_t allocatedOffset = blocks_[i].offset;\n            size_t remaining = blocks_[i].size - bytes;\n\n            blocks_[i].size = bytes;\n            blocks_[i].free = false;\n\n            if (remaining > 0) {\n                blocks_.insert(blocks_.begin() + i + 1,\n                               {allocatedOffset + bytes, remaining, true});\n            }\n\n            return allocatedOffset;\n        }\n\n        return size_t(-1);\n    }\n\n    bool deallocate(size_t offset) {\n        bool found = false;\n\n        for (Block& block : blocks_) {\n            if (block.offset == offset && !block.free) {\n                block.free = true;\n                found = true;\n                break;\n            }\n        }\n\n        if (!found)\n            return false;\n\n        for (size_t i = 0; i + 1 < blocks_.size();) {\n            if (blocks_[i].free && blocks_[i + 1].free) {\n                blocks_[i].size += blocks_[i + 1].size;\n                blocks_.erase(blocks_.begin() + i + 1);\n            } else {\n                ++i;\n            }\n        }\n\n        return true;\n    }\n};\n\nint main() {\n    size_t capacity;\n    int q;\n    cin >> capacity >> q;\n\n    FreeListAllocator allocator(capacity);\n\n    while (q--) {\n        string command;\n        cin >> command;\n\n        if (command == \"ALLOC\") {\n            size_t bytes;\n            cin >> bytes;\n\n            size_t offset = allocator.allocate(bytes);\n            if (offset == size_t(-1))\n                cout << -1 << \"\\n\";\n            else\n                cout << offset << \"\\n\";\n        } else if (command == \"FREE\") {\n            size_t offset;\n            cin >> offset;\n            cout << (allocator.deallocate(offset) ? \"FREED\" : \"INVALID\") << \"\\n\";\n        }\n    }\n\n    return 0;\n}",
    testCases: [
          {
                "input": "32 7\\nALLOC 10\\nALLOC 8\\nFREE 0\\nALLOC 15\\nFREE 10\\nALLOC 18\\nALLOC 5",
                "expectedOutput": "0\\n10\\nFREED\\n-1\\nFREED\\n0\\n18"
          },
          {
                "input": "16 5\\nALLOC 8\\nALLOC 8\\nFREE 0\\nFREE 8\\nALLOC 16",
                "expectedOutput": "0\\n8\\nFREED\\nFREED\\n0"
          },
          {
                "input": "20 6\\nALLOC 5\\nALLOC 5\\nALLOC 5\\nFREE 0\\nFREE 5\\nALLOC 10",
                "expectedOutput": "0\\n5\\n10\\nFREED\\nFREED\\n0"
          },
          {
                "input": "16 4\\nALLOC 8\\nFREE 0\\nFREE 0\\nALLOC 16",
                "expectedOutput": "0\\nFREED\\nINVALID\\n0"
          }
    ],
  },
  {
    id: 22,
    title: "Check Whether a Number Is a Power of Two",
    category: "Bitwise Operations",
    difficulty: "Easy",
    tags: ["C++", "Bitwise", "AND", "Power of Two"],
    description: `Given a non-negative integer n, print YES if it is a power of two. Otherwise, print NO.

A positive power of two has exactly one bit set in its binary representation:

1  = 0001
2  = 0010
4  = 0100
8  = 1000
16 = 10000

A useful bitwise trick is:
n & (n - 1)

For a positive power of two, this expression removes its only set bit and produces zero.

Important:
- Zero is NOT a power of two.
- Check n > 0 as well as the bitwise expression.

Example
-------
Input:
16

Output:
YES

Hint
----
The condition is:
n > 0 && (n & (n - 1)) == 0

Try tracing it with n = 8 and n = 10 in binary.`,
    starterCode: `#include <iostream>
using namespace std;

int main() {
    unsigned int n;
    cin >> n;

    // TODO: check whether n is positive and n & (n - 1) equals zero.
    // Print YES or NO.

    return 0;
}
`,
    answer: `#include <iostream>
using namespace std;

int main() {
    unsigned int n;
    cin >> n;

    if (n > 0 && (n & (n - 1)) == 0) {
        cout << "YES\\n";
    } else {
        cout << "NO\\n";
    }

    return 0;
}
`,
    testCases: [
      { input: "1", expectedOutput: "YES" },
      { input: "8", expectedOutput: "YES" },
      { input: "16", expectedOutput: "YES" },
      { input: "10", expectedOutput: "NO" },
      { input: "0", expectedOutput: "NO" },
    ],
  },
  {
    id: 23,
    title: "Check Whether the K-th Bit Is Set",
    category: "Bitwise Operations",
    difficulty: "Easy",
    tags: ["C++", "Bitwise", "Bit Mask", "Shift"],
    description: `Given a non-negative integer n and a bit position k, print 1 if bit k is set, or 0 otherwise.

Bit positions are zero-based: the rightmost bit is position 0.

For example, 10 in binary is 1010:
- Bit 0 is 0.
- Bit 1 is 1.
- Bit 2 is 0.
- Bit 3 is 1.

You can move bit k to the rightmost position using:
n >> k

Then use & 1 to keep only its last bit:
(n >> k) & 1

Input format:
Two integers n and k, where 0 <= k < 32.

Example
-------
Input:
10 3

Output:
1

Hint
----
The expression (n >> k) & 1 extracts the bit at position k.
The right shift moves that bit to position 0; AND with 1 removes all other bits.`,
    starterCode: `#include <iostream>
using namespace std;

int main() {
    unsigned int n;
    int k;
    cin >> n >> k;

    // TODO: extract bit k and print either 1 or 0.

    return 0;
}
`,
    answer: `#include <iostream>
using namespace std;

int main() {
    unsigned int n;
    int k;
    cin >> n >> k;

    cout << ((n >> k) & 1U) << "\\n";

    return 0;
}
`,
    testCases: [
      { input: "10 1", expectedOutput: "1" },
      { input: "10 3", expectedOutput: "1" },
      { input: "10 2", expectedOutput: "0" },
      { input: "0 0", expectedOutput: "0" },
      { input: "15 3", expectedOutput: "1" },
    ],
  },
  {
    id: 24,
    title: "Set, Clear, or Toggle a Bit",
    category: "Bitwise Operations",
    difficulty: "Medium",
    tags: ["C++", "Bitwise", "Bit Mask", "AND", "OR", "XOR", "NOT"],
    description: `Given an integer n, a bit position k, and an operation, modify bit k and print the resulting integer.

Supported operations:
- SET: change bit k to 1.
- CLEAR: change bit k to 0.
- TOGGLE: flip bit k (0 becomes 1, and 1 becomes 0).

Bit positions are zero-based, and 0 <= k < 32.

Useful bitwise expressions:
- Set: n | (1U << k)
- Clear: n & ~(1U << k)
- Toggle: n ^ (1U << k)

The expression (1U << k) creates a mask with only bit k set.

Example
-------
Input:
10 0 TOGGLE

Output:
11

Hint
----
First construct the mask:
unsigned int mask = 1U << k;

Then choose the appropriate operator:
- OR (|) sets a bit.
- AND with NOT (& ~) clears a bit.
- XOR (^) toggles a bit.`,
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    unsigned int n;
    int k;
    string operation;
    cin >> n >> k >> operation;

    // TODO: create a mask for bit k.
    // Apply SET, CLEAR, or TOGGLE and print the result.

    return 0;
}
`,
    answer: `#include <iostream>
#include <string>
using namespace std;

int main() {
    unsigned int n;
    int k;
    string operation;
    cin >> n >> k >> operation;

    unsigned int mask = 1U << k;

    if (operation == "SET") {
        n = n | mask;
    } else if (operation == "CLEAR") {
        n = n & ~mask;
    } else if (operation == "TOGGLE") {
        n = n ^ mask;
    }

    cout << n << "\\n";

    return 0;
}
`,
    testCases: [
      { input: "16 2 SET", expectedOutput: "20" },
      { input: "16 2 CLEAR", expectedOutput: "16" },
      { input: "16 2 TOGGLE", expectedOutput: "20" },
      { input: "10 1 CLEAR", expectedOutput: "8" },
      { input: "10 0 TOGGLE", expectedOutput: "11" },
    ],
  },
  {
    id: 25,
    title: "Align an Offset to a Power-of-Two Boundary",
    category: "Bitwise Operations",
    difficulty: "Medium",
    tags: ["C++", "Bitwise", "Alignment", "Memory Management", "Bit Mask"],
    description: `Given a memory offset and an alignment, round the offset up to the next address that is a multiple of alignment.

The alignment is guaranteed to be a positive power of two. The input values are small enough that the addition will not overflow.

For example, if offset = 10 and alignment = 8, the next multiple of 8 is 16.

The required expression is:
(offset + alignment - 1) & ~(alignment - 1)

How the bit mask works
----------------------
Break the expression into two parts:

1. offset + alignment - 1
   This moves an unaligned value past the next boundary before the lower bits are cleared. Using alignment - 1 (not alignment) keeps an already-aligned value unchanged.

2. ~(alignment - 1)
   For alignment = 8:
   alignment - 1 = 7  = 00000111
   ~(alignment - 1)  = 11111000

   The mask has zeroes in the lowest three bit positions. Bitwise AND clears those bits.

Step-by-step examples
---------------------
For offset = 10 and alignment = 8:

   offset + alignment - 1
 = 10 + 8 - 1
 = 17                 (00010001)

   ~(alignment - 1)
 = ~7                 (11111000)

   00010001
 & 11111000
 = 00010000           (16)

Input:
10 8

Output:
16

More examples:
- 16 aligned to 8 remains 16.
- 17 aligned to 8 becomes 24.
- 10 aligned to 4 becomes 12.

Hint
----
Implement the expression exactly, using parentheses to make the order clear:
(offset + alignment - 1) & ~(alignment - 1)

This bit-mask formula works because alignment is a power of two.`,
    starterCode: `#include <iostream>
using namespace std;

int main() {
    size_t offset, alignment;
    cin >> offset >> alignment;

    // TODO: round offset up to the next multiple of alignment
    // using the bitwise alignment formula.

    return 0;
}
`,
    answer: `#include <iostream>
using namespace std;

int main() {
    size_t offset, alignment;
    cin >> offset >> alignment;

    size_t alignedOffset =
        (offset + alignment - 1) & ~(alignment - 1);

    cout << alignedOffset << "\\n";

    return 0;
}
`,
    testCases: [
      { input: "10 8", expectedOutput: "16" },
      { input: "16 8", expectedOutput: "16" },
      { input: "17 8", expectedOutput: "24" },
      { input: "20 8", expectedOutput: "24" },
      { input: "10 4", expectedOutput: "12" },
    ],
  },
  {
    id: 26,
    title: "Implement a Basic String",
    category: "Strings",
    difficulty: "Medium",
    tags: ["C++", "String", "Dynamic Memory", "RAII"],
    description: `Implement a small string class that owns a null-terminated character buffer.

Your class must support:
1. Constructing an empty string.
2. Constructing from a const char*.
3. Destroying the owned buffer.
4. size() returning the number of characters, excluding the null terminator.
5. c_str() returning the null-terminated character buffer.

Allocate size + 1 characters and always store the null terminator at data_[size_].
An empty string must still have a valid c_str() pointing to "\\0".

Input is one line of text. Print its length and then the stored string.

You do not need to implement copy or move operations in this question.`,
    starterCode: `#include <iostream>
#include <cstring>
using namespace std;

class String {
    char* data_;
    size_t size_;

public:
    String() {
        // TODO: create an empty null-terminated string.
    }

    String(const char* text) {
        // TODO:
        // 1. Calculate the input length.
        // 2. Allocate length + 1 characters.
        // 3. Copy the characters, including the null terminator.
    }

    ~String() {
        // TODO: release the owned character buffer.
    }

    size_t size() const {
        // TODO
    }

    const char* c_str() const {
        // TODO
    }
};

int main() {
    string input;
    getline(cin, input);

    String value(input.c_str());

    cout << value.size() << "\n";
    cout << value.c_str() << "\n";
    return 0;
}
`,
    answer: `#include <iostream>
#include <cstring>
using namespace std;

class String {
    char* data_;
    size_t size_;

public:
    String()
        : data_(new char[1]{'\\0'}), size_(0) {}

    String(const char* text)
        : size_(strlen(text)) {
        data_ = new char[size_ + 1];
        memcpy(data_, text, size_ + 1);
    }

    ~String() {
        delete[] data_;
    }

    size_t size() const {
        return size_;
    }

    const char* c_str() const {
        return data_;
    }
};

int main() {
    string input;
    getline(cin, input);

    String value(input.c_str());

    cout << value.size() << "\n";
    cout << value.c_str() << "\n";
    return 0;
}
`,
    testCases: [
      { input: "hello", expectedOutput: "5\nhello" },
      { input: "low latency", expectedOutput: "11\nlow latency" },
      { input: "a", expectedOutput: "1\na" },
      { input: "", expectedOutput: "0\n" },
    ],
  },
  {
    id: 27,
    title: "Implement String Copy and Move Semantics",
    category: "Strings",
    difficulty: "Hard",
    tags: ["C++", "String", "Copy Constructor", "Copy Assignment", "Move Semantics"],
    description: `Extend the String class with correct copy and move operations.

Implement:
1. Copy constructor: allocate a separate buffer and copy the characters.
2. Copy assignment: handle self-assignment and replace the current contents safely.
3. Move constructor: take ownership of the source buffer without copying.
4. Move assignment: release the current buffer, take ownership, and handle self-move assignment.

After a move, leave the source in a valid empty state:
- data_ should be nullptr.
- size_ should be 0.
- c_str() should return an empty string when data_ is nullptr.

The test program creates copies and moves strings, then prints their contents and sizes.`,
    starterCode: `#include <iostream>
#include <cstring>
#include <utility>
using namespace std;

class String {
    char* data_;
    size_t size_;

public:
    String(const char* text)
        : size_(strlen(text)) {
        data_ = new char[size_ + 1];
        memcpy(data_, text, size_ + 1);
    }

    String()
        : data_(nullptr), size_(0) {}

    ~String() {
        delete[] data_;
    }

    String(const String& other) {
        // TODO: deep copy the character buffer.
    }

    String& operator=(const String& other) {
        // TODO: handle self-assignment and copy the buffer.
    }

    String(String&& other) {
        // TODO: take ownership and leave other empty.
    }

    String& operator=(String&& other) {
        // TODO: release current storage, take ownership,
        // and handle self-move assignment.
    }

    size_t size() const {
        return size_;
    }

    const char* c_str() const {
        return data_ ? data_ : "";
    }
};

int main() {
    string input;
    getline(cin, input);

    String original(input.c_str());
    String copied(original);

    String copyAssigned;
    copyAssigned = original;

    String moved(std::move(original));

    String moveAssigned;
    moveAssigned = std::move(copyAssigned);

    cout << copied.c_str() << " " << copied.size() << "\n";
    cout << moved.c_str() << " " << moved.size() << "\n";
    cout << moveAssigned.c_str() << " " << moveAssigned.size() << "\n";
    cout << original.size() << " " << copyAssigned.size() << "\n";
    return 0;
}
`,
    answer: `#include <iostream>
#include <cstring>
#include <utility>
using namespace std;

class String {
    char* data_;
    size_t size_;

public:
    String(const char* text)
        : size_(strlen(text)) {
        data_ = new char[size_ + 1];
        memcpy(data_, text, size_ + 1);
    }

    String()
        : data_(nullptr), size_(0) {}

    ~String() {
        delete[] data_;
    }

    String(const String& other)
        : size_(other.size_) {
        if (size_ == 0) {
            data_ = nullptr;
            return;
        }

        data_ = new char[size_ + 1];
        memcpy(data_, other.data_, size_ + 1);
    }

    String& operator=(const String& other) {
        if (this == &other)
            return *this;

        char* newData = nullptr;
        if (other.size_ > 0) {
            newData = new char[other.size_ + 1];
            memcpy(newData, other.data_, other.size_ + 1);
        }

        delete[] data_;
        data_ = newData;
        size_ = other.size_;
        return *this;
    }

    String(String&& other) noexcept
        : data_(other.data_), size_(other.size_) {
        other.data_ = nullptr;
        other.size_ = 0;
    }

    String& operator=(String&& other) noexcept {
        if (this == &other)
            return *this;

        delete[] data_;
        data_ = other.data_;
        size_ = other.size_;

        other.data_ = nullptr;
        other.size_ = 0;
        return *this;
    }

    size_t size() const {
        return size_;
    }

    const char* c_str() const {
        return data_ ? data_ : "";
    }
};

int main() {
    string input;
    getline(cin, input);

    String original(input.c_str());
    String copied(original);

    String copyAssigned;
    copyAssigned = original;

    String moved(std::move(original));

    String moveAssigned;
    moveAssigned = std::move(copyAssigned);

    cout << copied.c_str() << " " << copied.size() << "\n";
    cout << moved.c_str() << " " << moved.size() << "\n";
    cout << moveAssigned.c_str() << " " << moveAssigned.size() << "\n";
    cout << original.size() << " " << copyAssigned.size() << "\n";
    return 0;
}
`,
    testCases: [
      { input: "hello", expectedOutput: "hello 5\nhello 5\nhello 5\n0 0" },
      { input: "low latency", expectedOutput: "low latency 11\nlow latency 11\nlow latency 11\n0 0" },
      { input: "x", expectedOutput: "x 1\nx 1\nx 1\n0 0" },
    ],
  },
  {
    id: 28,
    title: "Implement a Basic Optional",
    category: "Optional",
    difficulty: "Medium",
    tags: ["C++", "std::optional", "Placement New", "Object Lifetime", "RAII"],
    description: `Implement a simplified Optional<T> that can either contain a live T object or be empty.

Store the object in manually managed, correctly aligned storage. Do not allocate with new T or keep a T member that is always constructed.

Implement:
1. A default constructor that starts empty.
2. has_value() to report whether a T object exists.
3. value() to return the contained object, throwing std::runtime_error if empty.
4. reset() to destroy the contained object and become empty.
5. emplace(value) to construct a T in the storage, replacing any existing value.
6. A destructor that destroys the value only when engaged.

Use placement new to construct T and explicitly call its destructor.
Set the engaged flag only after construction succeeds.

Commands:
SET x, EMPLACE x, RESET, HAS, VALUE

VALUE prints the contained integer, or NONE when empty.`,
    starterCode: `#include <iostream>
#include <new>
#include <stdexcept>
#include <string>
using namespace std;

template <typename T>
class Optional {
    alignas(T) unsigned char storage_[sizeof(T)];
    bool engaged_ = false;

    T* ptr() {
        // TODO: reinterpret storage_ as a T pointer.
    }

public:
    Optional() = default;

    ~Optional() {
        // TODO: destroy the object only if one is stored.
    }

    bool has_value() const {
        // TODO
    }

    T& value() {
        // TODO: throw runtime_error if empty.
    }

    void reset() {
        // TODO: destroy the object and mark the optional empty.
    }

    template <typename... Args>
    T& emplace(Args&&... args) {
        // TODO:
        // 1. Destroy the old value if present.
        // 2. Construct T in storage_ using placement new.
        // 3. Mark the optional engaged only after construction succeeds.
    }
};

int main() {
    Optional<int> value;
    int q;
    cin >> q;

    while (q--) {
        string command;
        cin >> command;

        if (command == "SET" || command == "EMPLACE") {
            int x;
            cin >> x;
            value.emplace(x);
        } else if (command == "RESET") {
            value.reset();
        } else if (command == "HAS") {
            cout << (value.has_value() ? "YES" : "NO") << "\n";
        } else if (command == "VALUE") {
            if (value.has_value())
                cout << value.value() << "\n";
            else
                cout << "NONE\n";
        }
    }
    return 0;
}
`,
    answer: `#include <iostream>
#include <new>
#include <stdexcept>
#include <string>
#include <utility>
using namespace std;

template <typename T>
class Optional {
    alignas(T) unsigned char storage_[sizeof(T)];
    bool engaged_ = false;

    T* ptr() {
        return std::launder(reinterpret_cast<T*>(storage_));
    }

public:
    Optional() = default;

    ~Optional() {
        reset();
    }

    bool has_value() const {
        return engaged_;
    }

    T& value() {
        if (!engaged_)
            throw runtime_error("Optional is empty");
        return *ptr();
    }

    void reset() {
        if (engaged_) {
            ptr()->~T();
            engaged_ = false;
        }
    }

    template <typename... Args>
    T& emplace(Args&&... args) {
        reset();
        T* result = new (storage_) T(std::forward<Args>(args)...);
        engaged_ = true;
        return *result;
    }
};

int main() {
    Optional<int> value;
    int q;
    cin >> q;

    while (q--) {
        string command;
        cin >> command;

        if (command == "SET" || command == "EMPLACE") {
            int x;
            cin >> x;
            value.emplace(x);
        } else if (command == "RESET") {
            value.reset();
        } else if (command == "HAS") {
            cout << (value.has_value() ? "YES" : "NO") << "\n";
        } else if (command == "VALUE") {
            if (value.has_value())
                cout << value.value() << "\n";
            else
                cout << "NONE\n";
        }
    }
    return 0;
}
`,
    testCases: [
      { input: "5\nHAS\nVALUE\nSET 42\nHAS\nVALUE", expectedOutput: "NO\nNONE\nYES\n42" },
      { input: "7\nSET 10\nVALUE\nEMPLACE 20\nVALUE\nRESET\nHAS\nVALUE", expectedOutput: "10\n20\nNO\nNONE" },
      { input: "4\nSET -5\nRESET\nSET 0\nVALUE", expectedOutput: "0" },
    ],
  },
  {
    id: 29,
    title: "Implement Optional Copy and Move Semantics",
    category: "Optional",
    difficulty: "Hard",
    tags: ["C++", "std::optional", "Copy Constructor", "Move Constructor", "Object Lifetime"],
    description: `Extend Optional<T> with copy and move constructors and assignment operators.

Implement:
1. Copy constructor: copy-construct a value only if the source is engaged.
2. Copy assignment: handle self-assignment and correctly handle both engaged and empty states.
3. Move constructor: move-construct the contained value if the source is engaged.
4. Move assignment: handle self-move and both engaged and empty states.
5. Keep the source optional engaged after moving, just like std::optional. Its contained T is moved-from, but the optional still has a value.

Use placement new for construction and explicitly destroy any existing object when replacing or resetting it.

The test uses int so the moved value is deterministic. The important detail is that the source Optional remains engaged after the move.`,
    starterCode: `#include <iostream>
#include <new>
#include <string>
#include <utility>
using namespace std;

template <typename T>
class Optional {
    alignas(T) unsigned char storage_[sizeof(T)];
    bool engaged_ = false;

    T* ptr() { return std::launder(reinterpret_cast<T*>(storage_)); }

public:
    Optional() = default;

    ~Optional() {
        reset();
    }

    void reset() {
        if (engaged_) {
            ptr()->~T();
            engaged_ = false;
        }
    }

    template <typename... Args>
    T& emplace(Args&&... args) {
        reset();
        T* result = new (storage_) T(std::forward<Args>(args)...);
        engaged_ = true;
        return *result;
    }

    bool has_value() const { return engaged_; }
    T& value() { return *ptr(); }

    Optional(const Optional& other) {
        // TODO: copy-construct only when other is engaged.
    }

    Optional& operator=(const Optional& other) {
        // TODO: handle self-assignment and both engagement states.
    }

    Optional(Optional&& other) {
        // TODO: move-construct if other is engaged.
        // Do not reset other: std::optional stays engaged after a move.
    }

    Optional& operator=(Optional&& other) {
        // TODO: handle self-move and both engagement states.
    }
};

int main() {
    int number;
    cin >> number;

    Optional<int> original;
    original.emplace(number);

    Optional<int> copied(original);
    Optional<int> copyAssigned;
    copyAssigned = original;

    Optional<int> moved(std::move(original));

    Optional<int> moveAssigned;
    moveAssigned = std::move(copyAssigned);

    cout << copied.value() << "\n";
    cout << moved.has_value() << " " << moved.value() << "\n";
    cout << moveAssigned.value() << "\n";
    cout << original.has_value() << " " << original.value() << "\n";
    cout << copyAssigned.has_value() << " " << copyAssigned.value() << "\n";
    return 0;
}
`,
    answer: `#include <iostream>
#include <new>
#include <string>
#include <utility>
using namespace std;

template <typename T>
class Optional {
    alignas(T) unsigned char storage_[sizeof(T)];
    bool engaged_ = false;

    T* ptr() { return std::launder(reinterpret_cast<T*>(storage_)); }

public:
    Optional() = default;

    ~Optional() {
        reset();
    }

    void reset() {
        if (engaged_) {
            ptr()->~T();
            engaged_ = false;
        }
    }

    template <typename... Args>
    T& emplace(Args&&... args) {
        reset();
        T* result = new (storage_) T(std::forward<Args>(args)...);
        engaged_ = true;
        return *result;
    }

    bool has_value() const { return engaged_; }
    T& value() { return *ptr(); }

    Optional(const Optional& other) {
        if (other.engaged_)
            emplace(*other.ptr());
    }

    Optional& operator=(const Optional& other) {
        if (this == &other)
            return *this;

        if (other.engaged_)
            emplace(*other.ptr());
        else
            reset();

        return *this;
    }

    Optional(Optional&& other)  {
        if (other.engaged_)
            emplace(std::move(*other.ptr()));
    }

    Optional& operator=(Optional&& other)  {
        if (this == &other)
            return *this;

        if (other.engaged_)
            emplace(std::move(*other.ptr()));
        else
            reset();

        return *this;
    }
};

int main() {
    int number;
    cin >> number;

    Optional<int> original;
    original.emplace(number);

    Optional<int> copied(original);
    Optional<int> copyAssigned;
    copyAssigned = original;

    Optional<int> moved(std::move(original));

    Optional<int> moveAssigned;
    moveAssigned = std::move(copyAssigned);

    cout << copied.value() << "\n";
    cout << moved.has_value() << " " << moved.value() << "\n";
    cout << moveAssigned.value() << "\n";
    cout << original.has_value() << " " << original.value() << "\n";
    cout << copyAssigned.has_value() << " " << copyAssigned.value() << "\n";
    return 0;
}
`,
    testCases: [
      { input: "42", expectedOutput: "42\n1 42\n42\n1 42\n1 42" },
      { input: "-7", expectedOutput: "-7\n1 -7\n-7\n1 -7\n1 -7" },
    ],
  },

  {
    id: 30,
    title: "Inheritance and Runtime Polymorphism",
    category: "Systems Programming",
    difficulty: "Medium",
    tags: ["C++", "Inheritance", "Virtual Functions", "Upcasting", "Downcasting"],
    description: `Implement a base class and a derived class to explore inheritance and runtime polymorphism.

The Base class provides:
- describe(), which must be virtual.
- type(), which is non-virtual.
- A virtual destructor.

The Derived class:
- Inherits publicly from Base.
- Overrides describe().
- Hides type() with its own implementation.
- Adds derivedOnly(), which is available only on Derived objects.

Your task is to complete the TODOs and observe the calls made through different pointer types.

In main():
1. Allocate a Derived object and store its address in a Base* (upcasting).
2. Call describe() and type() through the Base*.
3. Downcast the Base* using dynamic_cast<Derived*>.
4. If the cast succeeds, call describe(), type(), and derivedOnly() through Derived*.
5. Delete the object through the Base*.

Important:
- A Base* can only directly access members declared in Base, even when it points to a Derived object.
- A virtual call uses the object's runtime type. A non-virtual call is selected using the pointer's static type.
- dynamic_cast safely checks whether a polymorphic base pointer refers to the requested derived type. It returns nullptr if the cast fails.
- A virtual destructor ensures the derived destructor runs when deleting through a Base*.

Input:
A single integer value stored by Derived.

Output:
Print the results of the calls in the order shown in main().`,
    starterCode: `#include <iostream>
using namespace std;

// TODO: Define Base.
// - Declare describe() as a public virtual const member function.
// - Declare type() as a public non-virtual const member function.
// - Declare a virtual destructor.

// TODO: Define Derived with public inheritance from Base.
// - Add a private int member named value_.
// - Add a public constructor that initializes value_.
// - Override describe().
// - Hide type() with a derived implementation.
// - Add derivedOnly() to print value_.
// - Add a destructor.

// Tip: Write the class declarations and function definitions yourself.
// Pay attention to the syntax for ": public Base", "virtual", "override",
// and the virtual destructor.

int main() {
    int value;
    cin >> value;

    // Upcast: a Derived* can be stored as a Base*.
    Base* base = new Derived(value);

    // TODO: call describe() and type() through base.

    // Downcast: check whether base points to a Derived object.
    Derived* derived = dynamic_cast<Derived*>(base);

    if (derived != nullptr) {
        // TODO: call describe(), type(), and derivedOnly() through derived.
    }

    cout << "End of main" << "\\n";
    delete base;
    return 0;
}
`,
    answer: `#include <iostream>
using namespace std;

class Base {
public:
    virtual void describe() const {
        cout << "Base" << "\\n";
    }

    void type() const {
        cout << "Base type" << "\\n";
    }

    virtual ~Base() {
        cout << "Base destructor" << "\\n";
    }
};

class Derived : public Base {
    int value_;

public:
    Derived(int value) : value_(value) {}

    void describe() const override {
        cout << "Derived" << "\\n";
    }

    void type() const {
        cout << "Derived type" << "\\n";
    }

    void derivedOnly() const {
        cout << "Value: " << value_ << "\\n";
    }

    ~Derived() override {
        cout << "Derived destructor" << "\\n";
    }
};

int main() {
    int value;
    cin >> value;

    Base* base = new Derived(value);

    base->describe();
    base->type();

    Derived* derived = dynamic_cast<Derived*>(base);

    if (derived != nullptr) {
        derived->describe();
        derived->type();
        derived->derivedOnly();
    }

    cout << "End of main" << "\\n";
    delete base;
    return 0;
}
`,
    testCases: [
      { input: "42", expectedOutput: ["Derived", "Base type", "Derived", "Derived type", "Value: 42", "End of main", "Derived destructor", "Base destructor"].join("\n") },
      { input: "-7", expectedOutput: ["Derived", "Base type", "Derived", "Derived type", "Value: -7", "End of main", "Derived destructor", "Base destructor"].join("\n") },
    ],
  },
  {
    id: 31,
    title: "CRTP: Static Polymorphism",
    category: "Systems Programming",
    difficulty: "Medium",
    tags: ["C++", "Templates", "CRTP", "Static Polymorphism"],
    description: `Implement the Curiously Recurring Template Pattern (CRTP) to achieve static polymorphism.

The base class is templated on its derived class:

    template <typename Derived>
    class Shape

Circle and Square inherit from Shape<Circle> and Shape<Square>, respectively.

Your task is to:
1. Implement Shape::draw() so it calls drawImpl() on the derived object.
2. Implement drawImpl() in Circle and Square.
3. Keep draw() as the common interface used by main().

The key CRTP expression is a static_cast from the base subobject to its derived type. This lets the base class call a function supplied by the derived class without virtual functions.

Notice:
- There is no virtual keyword or runtime virtual dispatch.
- The derived type is known at compile time through the template argument.
- Each Shape<Derived> is a different class type.

Input:
None.

Output:
Print the shape name for Circle, followed by Square.`,
    starterCode: `#include <iostream>
using namespace std;

// TODO: Define the CRTP base class Shape.
// - Make it a class template parameterized by Derived.
// - Add a public draw() const member function.
// - In draw(), cast this to const Derived* and call drawImpl().

// TODO: Define Circle and Square.
// - Circle should publicly inherit from Shape<Circle>.
// - Square should publicly inherit from Shape<Square>.
// - Each class should implement a public const drawImpl() function.
// - Print "Circle" or "Square" respectively.

// Tip: The derived class appears as the template argument in its own base.

int main() {
    Circle circle;
    Square square;

    // Use the same draw() interface for both derived types.
    circle.draw();
    square.draw();

    return 0;
}
`,
    answer: `#include <iostream>
using namespace std;

template <typename Derived>
class Shape {
public:
    void draw() const {
        static_cast<const Derived*>(this)->drawImpl();
    }
};

class Circle : public Shape<Circle> {
public:
    void drawImpl() const {
        cout << "Circle" << "\\n";
    }
};

class Square : public Shape<Square> {
public:
    void drawImpl() const {
        cout << "Square" << "\\n";
    }
};

int main() {
    Circle circle;
    Square square;

    circle.draw();
    square.draw();

    return 0;
}
`,
    testCases: [
      { input: "", expectedOutput: ["Circle", "Square"].join("\n") },
    ],
  },
];

export function getProblem(id: number): Problem | undefined {
  return questions.find((q) => q.id === id);
}
