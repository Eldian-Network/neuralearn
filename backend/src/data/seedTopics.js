// Curated B.Tech / CS / AI & ML / Engineering Knowledge Base (212 Seeded Topics)
const seedTopics = [
  {
    "slug": "deadlock-operating-systems",
    "title": "Deadlock in Operating Systems",
    "subject": "Operating Systems",
    "keywords": [
      "deadlock",
      "os",
      "operating system",
      "circular wait",
      "coffman",
      "banker",
      "resource allocation",
      "starvation",
      "mutual exclusion"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Deadlock Explained with a Real-World Example",
        "channel": "Gate Smashers",
        "duration": "11:42",
        "url": "https://www.youtube.com/results?search_query=deadlock+in+operating+system+explained+example",
        "relevanceScore": 0.98
      },
      {
        "title": "Banker's Algorithm & Deadlock Avoidance Step-by-Step",
        "channel": "Neso Academy",
        "duration": "14:20",
        "url": "https://www.youtube.com/results?search_query=bankers+algorithm+deadlock+avoidance+neso+academy",
        "relevanceScore": 0.94
      }
    ],
    "summary": {
      "headline": "Deadlock in 3 Key Points",
      "bullets": [
        "Two or more processes block forever because each holds a resource another needs.",
        "Occurs only when all four Coffman conditions hold: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.",
        "Handled via Prevention (break one condition), Avoidance (Banker’s Algorithm), Detection & Recovery, or Ostrich approach."
      ],
      "examTip": "Always list all 4 Coffman conditions and draw a Resource Allocation Graph (RAG) cycle for full marks."
    },
    "explanation": {
      "overview": "A deadlock is a permanent blocking state in multitasking operating systems where a set of processes are stuck waiting for resources held by other processes in the same set.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Identify Resource Ownership",
          "detail": "Process P1 holds Resource R1 and requests R2, while Process P2 holds Resource R2 and requests R1."
        },
        {
          "stepNumber": 2,
          "title": "Verify the Four Coffman Conditions",
          "detail": "Check Mutual Exclusion (non-shareable resource), Hold & Wait, No Preemption (cannot forcefully take resource), and Circular Wait."
        },
        {
          "stepNumber": 3,
          "title": "Detect with Wait-For / Resource Allocation Graph",
          "detail": "Draw edges from resources to holding processes and from waiting processes to requested resources. A cycle in a single-instance RAG guarantees deadlock."
        },
        {
          "stepNumber": 4,
          "title": "Prevent or Avoid Deadlock",
          "detail": "Enforce strict resource ordering to break circular wait, or use Banker’s Algorithm to keep the system in a safe execution sequence."
        }
      ],
      "example": "Traffic gridlock at a four-way intersection: each car occupies one lane and waits for the car ahead to move, so nobody can advance.",
      "keyTakeaways": [
        "Breaking even one Coffman condition prevents deadlock completely.",
        "Deadlock is different from starvation (indefinite postponement due to scheduling priority)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cpu-scheduling-algorithms",
    "title": "CPU Scheduling Algorithms",
    "subject": "Operating Systems",
    "keywords": [
      "cpu scheduling",
      "fcfs",
      "sjf",
      "round robin",
      "priority scheduling",
      "turnaround time",
      "waiting time",
      "gantt chart",
      "preemptive"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "FCFS, SJF, Priority & Round Robin Scheduling Compared",
        "channel": "Neso Academy",
        "duration": "16:10",
        "url": "https://www.youtube.com/results?search_query=cpu+scheduling+algorithms+fcfs+sjf+round+robin",
        "relevanceScore": 0.97
      }
    ],
    "summary": {
      "headline": "CPU Scheduling Essentials",
      "bullets": [
        "Decides which ready process gets the CPU next to maximize utilization and throughput.",
        "Core algorithms: FCFS (simple, convoy effect), SJF/SRTF (optimal avg wait time), Priority (risk of starvation), and Round Robin (fair time quantum).",
        "Key metrics: Turnaround Time (CT - AT) and Waiting Time (TAT - BT)."
      ],
      "examTip": "Draw a neat Gantt chart first, then compute Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT)."
    },
    "explanation": {
      "overview": "CPU scheduling allocates processor time among competing processes in the ready queue so the CPU stays busy and users get responsive performance.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Separate Preemptive vs Non-Preemptive",
          "detail": "Non-preemptive runs a process until completion or I/O wait; preemptive can interrupt a running process when a higher-priority job arrives or quantum expires."
        },
        {
          "stepNumber": 2,
          "title": "Construct the Gantt Chart",
          "detail": "Track arrival times and burst times on a timeline according to the chosen scheduling rule."
        },
        {
          "stepNumber": 3,
          "title": "Compute Scheduling Metrics",
          "detail": "Calculate Turnaround Time = Completion Time - Arrival Time, and Waiting Time = Turnaround Time - Burst Time."
        },
        {
          "stepNumber": 4,
          "title": "Compare Trade-Offs",
          "detail": "Use Round Robin for interactive time-sharing systems and aging to cure starvation in priority scheduling."
        }
      ],
      "example": "With Round Robin (quantum = 2ms) and three processes of burst 4ms each, each process gets 2ms slices in turn so none waits until another finishes completely.",
      "keyTakeaways": [
        "SJF minimizes average waiting time but requires predicting future CPU burst length.",
        "Aging gradually boosts priority of waiting processes to prevent starvation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "paging-virtual-memory",
    "title": "Paging and Virtual Memory",
    "subject": "Operating Systems",
    "keywords": [
      "paging",
      "virtual memory",
      "page fault",
      "page table",
      "tlb",
      "thrashing",
      "lru",
      "demand paging",
      "frames"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Paging, Page Table & TLB Explained Visually",
        "channel": "Gate Smashers",
        "duration": "13:28",
        "url": "https://www.youtube.com/results?search_query=paging+virtual+memory+page+table+tlb+explained",
        "relevanceScore": 0.96
      }
    ],
    "summary": {
      "headline": "Paging & Virtual Memory at a Glance",
      "bullets": [
        "Divides logical memory into fixed-size pages and physical RAM into equal-size frames.",
        "Eliminates external fragmentation and lets programs exceed physical RAM via demand paging.",
        "TLB caches frequent page-to-frame translations to speed up address lookup."
      ],
      "examTip": "Remember: Logical Address = (Page Number p, Offset d) and Physical Address = (Frame Number f, Offset d)."
    },
    "explanation": {
      "overview": "Paging enables non-contiguous memory allocation, while virtual memory loads only active pages into RAM on demand.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Split Logical Address",
          "detail": "CPU generates a logical address split into Page Number (p) and Page Offset (d)."
        },
        {
          "stepNumber": 2,
          "title": "Check TLB & Page Table",
          "detail": "The MMU checks the fast TLB cache first; on a miss, it looks up frame number f in the page table."
        },
        {
          "stepNumber": 3,
          "title": "Handle Page Faults",
          "detail": "If the valid bit is 0, the OS fetches the missing page from disk and uses FIFO, LRU, or Optimal replacement if RAM is full."
        },
        {
          "stepNumber": 4,
          "title": "Watch Out for Thrashing",
          "detail": "Too many active processes with too few frames cause continuous page faults instead of useful CPU work."
        }
      ],
      "example": "A 4 KB page size uses 12 bits for offset; the remaining upper bits index the page table entry.",
      "keyTakeaways": [
        "Paging removes external fragmentation but can have minor internal fragmentation in the last page.",
        "Effective Access Time (EAT) depends heavily on TLB hit ratio and page fault rate."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dbms-normalization",
    "title": "Normalization in DBMS (1NF to BCNF)",
    "subject": "DBMS",
    "keywords": [
      "normalization",
      "dbms",
      "1nf",
      "2nf",
      "3nf",
      "bcnf",
      "functional dependency",
      "anomaly",
      "redundancy",
      "normal forms"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "1NF, 2NF, 3NF and BCNF in One Sitting",
        "channel": "Gate Smashers",
        "duration": "14:05",
        "url": "https://www.youtube.com/results?search_query=normalization+in+dbms+1nf+2nf+3nf+bcnf",
        "relevanceScore": 0.99
      },
      {
        "title": "Database Normalization with Practical Tables",
        "channel": "Jenny’s Lectures",
        "duration": "12:50",
        "url": "https://www.youtube.com/results?search_query=database+normalization+practical+example+tables",
        "relevanceScore": 0.93
      }
    ],
    "summary": {
      "headline": "Normalization in 3 Lines",
      "bullets": [
        "Organizes relational tables to remove data redundancy and insertion, update, and deletion anomalies.",
        "1NF = atomic values; 2NF = no partial dependency; 3NF = no transitive dependency; BCNF = every determinant is a super key.",
        "Most real-world schemas target 3NF or BCNF while preserving lossless join."
      ],
      "examTip": "Write the canonical check for each normal form alongside a quick table decomposition example."
    },
    "explanation": {
      "overview": "Normalization systematically decomposes large unorganized tables into smaller, well-structured relations using functional dependencies.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Apply 1NF (Atomicity)",
          "detail": "Remove multi-valued attributes and repeating groups so every cell holds a single atomic value."
        },
        {
          "stepNumber": 2,
          "title": "Apply 2NF (No Partial Dependency)",
          "detail": "Ensure every non-prime attribute depends on the entire composite primary key, not just part of it."
        },
        {
          "stepNumber": 3,
          "title": "Apply 3NF (No Transitive Dependency)",
          "detail": "Remove dependencies where a non-key column determines another non-key column (A -> B -> C)."
        },
        {
          "stepNumber": 4,
          "title": "Verify BCNF",
          "detail": "For every non-trivial functional dependency X -> Y, ensure X is a super key of the relation."
        }
      ],
      "example": "Splitting StudentCourse(StudentID, CourseID, StudentName, Instructor) into Students(StudentID, StudentName), Courses(CourseID, Instructor), and Enrollments(StudentID, CourseID).",
      "keyTakeaways": [
        "Every BCNF schema is in 3NF, but not every 3NF schema is in BCNF.",
        "Over-normalizing can require extra JOINs, which is why analytics systems occasionally denormalize."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dbms-acid-transactions",
    "title": "ACID Properties & Transactions in DBMS",
    "subject": "DBMS",
    "keywords": [
      "acid",
      "transaction",
      "atomicity",
      "consistency",
      "isolation",
      "durability",
      "concurrency",
      "serializability",
      "dbms",
      "lock"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "ACID Properties in DBMS with Bank Transfer Example",
        "channel": "Gate Smashers",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=acid+properties+in+dbms+explained+bank+example",
        "relevanceScore": 0.97
      }
    ],
    "summary": {
      "headline": "ACID Properties Simplified",
      "bullets": [
        "Atomicity: All operations in a transaction succeed together or roll back completely.",
        "Consistency: Every committed transaction moves the database from one valid state to another.",
        "Isolation & Durability: Concurrent transactions do not corrupt each other, and committed changes survive crashes."
      ],
      "examTip": "Always use the classic ₹500 bank transfer from Account A to Account B to illustrate all four properties."
    },
    "explanation": {
      "overview": "A database transaction is a single logical unit of work. ACID guarantees reliability even under concurrent access and power failures.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Atomicity (All-or-Nothing)",
          "detail": "Managed by the Transaction Management component using undo logs so partial writes never persist."
        },
        {
          "stepNumber": 2,
          "title": "Consistency (Integrity Rules)",
          "detail": "Constraints, foreign keys, and total balances remain valid before and after execution."
        },
        {
          "stepNumber": 3,
          "title": "Isolation (Concurrency Control)",
          "detail": "Two-Phase Locking (2PL) or MVCC prevents dirty reads, phantom reads, and lost updates."
        },
        {
          "stepNumber": 4,
          "title": "Durability (Crash Recovery)",
          "detail": "Write-Ahead Logging (WAL) flushes commit records to non-volatile disk before confirming success."
        }
      ],
      "example": "Transferring ₹500 from Account A to B deducts A and credits B; if the server crashes midway, Atomicity rolls back the deduction.",
      "keyTakeaways": [
        "Isolation levels (Read Uncommitted -> Serializable) trade strictness for higher concurrency.",
        "Redo and Undo logs enforce Durability and Atomicity during recovery."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dbms-indexing-b-plus-trees",
    "title": "Indexing and B+ Trees in DBMS",
    "subject": "DBMS",
    "keywords": [
      "indexing",
      "b+ tree",
      "b tree",
      "index",
      "database index",
      "query optimization",
      "primary index",
      "clustered index"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Why Databases Use B+ Trees Instead of Binary Trees",
        "channel": "Abdul Bari",
        "duration": "15:30",
        "url": "https://www.youtube.com/results?search_query=b+plus+tree+indexing+dbms+abdul+bari",
        "relevanceScore": 0.96
      }
    ],
    "summary": {
      "headline": "Why B+ Trees Power Databases",
      "bullets": [
        "Indexes speed up SELECT queries from O(n) table scans to O(log n) disk lookups.",
        "B+ Trees store keys in internal nodes and all data pointers in linked leaf nodes for blazing-fast range queries.",
        "High branching factor keeps tree height tiny (typically 3-4 disk reads for millions of rows)."
      ],
      "examTip": "Highlight the linked list across leaf nodes—that is the #1 advantage of B+ Trees over B Trees for range queries."
    },
    "explanation": {
      "overview": "Disk I/O is orders of magnitude slower than RAM. B+ Trees align node size with disk blocks to minimize disk page reads.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Understand Index Structure",
          "detail": "An index maps search-key values to physical record pointers, similar to a book index."
        },
        {
          "stepNumber": 2,
          "title": "Compare B Tree vs B+ Tree",
          "detail": "In a B+ Tree, internal nodes store only routing keys so more keys fit per disk block, reducing height."
        },
        {
          "stepNumber": 3,
          "title": "Trace a Range Query",
          "detail": "Traverse root to the first matching leaf, then follow sequential leaf pointers without re-traversing the tree."
        },
        {
          "stepNumber": 4,
          "title": "Balance Read vs Write Cost",
          "detail": "Indexes accelerate reads dramatically but add small overhead to INSERT, UPDATE, and DELETE operations."
        }
      ],
      "example": "Querying SELECT * FROM orders WHERE date BETWEEN \"2026-01-01\" AND \"2026-01-31\" scans contiguous B+ Tree leaf blocks.",
      "keyTakeaways": [
        "All leaves in a B+ Tree remain at the exact same depth (self-balancing).",
        "MongoDB WiredTiger uses B-Trees internally for secondary indexes."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "binary-search-trees-avl",
    "title": "Binary Search Trees (BST) & AVL Trees",
    "subject": "Data Structures",
    "keywords": [
      "bst",
      "binary search tree",
      "avl",
      "tree",
      "rotation",
      "balance factor",
      "inorder",
      "data structures",
      "dsa"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "BST & AVL Tree Rotations (LL, RR, LR, RL) Made Easy",
        "channel": "Abdul Bari",
        "duration": "18:22",
        "url": "https://www.youtube.com/results?search_query=avl+tree+rotations+abdul+bari+bst",
        "relevanceScore": 0.98
      }
    ],
    "summary": {
      "headline": "BST & AVL Core Idea",
      "bullets": [
        "BST invariant: Left subtree keys < Node key < Right subtree keys; inorder traversal yields sorted order.",
        "Unbalanced BSTs degrade to O(n) like a linked list on sorted inserts.",
        "AVL trees enforce Balance Factor ∈ {-1, 0, +1} using LL, RR, LR, and RL rotations for guaranteed O(log n) ops."
      ],
      "examTip": "Always compute Balance Factor = height(left) - height(right) after every insertion."
    },
    "explanation": {
      "overview": "Binary Search Trees enable fast dynamic searching, while AVL trees automatically rebalance after updates to keep height logarithmic.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "BST Search & Insert",
          "detail": "Compare target with root; branch left if smaller, right if larger until found or reaching a null leaf."
        },
        {
          "stepNumber": 2,
          "title": "Compute Balance Factor",
          "detail": "Walk back up ancestors and calculate BF = height(left) - height(right)."
        },
        {
          "stepNumber": 3,
          "title": "Apply Rotation if |BF| > 1",
          "detail": "Single Right (LL), Single Left (RR), Left-Right (LR), or Right-Left (RL) restores balance in O(1) pointer updates."
        },
        {
          "stepNumber": 4,
          "title": "Verify Complexity",
          "detail": "Search, insert, and delete all remain strictly O(log n) in the worst case."
        }
      ],
      "example": "Inserting 10, 20, 30 into an AVL tree creates an RR imbalance at 10; a single left rotation makes 20 the balanced root.",
      "keyTakeaways": [
        "Inorder traversal of any BST outputs keys in ascending sorted order.",
        "AVL trees are stricter than Red-Black trees: slightly faster lookups, slightly more rotations on writes."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "graph-traversal-bfs-dfs",
    "title": "Graph Traversal: BFS and DFS",
    "subject": "Data Structures",
    "keywords": [
      "bfs",
      "dfs",
      "graph",
      "traversal",
      "breadth first search",
      "depth first search",
      "queue",
      "stack",
      "shortest path"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "BFS vs DFS Graph Traversal Explained Visually",
        "channel": "Abdul Bari",
        "duration": "12:40",
        "url": "https://www.youtube.com/results?search_query=bfs+dfs+graph+traversal+explained",
        "relevanceScore": 0.97
      }
    ],
    "summary": {
      "headline": "BFS vs DFS in 3 Points",
      "bullets": [
        "BFS explores level by level using a Queue; guarantees shortest path in unweighted graphs.",
        "DFS plunges deep down one branch before backtracking using a Stack or recursion.",
        "Both run in O(V + E) time with an adjacency list and require a visited set to avoid infinite cycles."
      ],
      "examTip": "Mention O(V + E) complexity and one classic application for each (BFS: shortest unweighted path; DFS: cycle detection & topological sort)."
    },
    "explanation": {
      "overview": "Breadth-First Search and Depth-First Search are the two foundational strategies for visiting all reachable vertices in a graph.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Represent the Graph",
          "detail": "Use an adjacency list (space O(V + E)) and initialize a boolean visited array."
        },
        {
          "stepNumber": 2,
          "title": "Execute BFS (Queue)",
          "detail": "Enqueue start node, mark visited; repeatedly dequeue a node and enqueue all unvisited neighbors."
        },
        {
          "stepNumber": 3,
          "title": "Execute DFS (Stack / Recursion)",
          "detail": "Visit current node, then recursively visit each unvisited neighbor before backtracking."
        },
        {
          "stepNumber": 4,
          "title": "Choose the Right Traversal",
          "detail": "Pick BFS for minimum hops/levels; pick DFS for path existence, connected components, and DAG topological sorting."
        }
      ],
      "example": "Finding degrees of separation between two people on LinkedIn uses BFS because each edge is one hop.",
      "keyTakeaways": [
        "Always mark nodes visited upon enqueueing in BFS to prevent duplicate queue entries.",
        "For adjacency matrix representation, time complexity becomes O(V²)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dynamic-programming",
    "title": "Dynamic Programming (Memoization & Tabulation)",
    "subject": "Data Structures",
    "keywords": [
      "dynamic programming",
      "dp",
      "memoization",
      "tabulation",
      "knapsack",
      "lcs",
      "fibonacci",
      "overlapping subproblems",
      "optimal substructure"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Dynamic Programming Fundamentals: Memoization vs Tabulation",
        "channel": "Striver (take U forward)",
        "duration": "19:15",
        "url": "https://www.youtube.com/results?search_query=dynamic+programming+memoization+tabulation+explained",
        "relevanceScore": 0.98
      }
    ],
    "summary": {
      "headline": "Dynamic Programming Essentials",
      "bullets": [
        "Solves complex problems by breaking them into overlapping subproblems and caching results.",
        "Requires two properties: Optimal Substructure and Overlapping Subproblems.",
        "Two implementation styles: Top-Down (Recursion + Memoization) and Bottom-Up (Iterative Tabulation)."
      ],
      "examTip": "Define your DP state clearly (e.g., dp[i][w]) and write the recurrence relation + base case before coding."
    },
    "explanation": {
      "overview": "Dynamic Programming eliminates exponential redundant recursion by remembering answers to subproblems already solved.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Identify the Recurrence",
          "detail": "Express the problem answer in terms of smaller subproblems (e.g., F(n) = F(n-1) + F(n-2))."
        },
        {
          "stepNumber": 2,
          "title": "Verify Overlapping Subproblems",
          "detail": "Draw the recursion tree—if the same state repeats multiple times, DP applies."
        },
        {
          "stepNumber": 3,
          "title": "Apply Memoization or Tabulation",
          "detail": "Store computed states in a hash map or 1D/2D table so each state evaluates only once."
        },
        {
          "stepNumber": 4,
          "title": "Optimize Space",
          "detail": "Often a 2D DP table only needs the previous row, cutting memory from O(n·m) to O(m)."
        }
      ],
      "example": "0/1 Knapsack drops from O(2^n) brute force to O(n·W) with a 2D DP table tracking item index and remaining capacity.",
      "keyTakeaways": [
        "Divide & Conquer splits into independent subproblems; DP handles overlapping subproblems.",
        "Start by writing the plain recursive relation, then memoize, then tabulate."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "osi-tcp-ip-model",
    "title": "OSI Model and TCP/IP Architecture",
    "subject": "Computer Networks",
    "keywords": [
      "osi",
      "tcp/ip",
      "layers",
      "computer networks",
      "networking",
      "data link",
      "network layer",
      "transport layer",
      "application layer"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "OSI 7 Layers & TCP/IP Model Explained Clearly",
        "channel": "PowerCert Animated Videos",
        "duration": "13:05",
        "url": "https://www.youtube.com/results?search_query=osi+model+7+layers+tcp+ip+explained",
        "relevanceScore": 0.97
      }
    ],
    "summary": {
      "headline": "OSI 7 Layers Simplified",
      "bullets": [
        "Standardizes network communication into 7 modular layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
        "Encapsulation adds headers top-down (Data -> Segment -> Packet -> Frame -> Bits) at the sender.",
        "TCP/IP condenses these into 4 practical layers used by the modern Internet."
      ],
      "examTip": "Use the mnemonic \"Please Do Not Throw Sausage Pizza Away\" (Physical -> Application) and list PDU names for each layer."
    },
    "explanation": {
      "overview": "Layered networking separates physical transmission from logical routing and application protocols so each layer can evolve independently.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Application / Presentation / Session (L7-L5)",
          "detail": "Handles user protocols (HTTP, DNS, SMTP), encryption (TLS), and session state."
        },
        {
          "stepNumber": 2,
          "title": "Transport Layer (L4)",
          "detail": "Provides end-to-end delivery via TCP (reliable, ordered) or UDP (fast, connectionless) using port numbers."
        },
        {
          "stepNumber": 3,
          "title": "Network Layer (L3)",
          "detail": "Routes IP packets across multiple networks using logical IP addresses (routers operate here)."
        },
        {
          "stepNumber": 4,
          "title": "Data Link & Physical Layers (L2-L1)",
          "detail": "Frames data with MAC addresses (switches) and transmits raw bits over copper, fiber, or Wi-Fi."
        }
      ],
      "example": "Opening a website sends HTTP (L7) over TCP port 443 (L4) inside IP packets (L3) carried by Ethernet/Wi-Fi frames (L2).",
      "keyTakeaways": [
        "Switches operate at Layer 2 (MAC); Routers operate at Layer 3 (IP).",
        "Decapsulation strips headers bottom-up at the receiver."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "tcp-handshake-congestion-control",
    "title": "TCP 3-Way Handshake & Congestion Control",
    "subject": "Computer Networks",
    "keywords": [
      "tcp",
      "3-way handshake",
      "syn",
      "ack",
      "congestion control",
      "flow control",
      "sliding window",
      "udp",
      "slow start"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "TCP 3-Way Handshake, Flow Control & Congestion Control",
        "channel": "Gate Smashers",
        "duration": "12:18",
        "url": "https://www.youtube.com/results?search_query=tcp+3+way+handshake+congestion+control+explained",
        "relevanceScore": 0.96
      }
    ],
    "summary": {
      "headline": "TCP Reliability in 3 Bullets",
      "bullets": [
        "3-Way Handshake (SYN -> SYN-ACK -> ACK) synchronizes sequence numbers before data transfer.",
        "Flow control prevents overwhelming the receiver using rwnd; Congestion control protects the network using cwnd.",
        "Congestion phases: Slow Start (exponential growth), Congestion Avoidance (linear AIMD), and Fast Retransmit/Recovery."
      ],
      "examTip": "Draw the time-sequence diagram for SYN, SYN-ACK, ACK along with sequence and acknowledgment numbers."
    },
    "explanation": {
      "overview": "TCP turns an unreliable IP packet network into an ordered, error-checked byte stream between two endpoints.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "SYN (Client -> Server)",
          "detail": "Client picks an initial sequence number (ISN) and sends a SYN segment to open a connection."
        },
        {
          "stepNumber": 2,
          "title": "SYN-ACK (Server -> Client)",
          "detail": "Server acknowledges client ISN + 1 and sends its own ISN."
        },
        {
          "stepNumber": 3,
          "title": "ACK (Client -> Server)",
          "detail": "Client acknowledges server ISN + 1; the full-duplex connection is now ESTABLISHED."
        },
        {
          "stepNumber": 4,
          "title": "Manage Congestion Window (cwnd)",
          "detail": "Start at 1 MSS, double every RTT until ssthresh (Slow Start), then increase by 1 MSS per RTT; halve threshold on packet loss."
        }
      ],
      "example": "When your browser connects to 141.94.175.194:5000, TCP completes SYN / SYN-ACK / ACK before sending the HTTP request.",
      "keyTakeaways": [
        "TCP termination uses a 4-way FIN/ACK teardown.",
        "Effective send window = min(cwnd, rwnd)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "gradient-descent-machine-learning",
    "title": "Gradient Descent in Machine Learning",
    "subject": "Machine Learning",
    "keywords": [
      "gradient descent",
      "machine learning",
      "ml",
      "learning rate",
      "loss function",
      "sgd",
      "adam",
      "optimization",
      "cost function"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Gradient Descent, Step-by-Step",
        "channel": "StatQuest with Josh Starmer",
        "duration": "16:12",
        "url": "https://www.youtube.com/results?search_query=gradient+descent+step+by+step+statquest",
        "relevanceScore": 0.99
      }
    ],
    "summary": {
      "headline": "Gradient Descent in 3 Points",
      "bullets": [
        "Iteratively updates model weights in the opposite direction of the loss gradient to minimize error.",
        "Update rule: w = w - α · ∇L(w), where α is the learning rate.",
        "Variants include Batch GD (stable, slow), Stochastic GD (fast, noisy), and Mini-Batch GD (industry standard)."
      ],
      "examTip": "Sketch the bowl-shaped convex loss curve and show what happens when learning rate α is too small vs too large."
    },
    "explanation": {
      "overview": "Gradient Descent is the core optimization algorithm behind training linear models, logistic regression, and deep neural networks.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Initialize Parameters",
          "detail": "Start with small random weights w and define a differentiable loss function L(w) such as MSE or Cross-Entropy."
        },
        {
          "stepNumber": 2,
          "title": "Compute the Gradient",
          "detail": "Take partial derivatives ∂L/∂w to find the direction of steepest ascent on the loss surface."
        },
        {
          "stepNumber": 3,
          "title": "Step Downhill",
          "detail": "Update w ← w - α(∂L/∂w). Choose α carefully so steps converge smoothly without overshooting."
        },
        {
          "stepNumber": 4,
          "title": "Iterate Until Convergence",
          "detail": "Repeat across mini-batches and epochs until loss stops decreasing significantly."
        }
      ],
      "example": "Imagine descending a foggy mountain by feeling the slope under your feet and stepping downhill proportional to steepness.",
      "keyTakeaways": [
        "Feature scaling (standardization) makes gradient descent converge much faster.",
        "Modern optimizers like Adam adapt the learning rate per parameter using momentum."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "neural-networks-backpropagation",
    "title": "Neural Networks & Backpropagation",
    "subject": "Machine Learning",
    "keywords": [
      "neural network",
      "backpropagation",
      "deep learning",
      "activation function",
      "relu",
      "chain rule",
      "perceptron",
      "weights",
      "ai"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "What Is Backpropagation Really Doing?",
        "channel": "3Blue1Brown",
        "duration": "13:54",
        "url": "https://www.youtube.com/results?search_query=backpropagation+3blue1brown+neural+networks",
        "relevanceScore": 0.99
      }
    ],
    "summary": {
      "headline": "Backpropagation at a Glance",
      "bullets": [
        "Forward pass computes layer-by-layer activations z = Wx + b and a = σ(z) to produce a prediction.",
        "Backpropagation applies the calculus chain rule backward from the loss to compute every weight gradient efficiently.",
        "Non-linear activations (ReLU, Sigmoid, GELU) allow multi-layer networks to learn complex patterns."
      ],
      "examTip": "Clearly write the forward pass equations, the loss function, and the chain rule ∂L/∂W = (∂L/∂a)(∂a/∂z)(∂z/∂W)."
    },
    "explanation": {
      "overview": "Backpropagation is the algorithm that assigns credit or blame to every weight inside a multi-layer neural network.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Forward Propagation",
          "detail": "Pass input vector x through hidden layers applying linear transforms and non-linear activations to get prediction ŷ."
        },
        {
          "stepNumber": 2,
          "title": "Evaluate Loss",
          "detail": "Measure prediction error L(y, ŷ) between ground truth and output."
        },
        {
          "stepNumber": 3,
          "title": "Backward Pass (Chain Rule)",
          "detail": "Propagate error gradients from the output layer back to earlier layers, reusing intermediate derivatives."
        },
        {
          "stepNumber": 4,
          "title": "Update Weights",
          "detail": "Adjust weights and biases using Gradient Descent or Adam."
        }
      ],
      "example": "In image classification, if a cat is misclassified as a dog, backpropagation slightly nudges weights across all layers to increase the cat score next time.",
      "keyTakeaways": [
        "ReLU helps mitigate vanishing gradients compared to Sigmoid in deep networks.",
        "Without non-linear activations, stacking layers collapses into a single linear transformation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "overfitting-vs-underfitting",
    "title": "Overfitting vs Underfitting (Bias-Variance Tradeoff)",
    "subject": "Machine Learning",
    "keywords": [
      "overfitting",
      "underfitting",
      "bias variance",
      "regularization",
      "l1",
      "l2",
      "dropout",
      "cross validation",
      "generalization"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Bias and Variance Clearly Explained",
        "channel": "StatQuest with Josh Starmer",
        "duration": "6:35",
        "url": "https://www.youtube.com/results?search_query=overfitting+underfitting+bias+variance+statquest",
        "relevanceScore": 0.96
      }
    ],
    "summary": {
      "headline": "Bias-Variance Tradeoff in 3 Lines",
      "bullets": [
        "Underfitting (High Bias): Model is too simple and performs poorly on both training and test data.",
        "Overfitting (High Variance): Model memorizes training noise and fails to generalize to unseen data.",
        "Fix overfitting with more data, L1/L2 regularization, dropout, early stopping, or cross-validation."
      ],
      "examTip": "Draw the U-shaped Validation Error curve vs Model Complexity alongside monotonically decreasing Training Error."
    },
    "explanation": {
      "overview": "Machine learning aims for strong generalization on unseen data, balancing model simplicity against flexibility.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Diagnose Using Train vs Val Loss",
          "detail": "High train & val error means underfitting; low train error with high val error signals overfitting."
        },
        {
          "stepNumber": 2,
          "title": "Fix Underfitting",
          "detail": "Increase model capacity, engineer richer features, or train longer with less regularization."
        },
        {
          "stepNumber": 3,
          "title": "Fix Overfitting",
          "detail": "Add L2 weight decay, dropout, data augmentation, or collect more training examples."
        },
        {
          "stepNumber": 4,
          "title": "Validate with k-Fold CV",
          "detail": "Use k-fold cross-validation to tune hyperparameters without leaking the test set."
        }
      ],
      "example": "Fitting a degree-15 polynomial to 16 noisy data points passes through every dot perfectly yet predicts wildly wrong values in between.",
      "keyTakeaways": [
        "Total Error = Bias² + Variance + Irreducible Noise.",
        "Always hold out an untouched test set for final evaluation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "bernoullis-equation",
    "title": "Bernoulli's Equation",
    "subject": "Thermodynamics",
    "keywords": [
      "bernoulli",
      "fluid mechanics",
      "thermodynamics",
      "streamline",
      "pressure",
      "kinetic energy",
      "venturi",
      "conservation of energy"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Bernoulli’s Equation Derived from Energy Conservation",
        "channel": "Khan Academy",
        "duration": "9:18",
        "url": "https://www.youtube.com/results?search_query=bernoullis+equation+derivation+energy+conservation",
        "relevanceScore": 0.97
      }
    ],
    "summary": {
      "headline": "Bernoulli's Principle in 3 Points",
      "bullets": [
        "Total mechanical energy per unit volume stays constant along a streamline: P + ½ρv² + ρgh = constant.",
        "Where fluid speed increases, static pressure drops (and vice versa).",
        "Assumes steady, incompressible, inviscid (frictionless) flow along a single streamline."
      ],
      "examTip": "State all 4 assumptions clearly before applying the work-energy theorem in derivations."
    },
    "explanation": {
      "overview": "Bernoulli's equation applies the conservation of mechanical energy to a moving fluid element along a streamline.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Apply Work-Energy Theorem",
          "detail": "Set net work done by pressure forces (P1 - P2)ΔV equal to change in kinetic + potential energy."
        },
        {
          "stepNumber": 2,
          "title": "Write Energy Changes",
          "detail": "ΔKE = ½m(v2² - v1²) and ΔPE = mg(h2 - h1), where mass m = ρΔV."
        },
        {
          "stepNumber": 3,
          "title": "Divide by Volume ΔV",
          "detail": "Simplify to P1 - P2 = ½ρ(v2² - v1²) + ρg(h2 - h1)."
        },
        {
          "stepNumber": 4,
          "title": "Collect Terms",
          "detail": "Rearrange into P1 + ½ρv1² + ρgh1 = P2 + ½ρv2² + ρgh2 = constant."
        }
      ],
      "example": "In a Venturi meter, fluid speeds up through the narrow throat so pressure drops, letting engineers measure flow rate from the pressure difference.",
      "keyTakeaways": [
        "Directly connects continuity equation (A1v1 = A2v2) with pressure variation.",
        "Real pipes add a head-loss term to account for viscous friction."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "laws-of-thermodynamics",
    "title": "Laws of Thermodynamics",
    "subject": "Thermodynamics",
    "keywords": [
      "thermodynamics",
      "entropy",
      "enthalpy",
      "first law",
      "second law",
      "carnot",
      "heat engine",
      "zeroth law"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Zeroth, First, Second & Third Laws of Thermodynamics",
        "channel": "The Organic Chemistry Tutor",
        "duration": "14:40",
        "url": "https://www.youtube.com/results?search_query=laws+of+thermodynamics+explained+clearly",
        "relevanceScore": 0.96
      }
    ],
    "summary": {
      "headline": "The 4 Laws in Short",
      "bullets": [
        "Zeroth Law defines thermal equilibrium and temperature measurement.",
        "First Law (ΔU = Q - W) states conservation of energy between heat, work, and internal energy.",
        "Second Law introduces entropy (ΔS_universe ≥ 0) and caps heat engine efficiency at Carnot limit η = 1 - Tc/Th."
      ],
      "examTip": "Double-check sign conventions for work done BY the system (+W) vs ON the system (-W)."
    },
    "explanation": {
      "overview": "Thermodynamics governs how heat transforms into mechanical work and dictates the natural direction of physical processes.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Zeroth Law (Temperature)",
          "detail": "If A is in thermal equilibrium with C and B with C, then A and B share the same temperature."
        },
        {
          "stepNumber": 2,
          "title": "First Law (Energy Balance)",
          "detail": "Heat added to a system increases internal energy or performs external work: Q = ΔU + W."
        },
        {
          "stepNumber": 3,
          "title": "Second Law (Entropy & Direction)",
          "detail": "Heat flows spontaneously from hot to cold; no cyclic engine converts 100% of heat into work."
        },
        {
          "stepNumber": 4,
          "title": "Third Law (Absolute Zero)",
          "detail": "As temperature approaches 0 K, the entropy of a perfect crystal approaches zero."
        }
      ],
      "example": "A car engine absorbs heat from burning fuel, converts part into piston work, and must reject waste heat to the radiator per the Second Law.",
      "keyTakeaways": [
        "Carnot cycle gives the theoretical maximum efficiency between two temperature reservoirs.",
        "Entropy measures energy dispersal / number of accessible microstates."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "fourier-transform",
    "title": "Fourier Transform in Signals & Systems",
    "subject": "Signals and Systems",
    "keywords": [
      "fourier",
      "fourier transform",
      "fft",
      "dft",
      "frequency domain",
      "signals",
      "spectrum",
      "laplace",
      "sampling"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "But What Is the Fourier Transform? A Visual Introduction",
        "channel": "3Blue1Brown",
        "duration": "20:56",
        "url": "https://www.youtube.com/results?search_query=fourier+transform+3blue1brown+visual",
        "relevanceScore": 0.99
      }
    ],
    "summary": {
      "headline": "Fourier Transform Explained",
      "bullets": [
        "Decomposes any time-domain signal x(t) into its constituent sinusoidal frequencies X(ω).",
        "Convolution in the time domain becomes simple multiplication in the frequency domain.",
        "Fast Fourier Transform (FFT) computes the Discrete Fourier Transform in O(N log N) instead of O(N²)."
      ],
      "examTip": "Memorize Linearity, Time-Shifting, Scaling, and Convolution properties—they solve 80% of exam numericals."
    },
    "explanation": {
      "overview": "The Fourier Transform switches perspective from \"how a signal changes over time\" to \"which frequencies make up the signal\".",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Write the Analysis Integral",
          "detail": "X(ω) = ∫ x(t) · e^(-jωt) dt from -∞ to +∞ measures correlation with each frequency ω."
        },
        {
          "stepNumber": 2,
          "title": "Inspect Magnitude & Phase Spectra",
          "detail": "|X(ω)| shows how strong each frequency component is; ∠X(ω) captures timing shifts."
        },
        {
          "stepNumber": 3,
          "title": "Use Convolution Property",
          "detail": "Filter a signal by multiplying X(ω)·H(ω) in frequency space, then take the Inverse Fourier Transform."
        },
        {
          "stepNumber": 4,
          "title": "Apply Digitally via FFT",
          "detail": "Sample above the Nyquist rate (fs ≥ 2·fmax) and run FFT for audio, radar, and image processing."
        }
      ],
      "example": "Unmixing a musical chord into individual piano notes is literally what a Fourier spectrum displays.",
      "keyTakeaways": [
        "Narrow pulses in time spread wide in frequency (time-frequency uncertainty).",
        "Laplace transform generalizes Fourier transform to handle unstable/growing signals."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "eigenvalues-and-eigenvectors",
    "title": "Eigenvalues and Eigenvectors",
    "subject": "Engineering Mathematics",
    "keywords": [
      "eigenvalue",
      "eigenvector",
      "linear algebra",
      "matrix",
      "determinant",
      "characteristic equation",
      "pca",
      "diagonalization",
      "math"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Eigenvectors and Eigenvalues Visually Explained",
        "channel": "3Blue1Brown",
        "duration": "17:15",
        "url": "https://www.youtube.com/results?search_query=eigenvalues+eigenvectors+3blue1brown",
        "relevanceScore": 0.99
      }
    ],
    "summary": {
      "headline": "Eigenvalues & Eigenvectors in 3 Lines",
      "bullets": [
        "An eigenvector v of matrix A keeps its direction under transformation A, only scaling by eigenvalue λ: Av = λv.",
        "Find λ by solving the characteristic equation det(A - λI) = 0.",
        "Essential for PCA dimensionality reduction, PageRank, vibration modes, and matrix diagonalization."
      ],
      "examTip": "Quick sanity check: Sum of eigenvalues = Trace(A), and Product of eigenvalues = det(A)."
    },
    "explanation": {
      "overview": "When a linear transformation stretches, rotates, or shears space, eigenvectors are the special axes that stay on their own span.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Set Up Characteristic Equation",
          "detail": "Rewrite Av = λv as (A - λI)v = 0. Non-zero solutions require det(A - λI) = 0."
        },
        {
          "stepNumber": 2,
          "title": "Solve for Eigenvalues λ",
          "detail": "Expand the determinant into a polynomial in λ and find its roots."
        },
        {
          "stepNumber": 3,
          "title": "Solve for Each Eigenvector v",
          "detail": "Plug each λ back into (A - λI)v = 0 and solve the homogeneous system for non-zero basis vectors."
        },
        {
          "stepNumber": 4,
          "title": "Verify with Trace & Determinant",
          "detail": "Confirm Σλi = trace(A) and Πλi = det(A) to catch arithmetic errors immediately."
        }
      ],
      "example": "For A = [[4, 0], [0, 2]], basis vectors [1, 0] and [0, 1] simply stretch by 4 and 2—so λ = 4 and λ = 2.",
      "keyTakeaways": [
        "Symmetric real matrices always have real eigenvalues and orthogonal eigenvectors.",
        "In Machine Learning, PCA chooses the eigenvectors of the covariance matrix with the largest eigenvalues."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "process-vs-thread-in-operating-systems",
    "title": "Process vs Thread in Operating Systems",
    "subject": "Operating Systems",
    "keywords": [
      "process",
      "thread",
      "multithreading",
      "context switch",
      "pcb",
      "tcb"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Process vs Thread in Operating Systems — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Process+vs+Thread+in+Operating+Systems+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Process vs Thread in Operating Systems — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Process+vs+Thread+in+Operating+Systems+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Process vs Thread in Operating Systems — Key Exam Summary",
      "bullets": [
        "A process is an independent executing program with its own address space, whereas threads share the parent process memory and resources.",
        "Threads enable lightweight concurrency with faster context switching than full process forks.",
        "Master the core principle, standard trade-offs, and a concrete example of Process vs Thread in Operating Systems for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Process vs Thread in Operating Systems, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A process is an independent executing program with its own address space, whereas threads share the parent process memory and resources. Threads enable lightweight concurrency with faster context switching than full process forks.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A process is an independent executing program with its own address space, whereas threads share the parent process memory and resources."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Threads enable lightweight concurrency with faster context switching than full process forks."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Process vs Thread in Operating Systems performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Process vs Thread in Operating Systems to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Process vs Thread in Operating Systems directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A process is an independent executing program with its own address space, whereas threads share the parent process memory and resources.",
        "Threads enable lightweight concurrency with faster context switching than full process forks."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "semaphores-and-mutex-locks",
    "title": "Semaphores and Mutex Locks",
    "subject": "Operating Systems",
    "keywords": [
      "semaphore",
      "mutex",
      "synchronization",
      "critical section",
      "wait",
      "signal",
      "counting semaphore"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Semaphores and Mutex Locks — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Semaphores+and+Mutex+Locks+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Semaphores and Mutex Locks — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Semaphores+and+Mutex+Locks+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Semaphores and Mutex Locks — Key Exam Summary",
      "bullets": [
        "Semaphores and mutexes synchronize concurrent processes to prevent race conditions inside critical sections.",
        "A binary mutex enforces strict ownership locking, while a counting semaphore tracks multiple available resource instances.",
        "Master the core principle, standard trade-offs, and a concrete example of Semaphores and Mutex Locks for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Semaphores and Mutex Locks, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Semaphores and mutexes synchronize concurrent processes to prevent race conditions inside critical sections. A binary mutex enforces strict ownership locking, while a counting semaphore tracks multiple available resource instances.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Semaphores and mutexes synchronize concurrent processes to prevent race conditions inside critical sections."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "A binary mutex enforces strict ownership locking, while a counting semaphore tracks multiple available resource instances."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Semaphores and Mutex Locks performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Semaphores and Mutex Locks to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Semaphores and Mutex Locks directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Semaphores and mutexes synchronize concurrent processes to prevent race conditions inside critical sections.",
        "A binary mutex enforces strict ownership locking, while a counting semaphore tracks multiple available resource instances."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "producer-consumer-problem",
    "title": "Producer-Consumer Problem",
    "subject": "Operating Systems",
    "keywords": [
      "producer consumer",
      "bounded buffer",
      "semaphore",
      "mutex",
      "synchronization"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Producer-Consumer Problem — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Producer-Consumer+Problem+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Producer-Consumer Problem — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Producer-Consumer+Problem+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Producer-Consumer Problem — Key Exam Summary",
      "bullets": [
        "Models concurrent producer and consumer threads sharing a fixed-size buffer without overflow or underflow.",
        "Uses a mutex for mutual exclusion alongside full and empty counting semaphores.",
        "Master the core principle, standard trade-offs, and a concrete example of Producer-Consumer Problem for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Producer-Consumer Problem, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Models concurrent producer and consumer threads sharing a fixed-size buffer without overflow or underflow. Uses a mutex for mutual exclusion alongside full and empty counting semaphores.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Models concurrent producer and consumer threads sharing a fixed-size buffer without overflow or underflow."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Uses a mutex for mutual exclusion alongside full and empty counting semaphores."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Producer-Consumer Problem performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Producer-Consumer Problem to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Producer-Consumer Problem directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Models concurrent producer and consumer threads sharing a fixed-size buffer without overflow or underflow.",
        "Uses a mutex for mutual exclusion alongside full and empty counting semaphores."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dining-philosophers-problem",
    "title": "Dining Philosophers Problem",
    "subject": "Operating Systems",
    "keywords": [
      "dining philosophers",
      "deadlock",
      "starvation",
      "semaphore",
      "concurrency"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Dining Philosophers Problem — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Dining+Philosophers+Problem+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Dining Philosophers Problem — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Dining+Philosophers+Problem+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Dining Philosophers Problem — Key Exam Summary",
      "bullets": [
        "Classic synchronization benchmark illustrating deadlock when processes compete for adjacent shared chopsticks.",
        "Solved by asymmetric resource pickup ordering or limiting table occupancy to N-1 philosophers.",
        "Master the core principle, standard trade-offs, and a concrete example of Dining Philosophers Problem for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Dining Philosophers Problem, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Classic synchronization benchmark illustrating deadlock when processes compete for adjacent shared chopsticks. Solved by asymmetric resource pickup ordering or limiting table occupancy to N-1 philosophers.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Classic synchronization benchmark illustrating deadlock when processes compete for adjacent shared chopsticks."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Solved by asymmetric resource pickup ordering or limiting table occupancy to N-1 philosophers."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Dining Philosophers Problem performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Dining Philosophers Problem to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Dining Philosophers Problem directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Classic synchronization benchmark illustrating deadlock when processes compete for adjacent shared chopsticks.",
        "Solved by asymmetric resource pickup ordering or limiting table occupancy to N-1 philosophers."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "readers-writers-problem",
    "title": "Readers-Writers Problem",
    "subject": "Operating Systems",
    "keywords": [
      "readers writers",
      "synchronization",
      "rwlock",
      "concurrency",
      "starvation"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Readers-Writers Problem — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Readers-Writers+Problem+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Readers-Writers Problem — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Readers-Writers+Problem+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Readers-Writers Problem — Key Exam Summary",
      "bullets": [
        "Allows multiple concurrent readers to access shared data simultaneously while giving writers exclusive access.",
        "Second readers-writers variant prevents writer starvation by queuing new readers behind waiting writers.",
        "Master the core principle, standard trade-offs, and a concrete example of Readers-Writers Problem for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Readers-Writers Problem, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Allows multiple concurrent readers to access shared data simultaneously while giving writers exclusive access. Second readers-writers variant prevents writer starvation by queuing new readers behind waiting writers.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Allows multiple concurrent readers to access shared data simultaneously while giving writers exclusive access."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Second readers-writers variant prevents writer starvation by queuing new readers behind waiting writers."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Readers-Writers Problem performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Readers-Writers Problem to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Readers-Writers Problem directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Allows multiple concurrent readers to access shared data simultaneously while giving writers exclusive access.",
        "Second readers-writers variant prevents writer starvation by queuing new readers behind waiting writers."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "page-replacement-algorithms-fifo-lru-optimal",
    "title": "Page Replacement Algorithms (FIFO, LRU, Optimal)",
    "subject": "Operating Systems",
    "keywords": [
      "page replacement",
      "fifo",
      "lru",
      "optimal",
      "belady anomaly",
      "page fault"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Page Replacement Algorithms (FIFO, LRU, Optimal) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Page+Replacement+Algorithms+(FIFO,+LRU,+Optimal)+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Page Replacement Algorithms (FIFO, LRU, Optimal) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Page+Replacement+Algorithms+(FIFO,+LRU,+Optimal)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Page Replacement Algorithms (FIFO, LRU, Optimal) — Key Exam Summary",
      "bullets": [
        "Selects which resident memory frame to evict when a page fault occurs and physical RAM is full.",
        "LRU approximates Optimal replacement using recent access history and avoids Belady's anomaly.",
        "Master the core principle, standard trade-offs, and a concrete example of Page Replacement Algorithms (FIFO, LRU, Optimal) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Page Replacement Algorithms (FIFO, LRU, Optimal), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Selects which resident memory frame to evict when a page fault occurs and physical RAM is full. LRU approximates Optimal replacement using recent access history and avoids Belady's anomaly.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Selects which resident memory frame to evict when a page fault occurs and physical RAM is full."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "LRU approximates Optimal replacement using recent access history and avoids Belady's anomaly."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Page Replacement Algorithms (FIFO, LRU, Optimal) performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Page Replacement Algorithms (FIFO, LRU, Optimal) to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Page Replacement Algorithms (FIFO, LRU, Optimal) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Selects which resident memory frame to evict when a page fault occurs and physical RAM is full.",
        "LRU approximates Optimal replacement using recent access history and avoids Belady's anomaly."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "thrashing-and-working-set-model",
    "title": "Thrashing and Working Set Model",
    "subject": "Operating Systems",
    "keywords": [
      "thrashing",
      "working set",
      "page fault",
      "multiprogramming",
      "virtual memory"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Thrashing and Working Set Model — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Thrashing+and+Working+Set+Model+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Thrashing and Working Set Model — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Thrashing+and+Working+Set+Model+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Thrashing and Working Set Model — Key Exam Summary",
      "bullets": [
        "Thrashing occurs when a system spends more time swapping pages between RAM and disk than executing CPU instructions.",
        "Denning's Working Set Model allocates enough frames to hold each process's active locality set.",
        "Master the core principle, standard trade-offs, and a concrete example of Thrashing and Working Set Model for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Thrashing and Working Set Model, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Thrashing occurs when a system spends more time swapping pages between RAM and disk than executing CPU instructions. Denning's Working Set Model allocates enough frames to hold each process's active locality set.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Thrashing occurs when a system spends more time swapping pages between RAM and disk than executing CPU instructions."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Denning's Working Set Model allocates enough frames to hold each process's active locality set."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Thrashing and Working Set Model performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Thrashing and Working Set Model to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Thrashing and Working Set Model directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Thrashing occurs when a system spends more time swapping pages between RAM and disk than executing CPU instructions.",
        "Denning's Working Set Model allocates enough frames to hold each process's active locality set."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "memory-segmentation-vs-paging",
    "title": "Memory Segmentation vs Paging",
    "subject": "Operating Systems",
    "keywords": [
      "segmentation",
      "paging",
      "logical address",
      "fragmentation",
      "segment table"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Memory Segmentation vs Paging — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Memory+Segmentation+vs+Paging+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Memory Segmentation vs Paging — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Memory+Segmentation+vs+Paging+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Memory Segmentation vs Paging — Key Exam Summary",
      "bullets": [
        "Segmentation divides memory into variable-sized logical units (code, stack, heap), whereas paging uses fixed-size blocks.",
        "Segmentation suffers from external fragmentation; paging suffers only from minor internal fragmentation.",
        "Master the core principle, standard trade-offs, and a concrete example of Memory Segmentation vs Paging for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Memory Segmentation vs Paging, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Segmentation divides memory into variable-sized logical units (code, stack, heap), whereas paging uses fixed-size blocks. Segmentation suffers from external fragmentation; paging suffers only from minor internal fragmentation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Segmentation divides memory into variable-sized logical units (code, stack, heap), whereas paging uses fixed-size blocks."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Segmentation suffers from external fragmentation; paging suffers only from minor internal fragmentation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Memory Segmentation vs Paging performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Memory Segmentation vs Paging to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Memory Segmentation vs Paging directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Segmentation divides memory into variable-sized logical units (code, stack, heap), whereas paging uses fixed-size blocks.",
        "Segmentation suffers from external fragmentation; paging suffers only from minor internal fragmentation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "disk-scheduling-algorithms-sstf-scan-c-scan",
    "title": "Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN)",
    "subject": "Operating Systems",
    "keywords": [
      "disk scheduling",
      "fcfs",
      "sstf",
      "scan",
      "c-scan",
      "look",
      "seek time"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Disk+Scheduling+Algorithms+(SSTF,+SCAN,+C-SCAN)+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Disk+Scheduling+Algorithms+(SSTF,+SCAN,+C-SCAN)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) — Key Exam Summary",
      "bullets": [
        "Orders pending disk I/O requests to minimize mechanical read/write head seek time.",
        "SCAN (Elevator) and C-SCAN prevent the starvation of distant tracks seen in SSTF.",
        "Master the core principle, standard trade-offs, and a concrete example of Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Orders pending disk I/O requests to minimize mechanical read/write head seek time. SCAN (Elevator) and C-SCAN prevent the starvation of distant tracks seen in SSTF.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Orders pending disk I/O requests to minimize mechanical read/write head seek time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "SCAN (Elevator) and C-SCAN prevent the starvation of distant tracks seen in SSTF."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Disk Scheduling Algorithms (SSTF, SCAN, C-SCAN) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Orders pending disk I/O requests to minimize mechanical read/write head seek time.",
        "SCAN (Elevator) and C-SCAN prevent the starvation of distant tracks seen in SSTF."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "file-system-allocation-methods-contiguous-linked-indexed",
    "title": "File System Allocation Methods (Contiguous, Linked, Indexed)",
    "subject": "Operating Systems",
    "keywords": [
      "file allocation",
      "contiguous",
      "linked",
      "indexed",
      "inode",
      "fat"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "File System Allocation Methods (Contiguous, Linked, Indexed) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=File+System+Allocation+Methods+(Contiguous,+Linked,+Indexed)+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "File System Allocation Methods (Contiguous, Linked, Indexed) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=File+System+Allocation+Methods+(Contiguous,+Linked,+Indexed)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "File System Allocation Methods (Contiguous, Linked, Indexed) — Key Exam Summary",
      "bullets": [
        "Defines how file blocks are organized and addressed on secondary storage disks.",
        "Indexed allocation (such as UNIX inodes) supports fast random access without external fragmentation.",
        "Master the core principle, standard trade-offs, and a concrete example of File System Allocation Methods (Contiguous, Linked, Indexed) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of File System Allocation Methods (Contiguous, Linked, Indexed), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Defines how file blocks are organized and addressed on secondary storage disks. Indexed allocation (such as UNIX inodes) supports fast random access without external fragmentation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Defines how file blocks are organized and addressed on secondary storage disks."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Indexed allocation (such as UNIX inodes) supports fast random access without external fragmentation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when File System Allocation Methods (Contiguous, Linked, Indexed) performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply File System Allocation Methods (Contiguous, Linked, Indexed) to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, File System Allocation Methods (Contiguous, Linked, Indexed) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Defines how file blocks are organized and addressed on secondary storage disks.",
        "Indexed allocation (such as UNIX inodes) supports fast random access without external fragmentation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "unix-inode-structure",
    "title": "UNIX Inode Structure",
    "subject": "Operating Systems",
    "keywords": [
      "inode",
      "unix file system",
      "direct blocks",
      "indirect pointers",
      "metadata"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "UNIX Inode Structure — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=UNIX+Inode+Structure+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "UNIX Inode Structure — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=UNIX+Inode+Structure+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "UNIX Inode Structure — Key Exam Summary",
      "bullets": [
        "An inode stores file metadata and direct, single, double, and triple indirect pointers to disk data blocks.",
        "Separating filenames (in directories) from inodes enables hard links across the file system.",
        "Master the core principle, standard trade-offs, and a concrete example of UNIX Inode Structure for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of UNIX Inode Structure, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "An inode stores file metadata and direct, single, double, and triple indirect pointers to disk data blocks. Separating filenames (in directories) from inodes enables hard links across the file system.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "An inode stores file metadata and direct, single, double, and triple indirect pointers to disk data blocks."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Separating filenames (in directories) from inodes enables hard links across the file system."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when UNIX Inode Structure performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply UNIX Inode Structure to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, UNIX Inode Structure directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "An inode stores file metadata and direct, single, double, and triple indirect pointers to disk data blocks.",
        "Separating filenames (in directories) from inodes enables hard links across the file system."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "system-calls-and-dual-mode-operation",
    "title": "System Calls and Dual-Mode Operation",
    "subject": "Operating Systems",
    "keywords": [
      "system call",
      "user mode",
      "kernel mode",
      "trap",
      "fork",
      "exec"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "System Calls and Dual-Mode Operation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=System+Calls+and+Dual-Mode+Operation+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "System Calls and Dual-Mode Operation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=System+Calls+and+Dual-Mode+Operation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "System Calls and Dual-Mode Operation — Key Exam Summary",
      "bullets": [
        "Hardware mode bits separate unprivileged User Mode from privileged Kernel Mode to protect OS integrity.",
        "Applications invoke system calls via software interrupts (traps) to request kernel I/O or process services.",
        "Master the core principle, standard trade-offs, and a concrete example of System Calls and Dual-Mode Operation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of System Calls and Dual-Mode Operation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Hardware mode bits separate unprivileged User Mode from privileged Kernel Mode to protect OS integrity. Applications invoke system calls via software interrupts (traps) to request kernel I/O or process services.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Hardware mode bits separate unprivileged User Mode from privileged Kernel Mode to protect OS integrity."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Applications invoke system calls via software interrupts (traps) to request kernel I/O or process services."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when System Calls and Dual-Mode Operation performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply System Calls and Dual-Mode Operation to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, System Calls and Dual-Mode Operation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Hardware mode bits separate unprivileged User Mode from privileged Kernel Mode to protect OS integrity.",
        "Applications invoke system calls via software interrupts (traps) to request kernel I/O or process services."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "inter-process-communication-pipes-shared-memory-message-queues",
    "title": "Inter-Process Communication (Pipes, Shared Memory, Message Queues)",
    "subject": "Operating Systems",
    "keywords": [
      "ipc",
      "inter process communication",
      "pipe",
      "shared memory",
      "message queue"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Inter-Process Communication (Pipes, Shared Memory, Message Queues) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Inter-Process+Communication+(Pipes,+Shared+Memory,+Message+Queues)+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Inter-Process Communication (Pipes, Shared Memory, Message Queues) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Inter-Process+Communication+(Pipes,+Shared+Memory,+Message+Queues)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Inter-Process Communication (Pipes, Shared Memory, Message Queues) — Key Exam Summary",
      "bullets": [
        "IPC mechanisms allow isolated processes to exchange data and coordinate execution safely.",
        "Shared memory is the fastest IPC mechanism because it avoids repeated kernel-space buffer copying.",
        "Master the core principle, standard trade-offs, and a concrete example of Inter-Process Communication (Pipes, Shared Memory, Message Queues) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Inter-Process Communication (Pipes, Shared Memory, Message Queues), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "IPC mechanisms allow isolated processes to exchange data and coordinate execution safely. Shared memory is the fastest IPC mechanism because it avoids repeated kernel-space buffer copying.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "IPC mechanisms allow isolated processes to exchange data and coordinate execution safely."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Shared memory is the fastest IPC mechanism because it avoids repeated kernel-space buffer copying."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Inter-Process Communication (Pipes, Shared Memory, Message Queues) performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Inter-Process Communication (Pipes, Shared Memory, Message Queues) to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Inter-Process Communication (Pipes, Shared Memory, Message Queues) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "IPC mechanisms allow isolated processes to exchange data and coordinate execution safely.",
        "Shared memory is the fastest IPC mechanism because it avoids repeated kernel-space buffer copying."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "fork-and-exec-system-calls",
    "title": "fork() and exec() System Calls",
    "subject": "Operating Systems",
    "keywords": [
      "fork",
      "exec",
      "wait",
      "zombie process",
      "orphan process",
      "copy on write"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "fork() and exec() System Calls — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=fork()+and+exec()+System+Calls+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "fork() and exec() System Calls — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=fork()+and+exec()+System+Calls+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "fork() and exec() System Calls — Key Exam Summary",
      "bullets": [
        "fork() duplicates the calling process using Copy-on-Write, while exec() replaces its memory image with a new program.",
        "A child that terminates before its parent calls wait() becomes a Zombie process.",
        "Master the core principle, standard trade-offs, and a concrete example of fork() and exec() System Calls for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of fork() and exec() System Calls, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "fork() duplicates the calling process using Copy-on-Write, while exec() replaces its memory image with a new program. A child that terminates before its parent calls wait() becomes a Zombie process.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "fork() duplicates the calling process using Copy-on-Write, while exec() replaces its memory image with a new program."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "A child that terminates before its parent calls wait() becomes a Zombie process."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when fork() and exec() System Calls performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply fork() and exec() System Calls to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, fork() and exec() System Calls directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "fork() duplicates the calling process using Copy-on-Write, while exec() replaces its memory image with a new program.",
        "A child that terminates before its parent calls wait() becomes a Zombie process."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "banker-s-algorithm-for-deadlock-avoidance",
    "title": "Banker's Algorithm for Deadlock Avoidance",
    "subject": "Operating Systems",
    "keywords": [
      "bankers algorithm",
      "safe state",
      "safety algorithm",
      "need matrix",
      "deadlock avoidance"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Banker's Algorithm for Deadlock Avoidance — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Banker's+Algorithm+for+Deadlock+Avoidance+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Banker's Algorithm for Deadlock Avoidance — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Banker's+Algorithm+for+Deadlock+Avoidance+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Banker's Algorithm for Deadlock Avoidance — Key Exam Summary",
      "bullets": [
        "Evaluates resource requests dynamically to ensure the OS always remains in a safe execution sequence.",
        "Uses Need = Max - Allocation and grants a request only if a valid safe sequence exists.",
        "Master the core principle, standard trade-offs, and a concrete example of Banker's Algorithm for Deadlock Avoidance for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Banker's Algorithm for Deadlock Avoidance, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Evaluates resource requests dynamically to ensure the OS always remains in a safe execution sequence. Uses Need = Max - Allocation and grants a request only if a valid safe sequence exists.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Evaluates resource requests dynamically to ensure the OS always remains in a safe execution sequence."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Uses Need = Max - Allocation and grants a request only if a valid safe sequence exists."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Banker's Algorithm for Deadlock Avoidance performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Banker's Algorithm for Deadlock Avoidance to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Banker's Algorithm for Deadlock Avoidance directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Evaluates resource requests dynamically to ensure the OS always remains in a safe execution sequence.",
        "Uses Need = Max - Allocation and grants a request only if a valid safe sequence exists."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "internal-vs-external-fragmentation",
    "title": "Internal vs External Fragmentation",
    "subject": "Operating Systems",
    "keywords": [
      "fragmentation",
      "internal fragmentation",
      "external fragmentation",
      "compaction",
      "memory allocation"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Internal vs External Fragmentation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Internal+vs+External+Fragmentation+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Internal vs External Fragmentation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Internal+vs+External+Fragmentation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Internal vs External Fragmentation — Key Exam Summary",
      "bullets": [
        "Internal fragmentation wastes space inside allocated fixed blocks; external fragmentation scatters free memory into unusable gaps.",
        "Compaction and non-contiguous paging resolve external fragmentation.",
        "Master the core principle, standard trade-offs, and a concrete example of Internal vs External Fragmentation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Internal vs External Fragmentation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Internal fragmentation wastes space inside allocated fixed blocks; external fragmentation scatters free memory into unusable gaps. Compaction and non-contiguous paging resolve external fragmentation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Internal fragmentation wastes space inside allocated fixed blocks; external fragmentation scatters free memory into unusable gaps."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Compaction and non-contiguous paging resolve external fragmentation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Internal vs External Fragmentation performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Internal vs External Fragmentation to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Internal vs External Fragmentation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Internal fragmentation wastes space inside allocated fixed blocks; external fragmentation scatters free memory into unusable gaps.",
        "Compaction and non-contiguous paging resolve external fragmentation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "first-fit-best-fit-and-worst-fit-memory-allocation",
    "title": "First Fit, Best Fit, and Worst Fit Memory Allocation",
    "subject": "Operating Systems",
    "keywords": [
      "first fit",
      "best fit",
      "worst fit",
      "dynamic partitioning",
      "memory management"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "First Fit, Best Fit, and Worst Fit Memory Allocation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=First+Fit,+Best+Fit,+and+Worst+Fit+Memory+Allocation+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "First Fit, Best Fit, and Worst Fit Memory Allocation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=First+Fit,+Best+Fit,+and+Worst+Fit+Memory+Allocation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "First Fit, Best Fit, and Worst Fit Memory Allocation — Key Exam Summary",
      "bullets": [
        "Strategies for selecting a free memory hole to satisfy a variable-sized process allocation request.",
        "First Fit is fastest in practice, while Best Fit leaves tiny unusable slivers of external fragmentation.",
        "Master the core principle, standard trade-offs, and a concrete example of First Fit, Best Fit, and Worst Fit Memory Allocation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of First Fit, Best Fit, and Worst Fit Memory Allocation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Strategies for selecting a free memory hole to satisfy a variable-sized process allocation request. First Fit is fastest in practice, while Best Fit leaves tiny unusable slivers of external fragmentation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Strategies for selecting a free memory hole to satisfy a variable-sized process allocation request."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "First Fit is fastest in practice, while Best Fit leaves tiny unusable slivers of external fragmentation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when First Fit, Best Fit, and Worst Fit Memory Allocation performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply First Fit, Best Fit, and Worst Fit Memory Allocation to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, First Fit, Best Fit, and Worst Fit Memory Allocation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Strategies for selecting a free memory hole to satisfy a variable-sized process allocation request.",
        "First Fit is fastest in practice, while Best Fit leaves tiny unusable slivers of external fragmentation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "real-time-operating-systems-hard-vs-soft-rtos",
    "title": "Real-Time Operating Systems (Hard vs Soft RTOS)",
    "subject": "Operating Systems",
    "keywords": [
      "rtos",
      "real time operating system",
      "hard real time",
      "soft real time",
      "jitter",
      "latency"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Real-Time Operating Systems (Hard vs Soft RTOS) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Real-Time+Operating+Systems+(Hard+vs+Soft+RTOS)+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Real-Time Operating Systems (Hard vs Soft RTOS) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Real-Time+Operating+Systems+(Hard+vs+Soft+RTOS)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Real-Time Operating Systems (Hard vs Soft RTOS) — Key Exam Summary",
      "bullets": [
        "RTOS guarantees deterministic task scheduling within strict time deadlines.",
        "Missing a deadline in a Hard RTOS (e.g., pacemaker or flight control) causes catastrophic system failure.",
        "Master the core principle, standard trade-offs, and a concrete example of Real-Time Operating Systems (Hard vs Soft RTOS) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Real-Time Operating Systems (Hard vs Soft RTOS), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "RTOS guarantees deterministic task scheduling within strict time deadlines. Missing a deadline in a Hard RTOS (e.g., pacemaker or flight control) causes catastrophic system failure.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "RTOS guarantees deterministic task scheduling within strict time deadlines."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Missing a deadline in a Hard RTOS (e.g., pacemaker or flight control) causes catastrophic system failure."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Real-Time Operating Systems (Hard vs Soft RTOS) performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Real-Time Operating Systems (Hard vs Soft RTOS) to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Real-Time Operating Systems (Hard vs Soft RTOS) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "RTOS guarantees deterministic task scheduling within strict time deadlines.",
        "Missing a deadline in a Hard RTOS (e.g., pacemaker or flight control) causes catastrophic system failure."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "kernel-architectures-monolithic-vs-microkernel",
    "title": "Kernel Architectures: Monolithic vs Microkernel",
    "subject": "Operating Systems",
    "keywords": [
      "monolithic kernel",
      "microkernel",
      "linux kernel",
      "hybrid kernel",
      "os architecture"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Kernel Architectures: Monolithic vs Microkernel — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Kernel+Architectures:+Monolithic+vs+Microkernel+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Kernel Architectures: Monolithic vs Microkernel — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Kernel+Architectures:+Monolithic+vs+Microkernel+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Kernel Architectures: Monolithic vs Microkernel — Key Exam Summary",
      "bullets": [
        "Monolithic kernels run drivers and file systems in kernel space for speed; microkernels isolate services in user space for fault tolerance.",
        "Linux uses a modular monolithic kernel, while QNX and Mach follow microkernel principles.",
        "Master the core principle, standard trade-offs, and a concrete example of Kernel Architectures: Monolithic vs Microkernel for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Kernel Architectures: Monolithic vs Microkernel, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Monolithic kernels run drivers and file systems in kernel space for speed; microkernels isolate services in user space for fault tolerance. Linux uses a modular monolithic kernel, while QNX and Mach follow microkernel principles.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Monolithic kernels run drivers and file systems in kernel space for speed; microkernels isolate services in user space for fault tolerance."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Linux uses a modular monolithic kernel, while QNX and Mach follow microkernel principles."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Kernel Architectures: Monolithic vs Microkernel performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Kernel Architectures: Monolithic vs Microkernel to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Kernel Architectures: Monolithic vs Microkernel directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Monolithic kernels run drivers and file systems in kernel space for speed; microkernels isolate services in user space for fault tolerance.",
        "Linux uses a modular monolithic kernel, while QNX and Mach follow microkernel principles."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "translation-lookaside-buffer-tlb-and-effective-access-time",
    "title": "Translation Lookaside Buffer (TLB) and Effective Access Time",
    "subject": "Operating Systems",
    "keywords": [
      "tlb",
      "translation lookaside buffer",
      "eat",
      "effective access time",
      "address translation"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Translation Lookaside Buffer (TLB) and Effective Access Time — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Translation+Lookaside+Buffer+(TLB)+and+Effective+Access+Time+Operating+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Translation Lookaside Buffer (TLB) and Effective Access Time — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Translation+Lookaside+Buffer+(TLB)+and+Effective+Access+Time+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Translation Lookaside Buffer (TLB) and Effective Access Time — Key Exam Summary",
      "bullets": [
        "TLB is a high-speed associative hardware cache storing recent virtual-page-to-physical-frame translations.",
        "EAT = h*(TLB + RAM) + (1 - h)*(TLB + 2*RAM) for a single-level page table.",
        "Master the core principle, standard trade-offs, and a concrete example of Translation Lookaside Buffer (TLB) and Effective Access Time for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Translation Lookaside Buffer (TLB) and Effective Access Time, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "TLB is a high-speed associative hardware cache storing recent virtual-page-to-physical-frame translations. EAT = h*(TLB + RAM) + (1 - h)*(TLB + 2*RAM) for a single-level page table.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "TLB is a high-speed associative hardware cache storing recent virtual-page-to-physical-frame translations."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "EAT = h*(TLB + RAM) + (1 - h)*(TLB + 2*RAM) for a single-level page table."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Translation Lookaside Buffer (TLB) and Effective Access Time performs best in Operating Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Translation Lookaside Buffer (TLB) and Effective Access Time to a standard Operating Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Operating Systems, Translation Lookaside Buffer (TLB) and Effective Access Time directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "TLB is a high-speed associative hardware cache storing recent virtual-page-to-physical-frame translations.",
        "EAT = h*(TLB + RAM) + (1 - h)*(TLB + 2*RAM) for a single-level page table."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "two-phase-locking-2pl-protocol-in-dbms",
    "title": "Two-Phase Locking (2PL) Protocol in DBMS",
    "subject": "DBMS",
    "keywords": [
      "2pl",
      "two phase locking",
      "strict 2pl",
      "rigorous 2pl",
      "serializability",
      "concurrency control"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Two-Phase Locking (2PL) Protocol in DBMS — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Two-Phase+Locking+(2PL)+Protocol+in+DBMS+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Two-Phase Locking (2PL) Protocol in DBMS — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Two-Phase+Locking+(2PL)+Protocol+in+DBMS+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Two-Phase Locking (2PL) Protocol in DBMS — Key Exam Summary",
      "bullets": [
        "Guarantees conflict serializability by dividing transaction execution into a Growing Phase (acquire locks) and Shrinking Phase (release locks).",
        "Strict 2PL holds all exclusive locks until commit to prevent cascading rollbacks.",
        "Master the core principle, standard trade-offs, and a concrete example of Two-Phase Locking (2PL) Protocol in DBMS for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Two-Phase Locking (2PL) Protocol in DBMS, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Guarantees conflict serializability by dividing transaction execution into a Growing Phase (acquire locks) and Shrinking Phase (release locks). Strict 2PL holds all exclusive locks until commit to prevent cascading rollbacks.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Guarantees conflict serializability by dividing transaction execution into a Growing Phase (acquire locks) and Shrinking Phase (release locks)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Strict 2PL holds all exclusive locks until commit to prevent cascading rollbacks."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Two-Phase Locking (2PL) Protocol in DBMS performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Two-Phase Locking (2PL) Protocol in DBMS to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Two-Phase Locking (2PL) Protocol in DBMS directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Guarantees conflict serializability by dividing transaction execution into a Growing Phase (acquire locks) and Shrinking Phase (release locks).",
        "Strict 2PL holds all exclusive locks until commit to prevent cascading rollbacks."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "conflict-serializability-and-precedence-graph",
    "title": "Conflict Serializability and Precedence Graph",
    "subject": "DBMS",
    "keywords": [
      "conflict serializability",
      "precedence graph",
      "serial schedule",
      "read write conflict"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Conflict Serializability and Precedence Graph — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Conflict+Serializability+and+Precedence+Graph+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Conflict Serializability and Precedence Graph — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Conflict+Serializability+and+Precedence+Graph+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Conflict Serializability and Precedence Graph — Key Exam Summary",
      "bullets": [
        "A concurrent schedule is conflict-serializable if it can be transformed into a serial schedule by swapping non-conflicting operations.",
        "A schedule is conflict-serializable if and only if its precedence (serialization) graph is acyclic.",
        "Master the core principle, standard trade-offs, and a concrete example of Conflict Serializability and Precedence Graph for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Conflict Serializability and Precedence Graph, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A concurrent schedule is conflict-serializable if it can be transformed into a serial schedule by swapping non-conflicting operations. A schedule is conflict-serializable if and only if its precedence (serialization) graph is acyclic.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A concurrent schedule is conflict-serializable if it can be transformed into a serial schedule by swapping non-conflicting operations."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "A schedule is conflict-serializable if and only if its precedence (serialization) graph is acyclic."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Conflict Serializability and Precedence Graph performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Conflict Serializability and Precedence Graph to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Conflict Serializability and Precedence Graph directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A concurrent schedule is conflict-serializable if it can be transformed into a serial schedule by swapping non-conflicting operations.",
        "A schedule is conflict-serializable if and only if its precedence (serialization) graph is acyclic."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "entity-relationship-er-model-and-cardinality",
    "title": "Entity-Relationship (ER) Model and Cardinality",
    "subject": "DBMS",
    "keywords": [
      "er diagram",
      "entity",
      "attribute",
      "relationship",
      "cardinality",
      "weak entity"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Entity-Relationship (ER) Model and Cardinality — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Entity-Relationship+(ER)+Model+and+Cardinality+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Entity-Relationship (ER) Model and Cardinality — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Entity-Relationship+(ER)+Model+and+Cardinality+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Entity-Relationship (ER) Model and Cardinality — Key Exam Summary",
      "bullets": [
        "Conceptual database design blueprint modeling entities, attributes, weak entities, and 1:1, 1:N, or M:N relationships.",
        "Weak entities depend on an owner entity via an identifying relationship and partial key.",
        "Master the core principle, standard trade-offs, and a concrete example of Entity-Relationship (ER) Model and Cardinality for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Entity-Relationship (ER) Model and Cardinality, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Conceptual database design blueprint modeling entities, attributes, weak entities, and 1:1, 1:N, or M:N relationships. Weak entities depend on an owner entity via an identifying relationship and partial key.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Conceptual database design blueprint modeling entities, attributes, weak entities, and 1:1, 1:N, or M:N relationships."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Weak entities depend on an owner entity via an identifying relationship and partial key."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Entity-Relationship (ER) Model and Cardinality performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Entity-Relationship (ER) Model and Cardinality to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Entity-Relationship (ER) Model and Cardinality directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Conceptual database design blueprint modeling entities, attributes, weak entities, and 1:1, 1:N, or M:N relationships.",
        "Weak entities depend on an owner entity via an identifying relationship and partial key."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "sql-joins-inner-left-right-full-and-cross-join",
    "title": "SQL Joins: Inner, Left, Right, Full, and Cross Join",
    "subject": "DBMS",
    "keywords": [
      "sql join",
      "inner join",
      "left join",
      "right join",
      "full outer join",
      "natural join"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "SQL Joins: Inner, Left, Right, Full, and Cross Join — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=SQL+Joins:+Inner,+Left,+Right,+Full,+and+Cross+Join+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "SQL Joins: Inner, Left, Right, Full, and Cross Join — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=SQL+Joins:+Inner,+Left,+Right,+Full,+and+Cross+Join+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "SQL Joins: Inner, Left, Right, Full, and Cross Join — Key Exam Summary",
      "bullets": [
        "Combines rows from two or more relational tables based on related column predicates.",
        "LEFT JOIN preserves all unmatched left-table rows with NULLs on the right side.",
        "Master the core principle, standard trade-offs, and a concrete example of SQL Joins: Inner, Left, Right, Full, and Cross Join for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of SQL Joins: Inner, Left, Right, Full, and Cross Join, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Combines rows from two or more relational tables based on related column predicates. LEFT JOIN preserves all unmatched left-table rows with NULLs on the right side.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Combines rows from two or more relational tables based on related column predicates."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "LEFT JOIN preserves all unmatched left-table rows with NULLs on the right side."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when SQL Joins: Inner, Left, Right, Full, and Cross Join performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply SQL Joins: Inner, Left, Right, Full, and Cross Join to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, SQL Joins: Inner, Left, Right, Full, and Cross Join directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Combines rows from two or more relational tables based on related column predicates.",
        "LEFT JOIN preserves all unmatched left-table rows with NULLs on the right side."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "relational-algebra-and-relational-calculus",
    "title": "Relational Algebra and Relational Calculus",
    "subject": "DBMS",
    "keywords": [
      "relational algebra",
      "selection",
      "projection",
      "cartesian product",
      "division operator",
      "tuple calculus"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Relational Algebra and Relational Calculus — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Relational+Algebra+and+Relational+Calculus+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Relational Algebra and Relational Calculus — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Relational+Algebra+and+Relational+Calculus+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Relational Algebra and Relational Calculus — Key Exam Summary",
      "bullets": [
        "Procedural query language using operators (σ, π, ⋈, ∪, −, ×) that form the mathematical foundation of SQL optimization.",
        "Relational Algebra is procedural (how to fetch), whereas Relational Calculus is declarative (what to fetch).",
        "Master the core principle, standard trade-offs, and a concrete example of Relational Algebra and Relational Calculus for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Relational Algebra and Relational Calculus, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Procedural query language using operators (σ, π, ⋈, ∪, −, ×) that form the mathematical foundation of SQL optimization. Relational Algebra is procedural (how to fetch), whereas Relational Calculus is declarative (what to fetch).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Procedural query language using operators (σ, π, ⋈, ∪, −, ×) that form the mathematical foundation of SQL optimization."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Relational Algebra is procedural (how to fetch), whereas Relational Calculus is declarative (what to fetch)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Relational Algebra and Relational Calculus performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Relational Algebra and Relational Calculus to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Relational Algebra and Relational Calculus directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Procedural query language using operators (σ, π, ⋈, ∪, −, ×) that form the mathematical foundation of SQL optimization.",
        "Relational Algebra is procedural (how to fetch), whereas Relational Calculus is declarative (what to fetch)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "functional-dependencies-and-armstrong-s-axioms",
    "title": "Functional Dependencies and Armstrong's Axioms",
    "subject": "DBMS",
    "keywords": [
      "functional dependency",
      "armstrong axioms",
      "attribute closure",
      "canonical cover",
      "candidate key"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Functional Dependencies and Armstrong's Axioms — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Functional+Dependencies+and+Armstrong's+Axioms+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Functional Dependencies and Armstrong's Axioms — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Functional+Dependencies+and+Armstrong's+Axioms+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Functional Dependencies and Armstrong's Axioms — Key Exam Summary",
      "bullets": [
        "A functional dependency X -> Y holds when attribute set X uniquely determines attribute set Y.",
        "Compute attribute closure X+ using Reflexivity, Augmentation, and Transitivity to find candidate keys.",
        "Master the core principle, standard trade-offs, and a concrete example of Functional Dependencies and Armstrong's Axioms for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Functional Dependencies and Armstrong's Axioms, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A functional dependency X -> Y holds when attribute set X uniquely determines attribute set Y. Compute attribute closure X+ using Reflexivity, Augmentation, and Transitivity to find candidate keys.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A functional dependency X -> Y holds when attribute set X uniquely determines attribute set Y."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Compute attribute closure X+ using Reflexivity, Augmentation, and Transitivity to find candidate keys."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Functional Dependencies and Armstrong's Axioms performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Functional Dependencies and Armstrong's Axioms to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Functional Dependencies and Armstrong's Axioms directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A functional dependency X -> Y holds when attribute set X uniquely determines attribute set Y.",
        "Compute attribute closure X+ using Reflexivity, Augmentation, and Transitivity to find candidate keys."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "lossless-join-and-dependency-preserving-decomposition",
    "title": "Lossless Join and Dependency Preserving Decomposition",
    "subject": "DBMS",
    "keywords": [
      "lossless join",
      "dependency preservation",
      "decomposition",
      "relational schema"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Lossless Join and Dependency Preserving Decomposition — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Lossless+Join+and+Dependency+Preserving+Decomposition+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Lossless Join and Dependency Preserving Decomposition — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Lossless+Join+and+Dependency+Preserving+Decomposition+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Lossless Join and Dependency Preserving Decomposition — Key Exam Summary",
      "bullets": [
        "Ensures decomposing a relation R into R1 and R2 never generates spurious tuples upon natural join.",
        "Decomposition is lossless if (R1 ∩ R2) -> R1 or (R1 ∩ R2) -> R2 is a valid functional dependency.",
        "Master the core principle, standard trade-offs, and a concrete example of Lossless Join and Dependency Preserving Decomposition for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Lossless Join and Dependency Preserving Decomposition, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Ensures decomposing a relation R into R1 and R2 never generates spurious tuples upon natural join. Decomposition is lossless if (R1 ∩ R2) -> R1 or (R1 ∩ R2) -> R2 is a valid functional dependency.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Ensures decomposing a relation R into R1 and R2 never generates spurious tuples upon natural join."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Decomposition is lossless if (R1 ∩ R2) -> R1 or (R1 ∩ R2) -> R2 is a valid functional dependency."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Lossless Join and Dependency Preserving Decomposition performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Lossless Join and Dependency Preserving Decomposition to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Lossless Join and Dependency Preserving Decomposition directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Ensures decomposing a relation R into R1 and R2 never generates spurious tuples upon natural join.",
        "Decomposition is lossless if (R1 ∩ R2) -> R1 or (R1 ∩ R2) -> R2 is a valid functional dependency."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "timestamp-ordering-concurrency-control",
    "title": "Timestamp Ordering Concurrency Control",
    "subject": "DBMS",
    "keywords": [
      "timestamp ordering",
      "thomas write rule",
      "concurrency control",
      "deadlock free"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Timestamp Ordering Concurrency Control — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Timestamp+Ordering+Concurrency+Control+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Timestamp Ordering Concurrency Control — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Timestamp+Ordering+Concurrency+Control+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Timestamp Ordering Concurrency Control — Key Exam Summary",
      "bullets": [
        "Orders transactions chronologically using unique entry timestamps without locking, eliminating deadlock completely.",
        "Uses R-timestamp(Q) and W-timestamp(Q) to reject and roll back out-of-order conflicting accesses.",
        "Master the core principle, standard trade-offs, and a concrete example of Timestamp Ordering Concurrency Control for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Timestamp Ordering Concurrency Control, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Orders transactions chronologically using unique entry timestamps without locking, eliminating deadlock completely. Uses R-timestamp(Q) and W-timestamp(Q) to reject and roll back out-of-order conflicting accesses.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Orders transactions chronologically using unique entry timestamps without locking, eliminating deadlock completely."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Uses R-timestamp(Q) and W-timestamp(Q) to reject and roll back out-of-order conflicting accesses."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Timestamp Ordering Concurrency Control performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Timestamp Ordering Concurrency Control to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Timestamp Ordering Concurrency Control directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Orders transactions chronologically using unique entry timestamps without locking, eliminating deadlock completely.",
        "Uses R-timestamp(Q) and W-timestamp(Q) to reject and roll back out-of-order conflicting accesses."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "multi-version-concurrency-control-mvcc",
    "title": "Multi-Version Concurrency Control (MVCC)",
    "subject": "DBMS",
    "keywords": [
      "mvcc",
      "snapshot isolation",
      "postgres",
      "mongodb",
      "concurrency"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Multi-Version Concurrency Control (MVCC) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Multi-Version+Concurrency+Control+(MVCC)+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Multi-Version Concurrency Control (MVCC) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Multi-Version+Concurrency+Control+(MVCC)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Multi-Version Concurrency Control (MVCC) — Key Exam Summary",
      "bullets": [
        "Maintains multiple immutable timestamped versions of data items so readers never block writers and writers never block readers.",
        "Powers modern high-throughput engines including PostgreSQL, Oracle, and MongoDB WiredTiger.",
        "Master the core principle, standard trade-offs, and a concrete example of Multi-Version Concurrency Control (MVCC) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Multi-Version Concurrency Control (MVCC), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Maintains multiple immutable timestamped versions of data items so readers never block writers and writers never block readers. Powers modern high-throughput engines including PostgreSQL, Oracle, and MongoDB WiredTiger.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Maintains multiple immutable timestamped versions of data items so readers never block writers and writers never block readers."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Powers modern high-throughput engines including PostgreSQL, Oracle, and MongoDB WiredTiger."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Multi-Version Concurrency Control (MVCC) performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Multi-Version Concurrency Control (MVCC) to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Multi-Version Concurrency Control (MVCC) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Maintains multiple immutable timestamped versions of data items so readers never block writers and writers never block readers.",
        "Powers modern high-throughput engines including PostgreSQL, Oracle, and MongoDB WiredTiger."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "database-recovery-aries-and-write-ahead-logging-wal",
    "title": "Database Recovery: ARIES and Write-Ahead Logging (WAL)",
    "subject": "DBMS",
    "keywords": [
      "wal",
      "write ahead logging",
      "aries",
      "checkpoint",
      "undo redo",
      "crash recovery"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Database Recovery: ARIES and Write-Ahead Logging (WAL) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Database+Recovery:+ARIES+and+Write-Ahead+Logging+(WAL)+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Database Recovery: ARIES and Write-Ahead Logging (WAL) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Database+Recovery:+ARIES+and+Write-Ahead+Logging+(WAL)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Database Recovery: ARIES and Write-Ahead Logging (WAL) — Key Exam Summary",
      "bullets": [
        "Write-Ahead Logging flushes log records to stable storage before modifying disk data pages.",
        "ARIES recovery runs in three passes after a crash: Analysis, Redo (repeat history), and Undo.",
        "Master the core principle, standard trade-offs, and a concrete example of Database Recovery: ARIES and Write-Ahead Logging (WAL) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Database Recovery: ARIES and Write-Ahead Logging (WAL), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Write-Ahead Logging flushes log records to stable storage before modifying disk data pages. ARIES recovery runs in three passes after a crash: Analysis, Redo (repeat history), and Undo.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Write-Ahead Logging flushes log records to stable storage before modifying disk data pages."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "ARIES recovery runs in three passes after a crash: Analysis, Redo (repeat history), and Undo."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Database Recovery: ARIES and Write-Ahead Logging (WAL) performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Database Recovery: ARIES and Write-Ahead Logging (WAL) to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Database Recovery: ARIES and Write-Ahead Logging (WAL) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Write-Ahead Logging flushes log records to stable storage before modifying disk data pages.",
        "ARIES recovery runs in three passes after a crash: Analysis, Redo (repeat history), and Undo."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cap-theorem-in-distributed-databases",
    "title": "CAP Theorem in Distributed Databases",
    "subject": "DBMS",
    "keywords": [
      "cap theorem",
      "consistency",
      "availability",
      "partition tolerance",
      "distributed database"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "CAP Theorem in Distributed Databases — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=CAP+Theorem+in+Distributed+Databases+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "CAP Theorem in Distributed Databases — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=CAP+Theorem+in+Distributed+Databases+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "CAP Theorem in Distributed Databases — Key Exam Summary",
      "bullets": [
        "States that a distributed data store can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance.",
        "Since network partitions are inevitable, systems trade off between CP (MongoDB/HBase) and AP (Cassandra/Dynamo).",
        "Master the core principle, standard trade-offs, and a concrete example of CAP Theorem in Distributed Databases for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of CAP Theorem in Distributed Databases, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "States that a distributed data store can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance. Since network partitions are inevitable, systems trade off between CP (MongoDB/HBase) and AP (Cassandra/Dynamo).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "States that a distributed data store can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Since network partitions are inevitable, systems trade off between CP (MongoDB/HBase) and AP (Cassandra/Dynamo)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when CAP Theorem in Distributed Databases performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply CAP Theorem in Distributed Databases to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, CAP Theorem in Distributed Databases directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "States that a distributed data store can simultaneously guarantee at most two of Consistency, Availability, and Partition Tolerance.",
        "Since network partitions are inevitable, systems trade off between CP (MongoDB/HBase) and AP (Cassandra/Dynamo)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "nosql-databases-document-key-value-columnar-and-graph",
    "title": "NoSQL Databases: Document, Key-Value, Columnar, and Graph",
    "subject": "DBMS",
    "keywords": [
      "nosql",
      "mongodb",
      "redis",
      "cassandra",
      "neo4j",
      "base properties"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "NoSQL Databases: Document, Key-Value, Columnar, and Graph — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=NoSQL+Databases:+Document,+Key-Value,+Columnar,+and+Graph+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "NoSQL Databases: Document, Key-Value, Columnar, and Graph — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=NoSQL+Databases:+Document,+Key-Value,+Columnar,+and+Graph+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "NoSQL Databases: Document, Key-Value, Columnar, and Graph — Key Exam Summary",
      "bullets": [
        "Non-relational databases designed for horizontal scale, flexible schemas, and high-velocity unstructured or semi-structured data.",
        "Follows BASE (Basically Available, Soft state, Eventual consistency) for elastic cloud scaling.",
        "Master the core principle, standard trade-offs, and a concrete example of NoSQL Databases: Document, Key-Value, Columnar, and Graph for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of NoSQL Databases: Document, Key-Value, Columnar, and Graph, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Non-relational databases designed for horizontal scale, flexible schemas, and high-velocity unstructured or semi-structured data. Follows BASE (Basically Available, Soft state, Eventual consistency) for elastic cloud scaling.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Non-relational databases designed for horizontal scale, flexible schemas, and high-velocity unstructured or semi-structured data."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Follows BASE (Basically Available, Soft state, Eventual consistency) for elastic cloud scaling."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when NoSQL Databases: Document, Key-Value, Columnar, and Graph performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply NoSQL Databases: Document, Key-Value, Columnar, and Graph to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, NoSQL Databases: Document, Key-Value, Columnar, and Graph directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Non-relational databases designed for horizontal scale, flexible schemas, and high-velocity unstructured or semi-structured data.",
        "Follows BASE (Basically Available, Soft state, Eventual consistency) for elastic cloud scaling."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "database-sharding-vs-replication",
    "title": "Database Sharding vs Replication",
    "subject": "DBMS",
    "keywords": [
      "sharding",
      "replication",
      "horizontal scaling",
      "master replica",
      "partitioning"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Database Sharding vs Replication — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Database+Sharding+vs+Replication+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Database Sharding vs Replication — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Database+Sharding+vs+Replication+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Database Sharding vs Replication — Key Exam Summary",
      "bullets": [
        "Replication copies the same dataset across nodes for read scalability and fault tolerance; sharding splits rows across nodes for write scale.",
        "Consistent hashing minimizes data movement when adding or removing database shards.",
        "Master the core principle, standard trade-offs, and a concrete example of Database Sharding vs Replication for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Database Sharding vs Replication, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Replication copies the same dataset across nodes for read scalability and fault tolerance; sharding splits rows across nodes for write scale. Consistent hashing minimizes data movement when adding or removing database shards.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Replication copies the same dataset across nodes for read scalability and fault tolerance; sharding splits rows across nodes for write scale."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Consistent hashing minimizes data movement when adding or removing database shards."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Database Sharding vs Replication performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Database Sharding vs Replication to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Database Sharding vs Replication directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Replication copies the same dataset across nodes for read scalability and fault tolerance; sharding splits rows across nodes for write scale.",
        "Consistent hashing minimizes data movement when adding or removing database shards."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "sql-window-functions-row-number-rank-dense-rank",
    "title": "SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK)",
    "subject": "DBMS",
    "keywords": [
      "window functions",
      "over",
      "partition by",
      "rank",
      "dense_rank",
      "row_number"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=SQL+Window+Functions+(ROW_NUMBER,+RANK,+DENSE_RANK)+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=SQL+Window+Functions+(ROW_NUMBER,+RANK,+DENSE_RANK)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) — Key Exam Summary",
      "bullets": [
        "Performs calculations across a sliding set of table rows related to the current row without collapsing rows like GROUP BY.",
        "RANK() leaves gaps after ties (1, 2, 2, 4), whereas DENSE_RANK() does not (1, 2, 2, 3).",
        "Master the core principle, standard trade-offs, and a concrete example of SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Performs calculations across a sliding set of table rows related to the current row without collapsing rows like GROUP BY. RANK() leaves gaps after ties (1, 2, 2, 4), whereas DENSE_RANK() does not (1, 2, 2, 3).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Performs calculations across a sliding set of table rows related to the current row without collapsing rows like GROUP BY."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "RANK() leaves gaps after ties (1, 2, 2, 4), whereas DENSE_RANK() does not (1, 2, 2, 3)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Performs calculations across a sliding set of table rows related to the current row without collapsing rows like GROUP BY.",
        "RANK() leaves gaps after ties (1, 2, 2, 4), whereas DENSE_RANK() does not (1, 2, 2, 3)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "views-and-materialized-views-in-sql",
    "title": "Views and Materialized Views in SQL",
    "subject": "DBMS",
    "keywords": [
      "view",
      "materialized view",
      "virtual table",
      "query caching",
      "sql"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Views and Materialized Views in SQL — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Views+and+Materialized+Views+in+SQL+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Views and Materialized Views in SQL — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Views+and+Materialized+Views+in+SQL+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Views and Materialized Views in SQL — Key Exam Summary",
      "bullets": [
        "A standard View is a stored virtual query re-evaluated on read; a Materialized View physically caches the result table on disk.",
        "Materialized views dramatically accelerate heavy analytics dashboards at the cost of periodic refresh.",
        "Master the core principle, standard trade-offs, and a concrete example of Views and Materialized Views in SQL for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Views and Materialized Views in SQL, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A standard View is a stored virtual query re-evaluated on read; a Materialized View physically caches the result table on disk. Materialized views dramatically accelerate heavy analytics dashboards at the cost of periodic refresh.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A standard View is a stored virtual query re-evaluated on read; a Materialized View physically caches the result table on disk."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Materialized views dramatically accelerate heavy analytics dashboards at the cost of periodic refresh."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Views and Materialized Views in SQL performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Views and Materialized Views in SQL to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Views and Materialized Views in SQL directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A standard View is a stored virtual query re-evaluated on read; a Materialized View physically caches the result table on disk.",
        "Materialized views dramatically accelerate heavy analytics dashboards at the cost of periodic refresh."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "database-triggers-and-stored-procedures",
    "title": "Database Triggers and Stored Procedures",
    "subject": "DBMS",
    "keywords": [
      "trigger",
      "stored procedure",
      "plsql",
      "automation",
      "audit log"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Database Triggers and Stored Procedures — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Database+Triggers+and+Stored+Procedures+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Database Triggers and Stored Procedures — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Database+Triggers+and+Stored+Procedures+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Database Triggers and Stored Procedures — Key Exam Summary",
      "bullets": [
        "Stored procedures are precompiled server-side SQL routines; triggers execute automatically on INSERT, UPDATE, or DELETE events.",
        "Triggers enforce complex cross-table auditing and integrity rules automatically.",
        "Master the core principle, standard trade-offs, and a concrete example of Database Triggers and Stored Procedures for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Database Triggers and Stored Procedures, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Stored procedures are precompiled server-side SQL routines; triggers execute automatically on INSERT, UPDATE, or DELETE events. Triggers enforce complex cross-table auditing and integrity rules automatically.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Stored procedures are precompiled server-side SQL routines; triggers execute automatically on INSERT, UPDATE, or DELETE events."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Triggers enforce complex cross-table auditing and integrity rules automatically."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Database Triggers and Stored Procedures performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Database Triggers and Stored Procedures to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Database Triggers and Stored Procedures directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Stored procedures are precompiled server-side SQL routines; triggers execute automatically on INSERT, UPDATE, or DELETE events.",
        "Triggers enforce complex cross-table auditing and integrity rules automatically."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "primary-candidate-super-foreign-and-alternate-keys",
    "title": "Primary, Candidate, Super, Foreign, and Alternate Keys",
    "subject": "DBMS",
    "keywords": [
      "primary key",
      "candidate key",
      "super key",
      "foreign key",
      "referential integrity"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Primary, Candidate, Super, Foreign, and Alternate Keys — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Primary,+Candidate,+Super,+Foreign,+and+Alternate+Keys+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Primary, Candidate, Super, Foreign, and Alternate Keys — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Primary,+Candidate,+Super,+Foreign,+and+Alternate+Keys+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Primary, Candidate, Super, Foreign, and Alternate Keys — Key Exam Summary",
      "bullets": [
        "Super key uniquely identifies a tuple; a Candidate key is a minimal super key; the chosen candidate key becomes the Primary key.",
        "Foreign keys enforce referential integrity between child and parent tables.",
        "Master the core principle, standard trade-offs, and a concrete example of Primary, Candidate, Super, Foreign, and Alternate Keys for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Primary, Candidate, Super, Foreign, and Alternate Keys, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Super key uniquely identifies a tuple; a Candidate key is a minimal super key; the chosen candidate key becomes the Primary key. Foreign keys enforce referential integrity between child and parent tables.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Super key uniquely identifies a tuple; a Candidate key is a minimal super key; the chosen candidate key becomes the Primary key."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Foreign keys enforce referential integrity between child and parent tables."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Primary, Candidate, Super, Foreign, and Alternate Keys performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Primary, Candidate, Super, Foreign, and Alternate Keys to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Primary, Candidate, Super, Foreign, and Alternate Keys directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Super key uniquely identifies a tuple; a Candidate key is a minimal super key; the chosen candidate key becomes the Primary key.",
        "Foreign keys enforce referential integrity between child and parent tables."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "clustered-vs-non-clustered-index",
    "title": "Clustered vs Non-Clustered Index",
    "subject": "DBMS",
    "keywords": [
      "clustered index",
      "non clustered index",
      "secondary index",
      "table scan"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Clustered vs Non-Clustered Index — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Clustered+vs+Non-Clustered+Index+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Clustered vs Non-Clustered Index — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Clustered+vs+Non-Clustered+Index+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Clustered vs Non-Clustered Index — Key Exam Summary",
      "bullets": [
        "A clustered index dictates the physical sort order of rows on disk (only one per table); non-clustered indexes store separate pointer structures.",
        "Clustered indexes make range scans on primary keys extremely fast.",
        "Master the core principle, standard trade-offs, and a concrete example of Clustered vs Non-Clustered Index for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Clustered vs Non-Clustered Index, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A clustered index dictates the physical sort order of rows on disk (only one per table); non-clustered indexes store separate pointer structures. Clustered indexes make range scans on primary keys extremely fast.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A clustered index dictates the physical sort order of rows on disk (only one per table); non-clustered indexes store separate pointer structures."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Clustered indexes make range scans on primary keys extremely fast."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Clustered vs Non-Clustered Index performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Clustered vs Non-Clustered Index to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Clustered vs Non-Clustered Index directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A clustered index dictates the physical sort order of rows on disk (only one per table); non-clustered indexes store separate pointer structures.",
        "Clustered indexes make range scans on primary keys extremely fast."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "query-optimization-and-execution-plans",
    "title": "Query Optimization and Execution Plans",
    "subject": "DBMS",
    "keywords": [
      "query optimizer",
      "execution plan",
      "cost based optimizer",
      "explain analyze",
      "join ordering"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Query Optimization and Execution Plans — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Query+Optimization+and+Execution+Plans+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Query Optimization and Execution Plans — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Query+Optimization+and+Execution+Plans+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Query Optimization and Execution Plans — Key Exam Summary",
      "bullets": [
        "The Cost-Based Optimizer (CBO) evaluates relational algebra equivalences, index statistics, and join orders to pick the lowest-I/O plan.",
        "Pushing selections (WHERE) and projections down the query tree reduces intermediate join sizes.",
        "Master the core principle, standard trade-offs, and a concrete example of Query Optimization and Execution Plans for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Query Optimization and Execution Plans, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "The Cost-Based Optimizer (CBO) evaluates relational algebra equivalences, index statistics, and join orders to pick the lowest-I/O plan. Pushing selections (WHERE) and projections down the query tree reduces intermediate join sizes.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "The Cost-Based Optimizer (CBO) evaluates relational algebra equivalences, index statistics, and join orders to pick the lowest-I/O plan."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Pushing selections (WHERE) and projections down the query tree reduces intermediate join sizes."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Query Optimization and Execution Plans performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Query Optimization and Execution Plans to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Query Optimization and Execution Plans directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "The Cost-Based Optimizer (CBO) evaluates relational algebra equivalences, index statistics, and join orders to pick the lowest-I/O plan.",
        "Pushing selections (WHERE) and projections down the query tree reduces intermediate join sizes."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "deadlock-handling-in-distributed-relational-databases",
    "title": "Deadlock Handling in Distributed & Relational Databases",
    "subject": "DBMS",
    "keywords": [
      "wait die",
      "wound wait",
      "wait for graph",
      "database deadlock"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Deadlock Handling in Distributed & Relational Databases — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Deadlock+Handling+in+Distributed+&+Relational+Databases+DBMS+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Deadlock Handling in Distributed & Relational Databases — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Deadlock+Handling+in+Distributed+&+Relational+Databases+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Deadlock Handling in Distributed & Relational Databases — Key Exam Summary",
      "bullets": [
        "Databases prevent or resolve deadlocks using Wait-For Graphs or timestamp schemes like Wait-Die (non-preemptive) and Wound-Wait (preemptive).",
        "Victim selection rolls back the transaction with the fewest completed writes.",
        "Master the core principle, standard trade-offs, and a concrete example of Deadlock Handling in Distributed & Relational Databases for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Deadlock Handling in Distributed & Relational Databases, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Databases prevent or resolve deadlocks using Wait-For Graphs or timestamp schemes like Wait-Die (non-preemptive) and Wound-Wait (preemptive). Victim selection rolls back the transaction with the fewest completed writes.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Databases prevent or resolve deadlocks using Wait-For Graphs or timestamp schemes like Wait-Die (non-preemptive) and Wound-Wait (preemptive)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Victim selection rolls back the transaction with the fewest completed writes."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Deadlock Handling in Distributed & Relational Databases performs best in DBMS, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Deadlock Handling in Distributed & Relational Databases to a standard DBMS problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In DBMS, Deadlock Handling in Distributed & Relational Databases directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Databases prevent or resolve deadlocks using Wait-For Graphs or timestamp schemes like Wait-Die (non-preemptive) and Wound-Wait (preemptive).",
        "Victim selection rolls back the transaction with the fewest completed writes."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "merge-sort-and-quick-sort-comparison",
    "title": "Merge Sort and Quick Sort Comparison",
    "subject": "Data Structures",
    "keywords": [
      "merge sort",
      "quick sort",
      "divide and conquer",
      "pivot",
      "sorting",
      "time complexity"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Merge Sort and Quick Sort Comparison — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Merge+Sort+and+Quick+Sort+Comparison+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Merge Sort and Quick Sort Comparison — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Merge+Sort+and+Quick+Sort+Comparison+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Merge Sort and Quick Sort Comparison — Key Exam Summary",
      "bullets": [
        "Both use Divide and Conquer: Merge Sort guarantees stable O(n log n) time using O(n) extra space; Quick Sort sorts in-place in O(n log n) average time.",
        "Randomized pivot selection prevents Quick Sort from degrading to O(n²) on already-sorted arrays.",
        "Master the core principle, standard trade-offs, and a concrete example of Merge Sort and Quick Sort Comparison for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Merge Sort and Quick Sort Comparison, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Both use Divide and Conquer: Merge Sort guarantees stable O(n log n) time using O(n) extra space; Quick Sort sorts in-place in O(n log n) average time. Randomized pivot selection prevents Quick Sort from degrading to O(n²) on already-sorted arrays.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Both use Divide and Conquer: Merge Sort guarantees stable O(n log n) time using O(n) extra space; Quick Sort sorts in-place in O(n log n) average time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Randomized pivot selection prevents Quick Sort from degrading to O(n²) on already-sorted arrays."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Merge Sort and Quick Sort Comparison performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Merge Sort and Quick Sort Comparison to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Merge Sort and Quick Sort Comparison directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Both use Divide and Conquer: Merge Sort guarantees stable O(n log n) time using O(n) extra space; Quick Sort sorts in-place in O(n log n) average time.",
        "Randomized pivot selection prevents Quick Sort from degrading to O(n²) on already-sorted arrays."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "heap-data-structure-and-heap-sort",
    "title": "Heap Data Structure and Heap Sort",
    "subject": "Data Structures",
    "keywords": [
      "heap",
      "min heap",
      "max heap",
      "priority queue",
      "heapify",
      "heap sort"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Heap Data Structure and Heap Sort — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Heap+Data+Structure+and+Heap+Sort+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Heap Data Structure and Heap Sort — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Heap+Data+Structure+and+Heap+Sort+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Heap Data Structure and Heap Sort — Key Exam Summary",
      "bullets": [
        "A binary heap is a complete binary tree satisfying the heap-order property, enabling O(1) peek and O(log n) insert/extract.",
        "Bottom-up Floyd build-heap constructs a heap from an unsorted array in linear O(n) time.",
        "Master the core principle, standard trade-offs, and a concrete example of Heap Data Structure and Heap Sort for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Heap Data Structure and Heap Sort, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A binary heap is a complete binary tree satisfying the heap-order property, enabling O(1) peek and O(log n) insert/extract. Bottom-up Floyd build-heap constructs a heap from an unsorted array in linear O(n) time.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A binary heap is a complete binary tree satisfying the heap-order property, enabling O(1) peek and O(log n) insert/extract."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Bottom-up Floyd build-heap constructs a heap from an unsorted array in linear O(n) time."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Heap Data Structure and Heap Sort performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Heap Data Structure and Heap Sort to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Heap Data Structure and Heap Sort directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A binary heap is a complete binary tree satisfying the heap-order property, enabling O(1) peek and O(log n) insert/extract.",
        "Bottom-up Floyd build-heap constructs a heap from an unsorted array in linear O(n) time."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "hash-tables-and-collision-resolution-chaining-vs-open-addressing",
    "title": "Hash Tables and Collision Resolution (Chaining vs Open Addressing)",
    "subject": "Data Structures",
    "keywords": [
      "hash table",
      "hashing",
      "collision",
      "chaining",
      "linear probing",
      "load factor"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Hash Tables and Collision Resolution (Chaining vs Open Addressing) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Hash+Tables+and+Collision+Resolution+(Chaining+vs+Open+Addressing)+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Hash Tables and Collision Resolution (Chaining vs Open Addressing) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Hash+Tables+and+Collision+Resolution+(Chaining+vs+Open+Addressing)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Hash Tables and Collision Resolution (Chaining vs Open Addressing) — Key Exam Summary",
      "bullets": [
        "Maps keys to array indices in O(1) average time via a hash function, handling collisions via linked chains or probing.",
        "Rehashing doubles table capacity when load factor α = n/m exceeds 0.75.",
        "Master the core principle, standard trade-offs, and a concrete example of Hash Tables and Collision Resolution (Chaining vs Open Addressing) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Hash Tables and Collision Resolution (Chaining vs Open Addressing), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Maps keys to array indices in O(1) average time via a hash function, handling collisions via linked chains or probing. Rehashing doubles table capacity when load factor α = n/m exceeds 0.75.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Maps keys to array indices in O(1) average time via a hash function, handling collisions via linked chains or probing."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Rehashing doubles table capacity when load factor α = n/m exceeds 0.75."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Hash Tables and Collision Resolution (Chaining vs Open Addressing) performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Hash Tables and Collision Resolution (Chaining vs Open Addressing) to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Hash Tables and Collision Resolution (Chaining vs Open Addressing) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Maps keys to array indices in O(1) average time via a hash function, handling collisions via linked chains or probing.",
        "Rehashing doubles table capacity when load factor α = n/m exceeds 0.75."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dijkstra-s-shortest-path-algorithm",
    "title": "Dijkstra's Shortest Path Algorithm",
    "subject": "Data Structures",
    "keywords": [
      "dijkstra",
      "shortest path",
      "greedy",
      "priority queue",
      "weighted graph"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Dijkstra's Shortest Path Algorithm — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Dijkstra's+Shortest+Path+Algorithm+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Dijkstra's Shortest Path Algorithm — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Dijkstra's+Shortest+Path+Algorithm+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Dijkstra's Shortest Path Algorithm — Key Exam Summary",
      "bullets": [
        "Greedy single-source shortest path algorithm for graphs with non-negative edge weights, running in O((V + E) log V) with a min-heap.",
        "Fails on negative edge weights—use Bellman-Ford when negative weights exist.",
        "Master the core principle, standard trade-offs, and a concrete example of Dijkstra's Shortest Path Algorithm for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Dijkstra's Shortest Path Algorithm, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Greedy single-source shortest path algorithm for graphs with non-negative edge weights, running in O((V + E) log V) with a min-heap. Fails on negative edge weights—use Bellman-Ford when negative weights exist.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Greedy single-source shortest path algorithm for graphs with non-negative edge weights, running in O((V + E) log V) with a min-heap."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Fails on negative edge weights—use Bellman-Ford when negative weights exist."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Dijkstra's Shortest Path Algorithm performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Dijkstra's Shortest Path Algorithm to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Dijkstra's Shortest Path Algorithm directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Greedy single-source shortest path algorithm for graphs with non-negative edge weights, running in O((V + E) log V) with a min-heap.",
        "Fails on negative edge weights—use Bellman-Ford when negative weights exist."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "bellman-ford-and-floyd-warshall-shortest-path",
    "title": "Bellman-Ford and Floyd-Warshall Shortest Path",
    "subject": "Data Structures",
    "keywords": [
      "bellman ford",
      "floyd warshall",
      "negative cycle",
      "all pairs shortest path",
      "dynamic programming"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Bellman-Ford and Floyd-Warshall Shortest Path — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Bellman-Ford+and+Floyd-Warshall+Shortest+Path+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Bellman-Ford and Floyd-Warshall Shortest Path — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Bellman-Ford+and+Floyd-Warshall+Shortest+Path+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Bellman-Ford and Floyd-Warshall Shortest Path — Key Exam Summary",
      "bullets": [
        "Bellman-Ford relaxes all edges V-1 times in O(V·E) and detects negative cycles; Floyd-Warshall finds all-pairs shortest paths in O(V³).",
        "Floyd-Warshall uses dynamic programming recurrence dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).",
        "Master the core principle, standard trade-offs, and a concrete example of Bellman-Ford and Floyd-Warshall Shortest Path for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Bellman-Ford and Floyd-Warshall Shortest Path, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Bellman-Ford relaxes all edges V-1 times in O(V·E) and detects negative cycles; Floyd-Warshall finds all-pairs shortest paths in O(V³). Floyd-Warshall uses dynamic programming recurrence dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Bellman-Ford relaxes all edges V-1 times in O(V·E) and detects negative cycles; Floyd-Warshall finds all-pairs shortest paths in O(V³)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Floyd-Warshall uses dynamic programming recurrence dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Bellman-Ford and Floyd-Warshall Shortest Path performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Bellman-Ford and Floyd-Warshall Shortest Path to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Bellman-Ford and Floyd-Warshall Shortest Path directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Bellman-Ford relaxes all edges V-1 times in O(V·E) and detects negative cycles; Floyd-Warshall finds all-pairs shortest paths in O(V³).",
        "Floyd-Warshall uses dynamic programming recurrence dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "minimum-spanning-tree-kruskal-s-and-prim-s-algorithms",
    "title": "Minimum Spanning Tree: Kruskal's and Prim's Algorithms",
    "subject": "Data Structures",
    "keywords": [
      "mst",
      "minimum spanning tree",
      "kruskal",
      "prim",
      "disjoint set",
      "union find"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Minimum Spanning Tree: Kruskal's and Prim's Algorithms — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Minimum+Spanning+Tree:+Kruskal's+and+Prim's+Algorithms+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Minimum Spanning Tree: Kruskal's and Prim's Algorithms — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Minimum+Spanning+Tree:+Kruskal's+and+Prim's+Algorithms+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Minimum Spanning Tree: Kruskal's and Prim's Algorithms — Key Exam Summary",
      "bullets": [
        "Connects all V vertices of a weighted undirected graph with V-1 edges of minimum total weight and no cycles.",
        "Kruskal sorts edges and uses Union-Find (great for sparse graphs); Prim grows a single tree from a start vertex (great for dense graphs).",
        "Master the core principle, standard trade-offs, and a concrete example of Minimum Spanning Tree: Kruskal's and Prim's Algorithms for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Minimum Spanning Tree: Kruskal's and Prim's Algorithms, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Connects all V vertices of a weighted undirected graph with V-1 edges of minimum total weight and no cycles. Kruskal sorts edges and uses Union-Find (great for sparse graphs); Prim grows a single tree from a start vertex (great for dense graphs).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Connects all V vertices of a weighted undirected graph with V-1 edges of minimum total weight and no cycles."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Kruskal sorts edges and uses Union-Find (great for sparse graphs); Prim grows a single tree from a start vertex (great for dense graphs)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Minimum Spanning Tree: Kruskal's and Prim's Algorithms performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Minimum Spanning Tree: Kruskal's and Prim's Algorithms to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Minimum Spanning Tree: Kruskal's and Prim's Algorithms directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Connects all V vertices of a weighted undirected graph with V-1 edges of minimum total weight and no cycles.",
        "Kruskal sorts edges and uses Union-Find (great for sparse graphs); Prim grows a single tree from a start vertex (great for dense graphs)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "disjoint-set-union-union-find-with-path-compression",
    "title": "Disjoint Set Union (Union-Find) with Path Compression",
    "subject": "Data Structures",
    "keywords": [
      "union find",
      "disjoint set",
      "path compression",
      "union by rank",
      "inverse ackermann"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Disjoint Set Union (Union-Find) with Path Compression — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Disjoint+Set+Union+(Union-Find)+with+Path+Compression+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Disjoint Set Union (Union-Find) with Path Compression — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Disjoint+Set+Union+(Union-Find)+with+Path+Compression+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Disjoint Set Union (Union-Find) with Path Compression — Key Exam Summary",
      "bullets": [
        "Tracks dynamic connected components and cycle detection in near-constant O(α(n)) amortized time per operation.",
        "Combining Union by Rank with Path Compression flattens trees almost completely.",
        "Master the core principle, standard trade-offs, and a concrete example of Disjoint Set Union (Union-Find) with Path Compression for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Disjoint Set Union (Union-Find) with Path Compression, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Tracks dynamic connected components and cycle detection in near-constant O(α(n)) amortized time per operation. Combining Union by Rank with Path Compression flattens trees almost completely.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Tracks dynamic connected components and cycle detection in near-constant O(α(n)) amortized time per operation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Combining Union by Rank with Path Compression flattens trees almost completely."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Disjoint Set Union (Union-Find) with Path Compression performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Disjoint Set Union (Union-Find) with Path Compression to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Disjoint Set Union (Union-Find) with Path Compression directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Tracks dynamic connected components and cycle detection in near-constant O(α(n)) amortized time per operation.",
        "Combining Union by Rank with Path Compression flattens trees almost completely."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "topological-sorting-of-a-directed-acyclic-graph-dag",
    "title": "Topological Sorting of a Directed Acyclic Graph (DAG)",
    "subject": "Data Structures",
    "keywords": [
      "topological sort",
      "dag",
      "kahn algorithm",
      "indegree",
      "dependency resolution"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Topological Sorting of a Directed Acyclic Graph (DAG) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Topological+Sorting+of+a+Directed+Acyclic+Graph+(DAG)+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Topological Sorting of a Directed Acyclic Graph (DAG) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Topological+Sorting+of+a+Directed+Acyclic+Graph+(DAG)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Topological Sorting of a Directed Acyclic Graph (DAG) — Key Exam Summary",
      "bullets": [
        "Linearly orders vertices of a DAG such that for every directed edge u -> v, vertex u comes before v.",
        "Computed in O(V + E) via DFS post-order reversal or Kahn's in-degree queue algorithm.",
        "Master the core principle, standard trade-offs, and a concrete example of Topological Sorting of a Directed Acyclic Graph (DAG) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Topological Sorting of a Directed Acyclic Graph (DAG), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Linearly orders vertices of a DAG such that for every directed edge u -> v, vertex u comes before v. Computed in O(V + E) via DFS post-order reversal or Kahn's in-degree queue algorithm.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Linearly orders vertices of a DAG such that for every directed edge u -> v, vertex u comes before v."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Computed in O(V + E) via DFS post-order reversal or Kahn's in-degree queue algorithm."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Topological Sorting of a Directed Acyclic Graph (DAG) performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Topological Sorting of a Directed Acyclic Graph (DAG) to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Topological Sorting of a Directed Acyclic Graph (DAG) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Linearly orders vertices of a DAG such that for every directed edge u -> v, vertex u comes before v.",
        "Computed in O(V + E) via DFS post-order reversal or Kahn's in-degree queue algorithm."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "trie-prefix-tree-data-structure",
    "title": "Trie (Prefix Tree) Data Structure",
    "subject": "Data Structures",
    "keywords": [
      "trie",
      "prefix tree",
      "autocomplete",
      "string search",
      "dictionary"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Trie (Prefix Tree) Data Structure — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Trie+(Prefix+Tree)+Data+Structure+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Trie (Prefix Tree) Data Structure — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Trie+(Prefix+Tree)+Data+Structure+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Trie (Prefix Tree) Data Structure — Key Exam Summary",
      "bullets": [
        "Tree-based structure storing strings character by character along root-to-node paths for O(L) prefix search and autocomplete.",
        "Lookup time depends only on word length L, independent of how many millions of words are stored.",
        "Master the core principle, standard trade-offs, and a concrete example of Trie (Prefix Tree) Data Structure for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Trie (Prefix Tree) Data Structure, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Tree-based structure storing strings character by character along root-to-node paths for O(L) prefix search and autocomplete. Lookup time depends only on word length L, independent of how many millions of words are stored.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Tree-based structure storing strings character by character along root-to-node paths for O(L) prefix search and autocomplete."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Lookup time depends only on word length L, independent of how many millions of words are stored."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Trie (Prefix Tree) Data Structure performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Trie (Prefix Tree) Data Structure to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Trie (Prefix Tree) Data Structure directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Tree-based structure storing strings character by character along root-to-node paths for O(L) prefix search and autocomplete.",
        "Lookup time depends only on word length L, independent of how many millions of words are stored."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "segment-tree-and-fenwick-tree-binary-indexed-tree",
    "title": "Segment Tree and Fenwick Tree (Binary Indexed Tree)",
    "subject": "Data Structures",
    "keywords": [
      "segment tree",
      "fenwick tree",
      "binary indexed tree",
      "range query",
      "lazy propagation"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Segment Tree and Fenwick Tree (Binary Indexed Tree) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Segment+Tree+and+Fenwick+Tree+(Binary+Indexed+Tree)+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Segment Tree and Fenwick Tree (Binary Indexed Tree) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Segment+Tree+and+Fenwick+Tree+(Binary+Indexed+Tree)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Segment Tree and Fenwick Tree (Binary Indexed Tree) — Key Exam Summary",
      "bullets": [
        "Answers dynamic range sum/min/max queries and point or range updates in O(log n) time.",
        "Lazy propagation defers subtree updates during range modifications to maintain O(log n) efficiency.",
        "Master the core principle, standard trade-offs, and a concrete example of Segment Tree and Fenwick Tree (Binary Indexed Tree) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Segment Tree and Fenwick Tree (Binary Indexed Tree), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Answers dynamic range sum/min/max queries and point or range updates in O(log n) time. Lazy propagation defers subtree updates during range modifications to maintain O(log n) efficiency.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Answers dynamic range sum/min/max queries and point or range updates in O(log n) time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Lazy propagation defers subtree updates during range modifications to maintain O(log n) efficiency."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Segment Tree and Fenwick Tree (Binary Indexed Tree) performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Segment Tree and Fenwick Tree (Binary Indexed Tree) to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Segment Tree and Fenwick Tree (Binary Indexed Tree) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Answers dynamic range sum/min/max queries and point or range updates in O(log n) time.",
        "Lazy propagation defers subtree updates during range modifications to maintain O(log n) efficiency."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "red-black-trees-vs-avl-trees",
    "title": "Red-Black Trees vs AVL Trees",
    "subject": "Data Structures",
    "keywords": [
      "red black tree",
      "avl tree",
      "self balancing bst",
      "rotations",
      "c++ map"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Red-Black Trees vs AVL Trees — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Red-Black+Trees+vs+AVL+Trees+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Red-Black Trees vs AVL Trees — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Red-Black+Trees+vs+AVL+Trees+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Red-Black Trees vs AVL Trees — Key Exam Summary",
      "bullets": [
        "Red-Black trees use node color invariants to bound height ≤ 2·log2(n+1), performing at most 2 rotations on insert.",
        "AVL trees are more strictly balanced (faster reads); Red-Black trees require fewer rotations on writes (used in C++ std::map and Linux CFS).",
        "Master the core principle, standard trade-offs, and a concrete example of Red-Black Trees vs AVL Trees for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Red-Black Trees vs AVL Trees, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Red-Black trees use node color invariants to bound height ≤ 2·log2(n+1), performing at most 2 rotations on insert. AVL trees are more strictly balanced (faster reads); Red-Black trees require fewer rotations on writes (used in C++ std::map and Linux CFS).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Red-Black trees use node color invariants to bound height ≤ 2·log2(n+1), performing at most 2 rotations on insert."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "AVL trees are more strictly balanced (faster reads); Red-Black trees require fewer rotations on writes (used in C++ std::map and Linux CFS)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Red-Black Trees vs AVL Trees performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Red-Black Trees vs AVL Trees to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Red-Black Trees vs AVL Trees directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Red-Black trees use node color invariants to bound height ≤ 2·log2(n+1), performing at most 2 rotations on insert.",
        "AVL trees are more strictly balanced (faster reads); Red-Black trees require fewer rotations on writes (used in C++ std::map and Linux CFS)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "knuth-morris-pratt-kmp-and-rabin-karp-string-matching",
    "title": "Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching",
    "subject": "Data Structures",
    "keywords": [
      "kmp",
      "rabin karp",
      "string matching",
      "lps array",
      "rolling hash"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Knuth-Morris-Pratt+(KMP)+and+Rabin-Karp+String+Matching+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Knuth-Morris-Pratt+(KMP)+and+Rabin-Karp+String+Matching+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching — Key Exam Summary",
      "bullets": [
        "KMP searches for a pattern of length M in text of length N in strict O(N + M) time using the Longest Prefix Suffix (LPS) table.",
        "Rabin-Karp uses a polynomial rolling hash and excels at multi-pattern plagiarism detection.",
        "Master the core principle, standard trade-offs, and a concrete example of Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "KMP searches for a pattern of length M in text of length N in strict O(N + M) time using the Longest Prefix Suffix (LPS) table. Rabin-Karp uses a polynomial rolling hash and excels at multi-pattern plagiarism detection.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "KMP searches for a pattern of length M in text of length N in strict O(N + M) time using the Longest Prefix Suffix (LPS) table."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Rabin-Karp uses a polynomial rolling hash and excels at multi-pattern plagiarism detection."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Knuth-Morris-Pratt (KMP) and Rabin-Karp String Matching directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "KMP searches for a pattern of length M in text of length N in strict O(N + M) time using the Longest Prefix Suffix (LPS) table.",
        "Rabin-Karp uses a polynomial rolling hash and excels at multi-pattern plagiarism detection."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "longest-common-subsequence-lcs-and-edit-distance",
    "title": "Longest Common Subsequence (LCS) and Edit Distance",
    "subject": "Data Structures",
    "keywords": [
      "lcs",
      "longest common subsequence",
      "edit distance",
      "levenshtein",
      "dynamic programming"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Longest Common Subsequence (LCS) and Edit Distance — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Longest+Common+Subsequence+(LCS)+and+Edit+Distance+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Longest Common Subsequence (LCS) and Edit Distance — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Longest+Common+Subsequence+(LCS)+and+Edit+Distance+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Longest Common Subsequence (LCS) and Edit Distance — Key Exam Summary",
      "bullets": [
        "Classic 2D Dynamic Programming problems comparing sequence similarity in O(n·m) time.",
        "Powers Git diff tools, DNA sequence alignment, and spell-checker suggestions.",
        "Master the core principle, standard trade-offs, and a concrete example of Longest Common Subsequence (LCS) and Edit Distance for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Longest Common Subsequence (LCS) and Edit Distance, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Classic 2D Dynamic Programming problems comparing sequence similarity in O(n·m) time. Powers Git diff tools, DNA sequence alignment, and spell-checker suggestions.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Classic 2D Dynamic Programming problems comparing sequence similarity in O(n·m) time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Powers Git diff tools, DNA sequence alignment, and spell-checker suggestions."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Longest Common Subsequence (LCS) and Edit Distance performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Longest Common Subsequence (LCS) and Edit Distance to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Longest Common Subsequence (LCS) and Edit Distance directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Classic 2D Dynamic Programming problems comparing sequence similarity in O(n·m) time.",
        "Powers Git diff tools, DNA sequence alignment, and spell-checker suggestions."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "0-1-knapsack-vs-fractional-knapsack",
    "title": "0/1 Knapsack vs Fractional Knapsack",
    "subject": "Data Structures",
    "keywords": [
      "knapsack",
      "0/1 knapsack",
      "fractional knapsack",
      "greedy vs dp"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "0/1 Knapsack vs Fractional Knapsack — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=0/1+Knapsack+vs+Fractional+Knapsack+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "0/1 Knapsack vs Fractional Knapsack — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=0/1+Knapsack+vs+Fractional+Knapsack+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "0/1 Knapsack vs Fractional Knapsack — Key Exam Summary",
      "bullets": [
        "Fractional Knapsack allows splitting items and is solved optimally by Greedy value-to-weight ratio; 0/1 Knapsack requires Dynamic Programming.",
        "Greedy fails on 0/1 Knapsack because indivisible items leave suboptimal empty capacity.",
        "Master the core principle, standard trade-offs, and a concrete example of 0/1 Knapsack vs Fractional Knapsack for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of 0/1 Knapsack vs Fractional Knapsack, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Fractional Knapsack allows splitting items and is solved optimally by Greedy value-to-weight ratio; 0/1 Knapsack requires Dynamic Programming. Greedy fails on 0/1 Knapsack because indivisible items leave suboptimal empty capacity.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Fractional Knapsack allows splitting items and is solved optimally by Greedy value-to-weight ratio; 0/1 Knapsack requires Dynamic Programming."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Greedy fails on 0/1 Knapsack because indivisible items leave suboptimal empty capacity."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when 0/1 Knapsack vs Fractional Knapsack performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply 0/1 Knapsack vs Fractional Knapsack to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, 0/1 Knapsack vs Fractional Knapsack directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Fractional Knapsack allows splitting items and is solved optimally by Greedy value-to-weight ratio; 0/1 Knapsack requires Dynamic Programming.",
        "Greedy fails on 0/1 Knapsack because indivisible items leave suboptimal empty capacity."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "backtracking-n-queens-and-sudoku-solver",
    "title": "Backtracking: N-Queens and Sudoku Solver",
    "subject": "Data Structures",
    "keywords": [
      "backtracking",
      "n queens",
      "state space tree",
      "pruning",
      "recursion"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Backtracking: N-Queens and Sudoku Solver — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Backtracking:+N-Queens+and+Sudoku+Solver+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Backtracking: N-Queens and Sudoku Solver — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Backtracking:+N-Queens+and+Sudoku+Solver+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Backtracking: N-Queens and Sudoku Solver — Key Exam Summary",
      "bullets": [
        "Systematically explores candidate solutions via DFS and prunes invalid branches as soon as a constraint is violated.",
        "Bitmasking row, column, and diagonal occupancy accelerates N-Queens validation to O(1).",
        "Master the core principle, standard trade-offs, and a concrete example of Backtracking: N-Queens and Sudoku Solver for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Backtracking: N-Queens and Sudoku Solver, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Systematically explores candidate solutions via DFS and prunes invalid branches as soon as a constraint is violated. Bitmasking row, column, and diagonal occupancy accelerates N-Queens validation to O(1).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Systematically explores candidate solutions via DFS and prunes invalid branches as soon as a constraint is violated."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Bitmasking row, column, and diagonal occupancy accelerates N-Queens validation to O(1)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Backtracking: N-Queens and Sudoku Solver performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Backtracking: N-Queens and Sudoku Solver to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Backtracking: N-Queens and Sudoku Solver directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Systematically explores candidate solutions via DFS and prunes invalid branches as soon as a constraint is violated.",
        "Bitmasking row, column, and diagonal occupancy accelerates N-Queens validation to O(1)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "sliding-window-and-two-pointer-techniques",
    "title": "Sliding Window and Two-Pointer Techniques",
    "subject": "Data Structures",
    "keywords": [
      "sliding window",
      "two pointers",
      "subarray",
      "array optimization"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Sliding Window and Two-Pointer Techniques — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Sliding+Window+and+Two-Pointer+Techniques+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Sliding Window and Two-Pointer Techniques — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Sliding+Window+and+Two-Pointer+Techniques+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Sliding Window and Two-Pointer Techniques — Key Exam Summary",
      "bullets": [
        "Reduces nested O(n²) subarray or pair loops down to single-pass O(n) time by maintaining a dynamic window boundary.",
        "Ideal for longest substring without repeating characters, target-sum pairs, and container-with-most-water.",
        "Master the core principle, standard trade-offs, and a concrete example of Sliding Window and Two-Pointer Techniques for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Sliding Window and Two-Pointer Techniques, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Reduces nested O(n²) subarray or pair loops down to single-pass O(n) time by maintaining a dynamic window boundary. Ideal for longest substring without repeating characters, target-sum pairs, and container-with-most-water.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Reduces nested O(n²) subarray or pair loops down to single-pass O(n) time by maintaining a dynamic window boundary."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Ideal for longest substring without repeating characters, target-sum pairs, and container-with-most-water."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Sliding Window and Two-Pointer Techniques performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Sliding Window and Two-Pointer Techniques to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Sliding Window and Two-Pointer Techniques directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Reduces nested O(n²) subarray or pair loops down to single-pass O(n) time by maintaining a dynamic window boundary.",
        "Ideal for longest substring without repeating characters, target-sum pairs, and container-with-most-water."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "monotonic-stack-and-next-greater-element",
    "title": "Monotonic Stack and Next Greater Element",
    "subject": "Data Structures",
    "keywords": [
      "monotonic stack",
      "next greater element",
      "largest rectangle in histogram",
      "stack"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Monotonic Stack and Next Greater Element — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Monotonic+Stack+and+Next+Greater+Element+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Monotonic Stack and Next Greater Element — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Monotonic+Stack+and+Next+Greater+Element+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Monotonic Stack and Next Greater Element — Key Exam Summary",
      "bullets": [
        "Maintains stack elements in strictly increasing or decreasing order to find nearest smaller/greater neighbors in O(n) total time.",
        "Each element is pushed and popped at most once, guaranteeing amortized O(1) work per element.",
        "Master the core principle, standard trade-offs, and a concrete example of Monotonic Stack and Next Greater Element for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Monotonic Stack and Next Greater Element, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Maintains stack elements in strictly increasing or decreasing order to find nearest smaller/greater neighbors in O(n) total time. Each element is pushed and popped at most once, guaranteeing amortized O(1) work per element.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Maintains stack elements in strictly increasing or decreasing order to find nearest smaller/greater neighbors in O(n) total time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Each element is pushed and popped at most once, guaranteeing amortized O(1) work per element."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Monotonic Stack and Next Greater Element performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Monotonic Stack and Next Greater Element to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Monotonic Stack and Next Greater Element directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Maintains stack elements in strictly increasing or decreasing order to find nearest smaller/greater neighbors in O(n) total time.",
        "Each element is pushed and popped at most once, guaranteeing amortized O(1) work per element."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "binary-search-on-answer-space",
    "title": "Binary Search on Answer Space",
    "subject": "Data Structures",
    "keywords": [
      "binary search",
      "monotonic function",
      "koko eating bananas",
      "allocate minimum pages"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Binary Search on Answer Space — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Binary+Search+on+Answer+Space+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Binary Search on Answer Space — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Binary+Search+on+Answer+Space+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Binary Search on Answer Space — Key Exam Summary",
      "bullets": [
        "Applies binary search over the range of possible output values [low, high] whenever a feasibility predicate is monotonic.",
        "Solves book page allocation, aggressive cows, and minimum shipping capacity in O(n log(range)).",
        "Master the core principle, standard trade-offs, and a concrete example of Binary Search on Answer Space for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Binary Search on Answer Space, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Applies binary search over the range of possible output values [low, high] whenever a feasibility predicate is monotonic. Solves book page allocation, aggressive cows, and minimum shipping capacity in O(n log(range)).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Applies binary search over the range of possible output values [low, high] whenever a feasibility predicate is monotonic."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Solves book page allocation, aggressive cows, and minimum shipping capacity in O(n log(range))."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Binary Search on Answer Space performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Binary Search on Answer Space to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Binary Search on Answer Space directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Applies binary search over the range of possible output values [low, high] whenever a feasibility predicate is monotonic.",
        "Solves book page allocation, aggressive cows, and minimum shipping capacity in O(n log(range))."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "linked-list-cycle-detection-floyd-s-tortoise-and-hare",
    "title": "Linked List Cycle Detection (Floyd's Tortoise and Hare)",
    "subject": "Data Structures",
    "keywords": [
      "linked list",
      "floyd cycle",
      "fast slow pointer",
      "two pointers"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Linked List Cycle Detection (Floyd's Tortoise and Hare) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Linked+List+Cycle+Detection+(Floyd's+Tortoise+and+Hare)+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Linked List Cycle Detection (Floyd's Tortoise and Hare) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Linked+List+Cycle+Detection+(Floyd's+Tortoise+and+Hare)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Linked List Cycle Detection (Floyd's Tortoise and Hare) — Key Exam Summary",
      "bullets": [
        "Uses a slow pointer (+1 step) and fast pointer (+2 steps) to detect cycles in O(n) time and O(1) auxiliary space.",
        "Resetting one pointer to head after collision and advancing both by 1 locates the exact cycle entry node.",
        "Master the core principle, standard trade-offs, and a concrete example of Linked List Cycle Detection (Floyd's Tortoise and Hare) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Linked List Cycle Detection (Floyd's Tortoise and Hare), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Uses a slow pointer (+1 step) and fast pointer (+2 steps) to detect cycles in O(n) time and O(1) auxiliary space. Resetting one pointer to head after collision and advancing both by 1 locates the exact cycle entry node.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Uses a slow pointer (+1 step) and fast pointer (+2 steps) to detect cycles in O(n) time and O(1) auxiliary space."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Resetting one pointer to head after collision and advancing both by 1 locates the exact cycle entry node."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Linked List Cycle Detection (Floyd's Tortoise and Hare) performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Linked List Cycle Detection (Floyd's Tortoise and Hare) to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Linked List Cycle Detection (Floyd's Tortoise and Hare) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Uses a slow pointer (+1 step) and fast pointer (+2 steps) to detect cycles in O(n) time and O(1) auxiliary space.",
        "Resetting one pointer to head after collision and advancing both by 1 locates the exact cycle entry node."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "lru-cache-implementation-hash-map-doubly-linked-list",
    "title": "LRU Cache Implementation (Hash Map + Doubly Linked List)",
    "subject": "Data Structures",
    "keywords": [
      "lru cache",
      "doubly linked list",
      "hash map",
      "cache eviction"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "LRU Cache Implementation (Hash Map + Doubly Linked List) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=LRU+Cache+Implementation+(Hash+Map+++Doubly+Linked+List)+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "LRU Cache Implementation (Hash Map + Doubly Linked List) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=LRU+Cache+Implementation+(Hash+Map+++Doubly+Linked+List)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "LRU Cache Implementation (Hash Map + Doubly Linked List) — Key Exam Summary",
      "bullets": [
        "Combines a hash map with a doubly linked list to achieve O(1) get() and O(1) put() with Least Recently Used eviction.",
        "Accessed nodes move to the list head in O(1); overflow evicts the tail node in O(1).",
        "Master the core principle, standard trade-offs, and a concrete example of LRU Cache Implementation (Hash Map + Doubly Linked List) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of LRU Cache Implementation (Hash Map + Doubly Linked List), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Combines a hash map with a doubly linked list to achieve O(1) get() and O(1) put() with Least Recently Used eviction. Accessed nodes move to the list head in O(1); overflow evicts the tail node in O(1).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Combines a hash map with a doubly linked list to achieve O(1) get() and O(1) put() with Least Recently Used eviction."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Accessed nodes move to the list head in O(1); overflow evicts the tail node in O(1)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when LRU Cache Implementation (Hash Map + Doubly Linked List) performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply LRU Cache Implementation (Hash Map + Doubly Linked List) to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, LRU Cache Implementation (Hash Map + Doubly Linked List) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Combines a hash map with a doubly linked list to achieve O(1) get() and O(1) put() with Least Recently Used eviction.",
        "Accessed nodes move to the list head in O(1); overflow evicts the tail node in O(1)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "time-and-space-complexity-big-o-big-omega-big-theta-master-theorem",
    "title": "Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem",
    "subject": "Data Structures",
    "keywords": [
      "big o",
      "time complexity",
      "asymptotic notation",
      "master theorem",
      "recurrence"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Time+and+Space+Complexity:+Big-O,+Big-Omega,+Big-Theta+&+Master+Theorem+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Time+and+Space+Complexity:+Big-O,+Big-Omega,+Big-Theta+&+Master+Theorem+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem — Key Exam Summary",
      "bullets": [
        "Quantifies algorithmic growth rates for worst-case (O), best-case (Ω), and tight bounds (Θ) as input size n -> ∞.",
        "Master Theorem solves divide-and-conquer recurrences T(n) = a·T(n/b) + f(n) in seconds.",
        "Master the core principle, standard trade-offs, and a concrete example of Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Quantifies algorithmic growth rates for worst-case (O), best-case (Ω), and tight bounds (Θ) as input size n -> ∞. Master Theorem solves divide-and-conquer recurrences T(n) = a·T(n/b) + f(n) in seconds.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Quantifies algorithmic growth rates for worst-case (O), best-case (Ω), and tight bounds (Θ) as input size n -> ∞."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Master Theorem solves divide-and-conquer recurrences T(n) = a·T(n/b) + f(n) in seconds."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Time and Space Complexity: Big-O, Big-Omega, Big-Theta & Master Theorem directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Quantifies algorithmic growth rates for worst-case (O), best-case (Ω), and tight bounds (Θ) as input size n -> ∞.",
        "Master Theorem solves divide-and-conquer recurrences T(n) = a·T(n/b) + f(n) in seconds."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "np-completeness-p-np-np-hard-and-np-complete",
    "title": "NP-Completeness: P, NP, NP-Hard, and NP-Complete",
    "subject": "Data Structures",
    "keywords": [
      "p vs np",
      "np complete",
      "np hard",
      "polynomial reduction",
      "sat",
      "tsp"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "NP-Completeness: P, NP, NP-Hard, and NP-Complete — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=NP-Completeness:+P,+NP,+NP-Hard,+and+NP-Complete+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "NP-Completeness: P, NP, NP-Hard, and NP-Complete — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=NP-Completeness:+P,+NP,+NP-Hard,+and+NP-Complete+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "NP-Completeness: P, NP, NP-Hard, and NP-Complete — Key Exam Summary",
      "bullets": [
        "P contains problems solvable in polynomial time; NP contains problems verifiable in polynomial time.",
        "Cook-Levin theorem proved Boolean Satisfiability (SAT) is NP-Complete; reducing a known NPC problem proves NP-Hardness.",
        "Master the core principle, standard trade-offs, and a concrete example of NP-Completeness: P, NP, NP-Hard, and NP-Complete for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of NP-Completeness: P, NP, NP-Hard, and NP-Complete, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "P contains problems solvable in polynomial time; NP contains problems verifiable in polynomial time. Cook-Levin theorem proved Boolean Satisfiability (SAT) is NP-Complete; reducing a known NPC problem proves NP-Hardness.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "P contains problems solvable in polynomial time; NP contains problems verifiable in polynomial time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Cook-Levin theorem proved Boolean Satisfiability (SAT) is NP-Complete; reducing a known NPC problem proves NP-Hardness."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when NP-Completeness: P, NP, NP-Hard, and NP-Complete performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply NP-Completeness: P, NP, NP-Hard, and NP-Complete to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, NP-Completeness: P, NP, NP-Hard, and NP-Complete directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "P contains problems solvable in polynomial time; NP contains problems verifiable in polynomial time.",
        "Cook-Levin theorem proved Boolean Satisfiability (SAT) is NP-Complete; reducing a known NPC problem proves NP-Hardness."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "strongly-connected-components-kosaraju-s-tarjan-s-algorithms",
    "title": "Strongly Connected Components (Kosaraju's & Tarjan's Algorithms)",
    "subject": "Data Structures",
    "keywords": [
      "scc",
      "strongly connected components",
      "kosaraju",
      "tarjan",
      "directed graph"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Strongly+Connected+Components+(Kosaraju's+&+Tarjan's+Algorithms)+Data+Structures+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Strongly+Connected+Components+(Kosaraju's+&+Tarjan's+Algorithms)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) — Key Exam Summary",
      "bullets": [
        "Partitions a directed graph into maximal subgraphs where every vertex is mutually reachable in O(V + E) time.",
        "Kosaraju runs two DFS passes (original graph finish order + transposed graph).",
        "Master the core principle, standard trade-offs, and a concrete example of Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Strongly Connected Components (Kosaraju's & Tarjan's Algorithms), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Partitions a directed graph into maximal subgraphs where every vertex is mutually reachable in O(V + E) time. Kosaraju runs two DFS passes (original graph finish order + transposed graph).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Partitions a directed graph into maximal subgraphs where every vertex is mutually reachable in O(V + E) time."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Kosaraju runs two DFS passes (original graph finish order + transposed graph)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) performs best in Data Structures, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) to a standard Data Structures problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Data Structures, Strongly Connected Components (Kosaraju's & Tarjan's Algorithms) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Partitions a directed graph into maximal subgraphs where every vertex is mutually reachable in O(V + E) time.",
        "Kosaraju runs two DFS passes (original graph finish order + transposed graph)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "udp-vs-tcp-transport-protocols",
    "title": "UDP vs TCP Transport Protocols",
    "subject": "Computer Networks",
    "keywords": [
      "udp",
      "tcp",
      "transport layer",
      "connectionless",
      "streaming",
      "voip",
      "gaming"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "UDP vs TCP Transport Protocols — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=UDP+vs+TCP+Transport+Protocols+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "UDP vs TCP Transport Protocols — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=UDP+vs+TCP+Transport+Protocols+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "UDP vs TCP Transport Protocols — Key Exam Summary",
      "bullets": [
        "TCP is connection-oriented, reliable, and ordered with congestion control; UDP is connectionless, minimal-header (8 bytes), and low-latency.",
        "Live video, DNS lookups, VoIP, and online gaming prefer UDP to avoid head-of-line retransmission stalls.",
        "Master the core principle, standard trade-offs, and a concrete example of UDP vs TCP Transport Protocols for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of UDP vs TCP Transport Protocols, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "TCP is connection-oriented, reliable, and ordered with congestion control; UDP is connectionless, minimal-header (8 bytes), and low-latency. Live video, DNS lookups, VoIP, and online gaming prefer UDP to avoid head-of-line retransmission stalls.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "TCP is connection-oriented, reliable, and ordered with congestion control; UDP is connectionless, minimal-header (8 bytes), and low-latency."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Live video, DNS lookups, VoIP, and online gaming prefer UDP to avoid head-of-line retransmission stalls."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when UDP vs TCP Transport Protocols performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply UDP vs TCP Transport Protocols to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, UDP vs TCP Transport Protocols directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "TCP is connection-oriented, reliable, and ordered with congestion control; UDP is connectionless, minimal-header (8 bytes), and low-latency.",
        "Live video, DNS lookups, VoIP, and online gaming prefer UDP to avoid head-of-line retransmission stalls."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "domain-name-system-dns-resolution-hierarchy",
    "title": "Domain Name System (DNS) Resolution Hierarchy",
    "subject": "Computer Networks",
    "keywords": [
      "dns",
      "domain name system",
      "recursive resolver",
      "root server",
      "tld",
      "authoritative",
      "a record"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Domain Name System (DNS) Resolution Hierarchy — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Domain+Name+System+(DNS)+Resolution+Hierarchy+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Domain Name System (DNS) Resolution Hierarchy — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Domain+Name+System+(DNS)+Resolution+Hierarchy+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Domain Name System (DNS) Resolution Hierarchy — Key Exam Summary",
      "bullets": [
        "Translates human-readable domain names (like neuralearn.eldian-network.tech) into routable IP addresses via a distributed hierarchy.",
        "Queries traverse Local Cache -> Recursive Resolver -> Root -> TLD (.tech) -> Authoritative Name Server.",
        "Master the core principle, standard trade-offs, and a concrete example of Domain Name System (DNS) Resolution Hierarchy for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Domain Name System (DNS) Resolution Hierarchy, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Translates human-readable domain names (like neuralearn.eldian-network.tech) into routable IP addresses via a distributed hierarchy. Queries traverse Local Cache -> Recursive Resolver -> Root -> TLD (.tech) -> Authoritative Name Server.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Translates human-readable domain names (like neuralearn.eldian-network.tech) into routable IP addresses via a distributed hierarchy."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Queries traverse Local Cache -> Recursive Resolver -> Root -> TLD (.tech) -> Authoritative Name Server."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Domain Name System (DNS) Resolution Hierarchy performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Domain Name System (DNS) Resolution Hierarchy to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Domain Name System (DNS) Resolution Hierarchy directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Translates human-readable domain names (like neuralearn.eldian-network.tech) into routable IP addresses via a distributed hierarchy.",
        "Queries traverse Local Cache -> Recursive Resolver -> Root -> TLD (.tech) -> Authoritative Name Server."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "http-1-1-vs-http-2-vs-http-3-quic",
    "title": "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)",
    "subject": "Computer Networks",
    "keywords": [
      "http",
      "https",
      "http2",
      "http3",
      "quic",
      "multiplexing",
      "head of line blocking"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=HTTP/1.1+vs+HTTP/2+vs+HTTP/3+(QUIC)+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=HTTP/1.1+vs+HTTP/2+vs+HTTP/3+(QUIC)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) — Key Exam Summary",
      "bullets": [
        "HTTP/2 introduces binary framing and stream multiplexing over one TCP connection; HTTP/3 runs over UDP-based QUIC.",
        "QUIC eliminates transport-layer TCP head-of-line blocking and combines TLS 1.3 handshake into 1-RTT / 0-RTT.",
        "Master the core principle, standard trade-offs, and a concrete example of HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "HTTP/2 introduces binary framing and stream multiplexing over one TCP connection; HTTP/3 runs over UDP-based QUIC. QUIC eliminates transport-layer TCP head-of-line blocking and combines TLS 1.3 handshake into 1-RTT / 0-RTT.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "HTTP/2 introduces binary framing and stream multiplexing over one TCP connection; HTTP/3 runs over UDP-based QUIC."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "QUIC eliminates transport-layer TCP head-of-line blocking and combines TLS 1.3 handshake into 1-RTT / 0-RTT."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "HTTP/2 introduces binary framing and stream multiplexing over one TCP connection; HTTP/3 runs over UDP-based QUIC.",
        "QUIC eliminates transport-layer TCP head-of-line blocking and combines TLS 1.3 handshake into 1-RTT / 0-RTT."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "tls-ssl-handshake-and-https-encryption",
    "title": "TLS/SSL Handshake and HTTPS Encryption",
    "subject": "Computer Networks",
    "keywords": [
      "tls",
      "ssl",
      "https",
      "public key",
      "certificate",
      "asymmetric encryption",
      "diffie hellman"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "TLS/SSL Handshake and HTTPS Encryption — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=TLS/SSL+Handshake+and+HTTPS+Encryption+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "TLS/SSL Handshake and HTTPS Encryption — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=TLS/SSL+Handshake+and+HTTPS+Encryption+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "TLS/SSL Handshake and HTTPS Encryption — Key Exam Summary",
      "bullets": [
        "Establishes an authenticated, encrypted channel using asymmetric certificates for key exchange and symmetric ciphers (AES-GCM) for bulk data.",
        "Ephemeral Diffie-Hellman (ECDHE) provides Forward Secrecy so past sessions remain safe even if a private key leaks later.",
        "Master the core principle, standard trade-offs, and a concrete example of TLS/SSL Handshake and HTTPS Encryption for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of TLS/SSL Handshake and HTTPS Encryption, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Establishes an authenticated, encrypted channel using asymmetric certificates for key exchange and symmetric ciphers (AES-GCM) for bulk data. Ephemeral Diffie-Hellman (ECDHE) provides Forward Secrecy so past sessions remain safe even if a private key leaks later.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Establishes an authenticated, encrypted channel using asymmetric certificates for key exchange and symmetric ciphers (AES-GCM) for bulk data."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Ephemeral Diffie-Hellman (ECDHE) provides Forward Secrecy so past sessions remain safe even if a private key leaks later."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when TLS/SSL Handshake and HTTPS Encryption performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply TLS/SSL Handshake and HTTPS Encryption to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, TLS/SSL Handshake and HTTPS Encryption directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Establishes an authenticated, encrypted channel using asymmetric certificates for key exchange and symmetric ciphers (AES-GCM) for bulk data.",
        "Ephemeral Diffie-Hellman (ECDHE) provides Forward Secrecy so past sessions remain safe even if a private key leaks later."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "ipv4-subnetting-and-cidr-notation",
    "title": "IPv4 Subnetting and CIDR Notation",
    "subject": "Computer Networks",
    "keywords": [
      "ipv4",
      "subnetting",
      "cidr",
      "subnet mask",
      "broadcast address",
      "network id",
      "vlsm"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "IPv4 Subnetting and CIDR Notation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=IPv4+Subnetting+and+CIDR+Notation+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "IPv4 Subnetting and CIDR Notation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=IPv4+Subnetting+and+CIDR+Notation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "IPv4 Subnetting and CIDR Notation — Key Exam Summary",
      "bullets": [
        "Classless Inter-Domain Routing (CIDR, e.g., /24) replaces rigid Class A/B/C boundaries for flexible IP address allocation.",
        "A /24 prefix leaves 8 host bits, providing 2^8 - 2 = 254 usable host IP addresses.",
        "Master the core principle, standard trade-offs, and a concrete example of IPv4 Subnetting and CIDR Notation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of IPv4 Subnetting and CIDR Notation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Classless Inter-Domain Routing (CIDR, e.g., /24) replaces rigid Class A/B/C boundaries for flexible IP address allocation. A /24 prefix leaves 8 host bits, providing 2^8 - 2 = 254 usable host IP addresses.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Classless Inter-Domain Routing (CIDR, e.g., /24) replaces rigid Class A/B/C boundaries for flexible IP address allocation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "A /24 prefix leaves 8 host bits, providing 2^8 - 2 = 254 usable host IP addresses."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when IPv4 Subnetting and CIDR Notation performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply IPv4 Subnetting and CIDR Notation to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, IPv4 Subnetting and CIDR Notation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Classless Inter-Domain Routing (CIDR, e.g., /24) replaces rigid Class A/B/C boundaries for flexible IP address allocation.",
        "A /24 prefix leaves 8 host bits, providing 2^8 - 2 = 254 usable host IP addresses."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "ipv4-vs-ipv6-addressing-and-headers",
    "title": "IPv4 vs IPv6 Addressing and Headers",
    "subject": "Computer Networks",
    "keywords": [
      "ipv6",
      "ipv4",
      "128 bit",
      "dual stack",
      "nat",
      "header format"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "IPv4 vs IPv6 Addressing and Headers — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=IPv4+vs+IPv6+Addressing+and+Headers+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "IPv4 vs IPv6 Addressing and Headers — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=IPv4+vs+IPv6+Addressing+and+Headers+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "IPv4 vs IPv6 Addressing and Headers — Key Exam Summary",
      "bullets": [
        "IPv6 expands address length from 32 bits to 128 bits, uses a fixed 40-byte simplified header, and removes in-flight router fragmentation.",
        "Eliminates the need for NAT and includes built-in neighbor discovery and stateless autoconfiguration (SLAAC).",
        "Master the core principle, standard trade-offs, and a concrete example of IPv4 vs IPv6 Addressing and Headers for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of IPv4 vs IPv6 Addressing and Headers, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "IPv6 expands address length from 32 bits to 128 bits, uses a fixed 40-byte simplified header, and removes in-flight router fragmentation. Eliminates the need for NAT and includes built-in neighbor discovery and stateless autoconfiguration (SLAAC).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "IPv6 expands address length from 32 bits to 128 bits, uses a fixed 40-byte simplified header, and removes in-flight router fragmentation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Eliminates the need for NAT and includes built-in neighbor discovery and stateless autoconfiguration (SLAAC)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when IPv4 vs IPv6 Addressing and Headers performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply IPv4 vs IPv6 Addressing and Headers to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, IPv4 vs IPv6 Addressing and Headers directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "IPv6 expands address length from 32 bits to 128 bits, uses a fixed 40-byte simplified header, and removes in-flight router fragmentation.",
        "Eliminates the need for NAT and includes built-in neighbor discovery and stateless autoconfiguration (SLAAC)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "network-address-translation-nat-and-port-forwarding",
    "title": "Network Address Translation (NAT) and Port Forwarding",
    "subject": "Computer Networks",
    "keywords": [
      "nat",
      "pat",
      "port forwarding",
      "private ip",
      "public ip",
      "router"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Network Address Translation (NAT) and Port Forwarding — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Network+Address+Translation+(NAT)+and+Port+Forwarding+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Network Address Translation (NAT) and Port Forwarding — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Network+Address+Translation+(NAT)+and+Port+Forwarding+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Network Address Translation (NAT) and Port Forwarding — Key Exam Summary",
      "bullets": [
        "Maps multiple private LAN IPv4 addresses (e.g., 192.168.x.x) to a single public IPv4 address using a translation table of port numbers.",
        "Conserved global IPv4 exhaustion while isolating internal hosts from unsolicited inbound connections.",
        "Master the core principle, standard trade-offs, and a concrete example of Network Address Translation (NAT) and Port Forwarding for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Network Address Translation (NAT) and Port Forwarding, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Maps multiple private LAN IPv4 addresses (e.g., 192.168.x.x) to a single public IPv4 address using a translation table of port numbers. Conserved global IPv4 exhaustion while isolating internal hosts from unsolicited inbound connections.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Maps multiple private LAN IPv4 addresses (e.g., 192.168.x.x) to a single public IPv4 address using a translation table of port numbers."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Conserved global IPv4 exhaustion while isolating internal hosts from unsolicited inbound connections."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Network Address Translation (NAT) and Port Forwarding performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Network Address Translation (NAT) and Port Forwarding to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Network Address Translation (NAT) and Port Forwarding directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Maps multiple private LAN IPv4 addresses (e.g., 192.168.x.x) to a single public IPv4 address using a translation table of port numbers.",
        "Conserved global IPv4 exhaustion while isolating internal hosts from unsolicited inbound connections."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "address-resolution-protocol-arp-and-mac-addressing",
    "title": "Address Resolution Protocol (ARP) and MAC Addressing",
    "subject": "Computer Networks",
    "keywords": [
      "arp",
      "mac address",
      "layer 2",
      "broadcast",
      "arp cache",
      "arp spoofing"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Address Resolution Protocol (ARP) and MAC Addressing — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Address+Resolution+Protocol+(ARP)+and+MAC+Addressing+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Address Resolution Protocol (ARP) and MAC Addressing — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Address+Resolution+Protocol+(ARP)+and+MAC+Addressing+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Address Resolution Protocol (ARP) and MAC Addressing — Key Exam Summary",
      "bullets": [
        "Resolves a known Layer-3 IPv4 address on the local subnet into its corresponding Layer-2 48-bit hardware MAC address.",
        "Sends an L2 broadcast ARP Request ('Who has IP X?') and caches the unicast ARP Reply.",
        "Master the core principle, standard trade-offs, and a concrete example of Address Resolution Protocol (ARP) and MAC Addressing for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Address Resolution Protocol (ARP) and MAC Addressing, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Resolves a known Layer-3 IPv4 address on the local subnet into its corresponding Layer-2 48-bit hardware MAC address. Sends an L2 broadcast ARP Request ('Who has IP X?') and caches the unicast ARP Reply.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Resolves a known Layer-3 IPv4 address on the local subnet into its corresponding Layer-2 48-bit hardware MAC address."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Sends an L2 broadcast ARP Request ('Who has IP X?') and caches the unicast ARP Reply."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Address Resolution Protocol (ARP) and MAC Addressing performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Address Resolution Protocol (ARP) and MAC Addressing to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Address Resolution Protocol (ARP) and MAC Addressing directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Resolves a known Layer-3 IPv4 address on the local subnet into its corresponding Layer-2 48-bit hardware MAC address.",
        "Sends an L2 broadcast ARP Request ('Who has IP X?') and caches the unicast ARP Reply."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "routing-protocols-rip-distance-vector-vs-ospf-link-state",
    "title": "Routing Protocols: RIP (Distance Vector) vs OSPF (Link State)",
    "subject": "Computer Networks",
    "keywords": [
      "rip",
      "ospf",
      "distance vector",
      "link state",
      "bellman ford",
      "dijkstra",
      "routing"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Routing+Protocols:+RIP+(Distance+Vector)+vs+OSPF+(Link+State)+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Routing+Protocols:+RIP+(Distance+Vector)+vs+OSPF+(Link+State)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) — Key Exam Summary",
      "bullets": [
        "RIP exchanges hop-count vectors with neighbors (Bellman-Ford, max 15 hops); OSPF floods link-state advertisements and runs Dijkstra.",
        "OSPF converges much faster and avoids RIP's count-to-infinity routing loops.",
        "Master the core principle, standard trade-offs, and a concrete example of Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Routing Protocols: RIP (Distance Vector) vs OSPF (Link State), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "RIP exchanges hop-count vectors with neighbors (Bellman-Ford, max 15 hops); OSPF floods link-state advertisements and runs Dijkstra. OSPF converges much faster and avoids RIP's count-to-infinity routing loops.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "RIP exchanges hop-count vectors with neighbors (Bellman-Ford, max 15 hops); OSPF floods link-state advertisements and runs Dijkstra."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "OSPF converges much faster and avoids RIP's count-to-infinity routing loops."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Routing Protocols: RIP (Distance Vector) vs OSPF (Link State) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "RIP exchanges hop-count vectors with neighbors (Bellman-Ford, max 15 hops); OSPF floods link-state advertisements and runs Dijkstra.",
        "OSPF converges much faster and avoids RIP's count-to-infinity routing loops."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "border-gateway-protocol-bgp-and-autonomous-systems",
    "title": "Border Gateway Protocol (BGP) and Autonomous Systems",
    "subject": "Computer Networks",
    "keywords": [
      "bgp",
      "autonomous system",
      "path vector",
      "interdomain routing",
      "internet backbone"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Border Gateway Protocol (BGP) and Autonomous Systems — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Border+Gateway+Protocol+(BGP)+and+Autonomous+Systems+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Border Gateway Protocol (BGP) and Autonomous Systems — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Border+Gateway+Protocol+(BGP)+and+Autonomous+Systems+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Border Gateway Protocol (BGP) and Autonomous Systems — Key Exam Summary",
      "bullets": [
        "BGP-4 is the inter-domain path-vector routing protocol that glues Autonomous Systems (AS) together across the global Internet.",
        "Selects routes based on AS-path attributes and policy rules rather than pure shortest hop count.",
        "Master the core principle, standard trade-offs, and a concrete example of Border Gateway Protocol (BGP) and Autonomous Systems for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Border Gateway Protocol (BGP) and Autonomous Systems, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "BGP-4 is the inter-domain path-vector routing protocol that glues Autonomous Systems (AS) together across the global Internet. Selects routes based on AS-path attributes and policy rules rather than pure shortest hop count.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "BGP-4 is the inter-domain path-vector routing protocol that glues Autonomous Systems (AS) together across the global Internet."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Selects routes based on AS-path attributes and policy rules rather than pure shortest hop count."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Border Gateway Protocol (BGP) and Autonomous Systems performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Border Gateway Protocol (BGP) and Autonomous Systems to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Border Gateway Protocol (BGP) and Autonomous Systems directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "BGP-4 is the inter-domain path-vector routing protocol that glues Autonomous Systems (AS) together across the global Internet.",
        "Selects routes based on AS-path attributes and policy rules rather than pure shortest hop count."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "data-link-error-detection-parity-checksum-and-crc",
    "title": "Data Link Error Detection: Parity, Checksum, and CRC",
    "subject": "Computer Networks",
    "keywords": [
      "crc",
      "cyclic redundancy check",
      "checksum",
      "hamming code",
      "error detection",
      "polynomial"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Data Link Error Detection: Parity, Checksum, and CRC — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Data+Link+Error+Detection:+Parity,+Checksum,+and+CRC+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Data Link Error Detection: Parity, Checksum, and CRC — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Data+Link+Error+Detection:+Parity,+Checksum,+and+CRC+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Data Link Error Detection: Parity, Checksum, and CRC — Key Exam Summary",
      "bullets": [
        "Cyclic Redundancy Check (CRC) treats bitframes as polynomials and appends the modulo-2 division remainder using a generator polynomial.",
        "CRC reliably detects all single-bit, double-bit, odd-number, and burst transmission errors.",
        "Master the core principle, standard trade-offs, and a concrete example of Data Link Error Detection: Parity, Checksum, and CRC for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Data Link Error Detection: Parity, Checksum, and CRC, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Cyclic Redundancy Check (CRC) treats bitframes as polynomials and appends the modulo-2 division remainder using a generator polynomial. CRC reliably detects all single-bit, double-bit, odd-number, and burst transmission errors.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Cyclic Redundancy Check (CRC) treats bitframes as polynomials and appends the modulo-2 division remainder using a generator polynomial."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "CRC reliably detects all single-bit, double-bit, odd-number, and burst transmission errors."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Data Link Error Detection: Parity, Checksum, and CRC performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Data Link Error Detection: Parity, Checksum, and CRC to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Data Link Error Detection: Parity, Checksum, and CRC directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Cyclic Redundancy Check (CRC) treats bitframes as polynomials and appends the modulo-2 division remainder using a generator polynomial.",
        "CRC reliably detects all single-bit, double-bit, odd-number, and burst transmission errors."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "sliding-window-flow-control-stop-and-wait-go-back-n-selective-repeat",
    "title": "Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat",
    "subject": "Computer Networks",
    "keywords": [
      "stop and wait",
      "go back n",
      "selective repeat",
      "arq",
      "sliding window"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Sliding+Window+Flow+Control:+Stop-and-Wait,+Go-Back-N,+Selective+Repeat+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Sliding+Window+Flow+Control:+Stop-and-Wait,+Go-Back-N,+Selective+Repeat+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat — Key Exam Summary",
      "bullets": [
        "ARQ protocols ensure reliable frame delivery over noisy links by combining sequence numbers, ACKs, and retransmission timers.",
        "Selective Repeat retransmits only the specific damaged frame, achieving higher utilization than Go-Back-N.",
        "Master the core principle, standard trade-offs, and a concrete example of Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "ARQ protocols ensure reliable frame delivery over noisy links by combining sequence numbers, ACKs, and retransmission timers. Selective Repeat retransmits only the specific damaged frame, achieving higher utilization than Go-Back-N.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "ARQ protocols ensure reliable frame delivery over noisy links by combining sequence numbers, ACKs, and retransmission timers."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Selective Repeat retransmits only the specific damaged frame, achieving higher utilization than Go-Back-N."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Sliding Window Flow Control: Stop-and-Wait, Go-Back-N, Selective Repeat directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "ARQ protocols ensure reliable frame delivery over noisy links by combining sequence numbers, ACKs, and retransmission timers.",
        "Selective Repeat retransmits only the specific damaged frame, achieving higher utilization than Go-Back-N."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "csma-cd-ethernet-vs-csma-ca-wi-fi-802-11",
    "title": "CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11)",
    "subject": "Computer Networks",
    "keywords": [
      "csma cd",
      "csma ca",
      "ethernet",
      "wifi",
      "rts cts",
      "hidden node",
      "collision"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=CSMA/CD+(Ethernet)+vs+CSMA/CA+(Wi-Fi+802.11)+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=CSMA/CD+(Ethernet)+vs+CSMA/CA+(Wi-Fi+802.11)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) — Key Exam Summary",
      "bullets": [
        "Wired Ethernet detects collisions while transmitting (CSMA/CD); wireless Wi-Fi cannot detect collisions mid-air and uses CSMA/CA avoidance.",
        "RTS/CTS handshakes mitigate the wireless Hidden Terminal Problem.",
        "Master the core principle, standard trade-offs, and a concrete example of CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Wired Ethernet detects collisions while transmitting (CSMA/CD); wireless Wi-Fi cannot detect collisions mid-air and uses CSMA/CA avoidance. RTS/CTS handshakes mitigate the wireless Hidden Terminal Problem.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Wired Ethernet detects collisions while transmitting (CSMA/CD); wireless Wi-Fi cannot detect collisions mid-air and uses CSMA/CA avoidance."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "RTS/CTS handshakes mitigate the wireless Hidden Terminal Problem."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi 802.11) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Wired Ethernet detects collisions while transmitting (CSMA/CD); wireless Wi-Fi cannot detect collisions mid-air and uses CSMA/CA avoidance.",
        "RTS/CTS handshakes mitigate the wireless Hidden Terminal Problem."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "dynamic-host-configuration-protocol-dhcp-dora-process",
    "title": "Dynamic Host Configuration Protocol (DHCP — DORA Process)",
    "subject": "Computer Networks",
    "keywords": [
      "dhcp",
      "dora",
      "discover offer request ack",
      "ip assignment",
      "lease"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Dynamic Host Configuration Protocol (DHCP — DORA Process) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Dynamic+Host+Configuration+Protocol+(DHCP+—+DORA+Process)+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Dynamic Host Configuration Protocol (DHCP — DORA Process) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Dynamic+Host+Configuration+Protocol+(DHCP+—+DORA+Process)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Dynamic Host Configuration Protocol (DHCP — DORA Process) — Key Exam Summary",
      "bullets": [
        "Automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to hosts joining a network.",
        "Follows the 4-step UDP broadcast handshake: Discover -> Offer -> Request -> Acknowledge (DORA).",
        "Master the core principle, standard trade-offs, and a concrete example of Dynamic Host Configuration Protocol (DHCP — DORA Process) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Dynamic Host Configuration Protocol (DHCP — DORA Process), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to hosts joining a network. Follows the 4-step UDP broadcast handshake: Discover -> Offer -> Request -> Acknowledge (DORA).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to hosts joining a network."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Follows the 4-step UDP broadcast handshake: Discover -> Offer -> Request -> Acknowledge (DORA)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Dynamic Host Configuration Protocol (DHCP — DORA Process) performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Dynamic Host Configuration Protocol (DHCP — DORA Process) to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Dynamic Host Configuration Protocol (DHCP — DORA Process) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to hosts joining a network.",
        "Follows the 4-step UDP broadcast handshake: Discover -> Offer -> Request -> Acknowledge (DORA)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "firewalls-intrusion-detection-systems-ids-and-vpns",
    "title": "Firewalls, Intrusion Detection Systems (IDS), and VPNs",
    "subject": "Computer Networks",
    "keywords": [
      "firewall",
      "ids",
      "ips",
      "vpn",
      "packet filtering",
      "stateful inspection"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Firewalls, Intrusion Detection Systems (IDS), and VPNs — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Firewalls,+Intrusion+Detection+Systems+(IDS),+and+VPNs+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Firewalls, Intrusion Detection Systems (IDS), and VPNs — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Firewalls,+Intrusion+Detection+Systems+(IDS),+and+VPNs+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Firewalls, Intrusion Detection Systems (IDS), and VPNs — Key Exam Summary",
      "bullets": [
        "Firewalls filter traffic by IP/port/state rules; IDS/IPS inspect payloads for attack signatures; VPNs tunnel encrypted traffic over public networks.",
        "Stateful firewalls track active TCP connection tables rather than inspecting packets in isolation.",
        "Master the core principle, standard trade-offs, and a concrete example of Firewalls, Intrusion Detection Systems (IDS), and VPNs for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Firewalls, Intrusion Detection Systems (IDS), and VPNs, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Firewalls filter traffic by IP/port/state rules; IDS/IPS inspect payloads for attack signatures; VPNs tunnel encrypted traffic over public networks. Stateful firewalls track active TCP connection tables rather than inspecting packets in isolation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Firewalls filter traffic by IP/port/state rules; IDS/IPS inspect payloads for attack signatures; VPNs tunnel encrypted traffic over public networks."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Stateful firewalls track active TCP connection tables rather than inspecting packets in isolation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Firewalls, Intrusion Detection Systems (IDS), and VPNs performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Firewalls, Intrusion Detection Systems (IDS), and VPNs to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Firewalls, Intrusion Detection Systems (IDS), and VPNs directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Firewalls filter traffic by IP/port/state rules; IDS/IPS inspect payloads for attack signatures; VPNs tunnel encrypted traffic over public networks.",
        "Stateful firewalls track active TCP connection tables rather than inspecting packets in isolation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "symmetric-vs-asymmetric-cryptography-aes-vs-rsa",
    "title": "Symmetric vs Asymmetric Cryptography (AES vs RSA)",
    "subject": "Computer Networks",
    "keywords": [
      "aes",
      "rsa",
      "cryptography",
      "public key",
      "private key",
      "encryption"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Symmetric vs Asymmetric Cryptography (AES vs RSA) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Symmetric+vs+Asymmetric+Cryptography+(AES+vs+RSA)+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Symmetric vs Asymmetric Cryptography (AES vs RSA) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Symmetric+vs+Asymmetric+Cryptography+(AES+vs+RSA)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Symmetric vs Asymmetric Cryptography (AES vs RSA) — Key Exam Summary",
      "bullets": [
        "Symmetric encryption (AES) uses one shared secret key for fast bulk encryption; Asymmetric (RSA/ECC) uses a public/private key pair.",
        "Real systems use hybrid encryption: RSA/ECDHE exchanges a session key, and AES encrypts the actual data stream.",
        "Master the core principle, standard trade-offs, and a concrete example of Symmetric vs Asymmetric Cryptography (AES vs RSA) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Symmetric vs Asymmetric Cryptography (AES vs RSA), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Symmetric encryption (AES) uses one shared secret key for fast bulk encryption; Asymmetric (RSA/ECC) uses a public/private key pair. Real systems use hybrid encryption: RSA/ECDHE exchanges a session key, and AES encrypts the actual data stream.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Symmetric encryption (AES) uses one shared secret key for fast bulk encryption; Asymmetric (RSA/ECC) uses a public/private key pair."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Real systems use hybrid encryption: RSA/ECDHE exchanges a session key, and AES encrypts the actual data stream."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Symmetric vs Asymmetric Cryptography (AES vs RSA) performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Symmetric vs Asymmetric Cryptography (AES vs RSA) to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Symmetric vs Asymmetric Cryptography (AES vs RSA) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Symmetric encryption (AES) uses one shared secret key for fast bulk encryption; Asymmetric (RSA/ECC) uses a public/private key pair.",
        "Real systems use hybrid encryption: RSA/ECDHE exchanges a session key, and AES encrypts the actual data stream."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cryptographic-hash-functions-sha-256-and-digital-signatures",
    "title": "Cryptographic Hash Functions (SHA-256) and Digital Signatures",
    "subject": "Computer Networks",
    "keywords": [
      "sha256",
      "hash function",
      "digital signature",
      "message integrity",
      "non repudiation"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Cryptographic Hash Functions (SHA-256) and Digital Signatures — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Cryptographic+Hash+Functions+(SHA-256)+and+Digital+Signatures+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Cryptographic Hash Functions (SHA-256) and Digital Signatures — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Cryptographic+Hash+Functions+(SHA-256)+and+Digital+Signatures+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Cryptographic Hash Functions (SHA-256) and Digital Signatures — Key Exam Summary",
      "bullets": [
        "A cryptographic hash maps arbitrary data to a fixed-size digest with pre-image resistance and collision resistance.",
        "Signing a hash with the sender's private key guarantees authenticity, integrity, and non-repudiation.",
        "Master the core principle, standard trade-offs, and a concrete example of Cryptographic Hash Functions (SHA-256) and Digital Signatures for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Cryptographic Hash Functions (SHA-256) and Digital Signatures, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A cryptographic hash maps arbitrary data to a fixed-size digest with pre-image resistance and collision resistance. Signing a hash with the sender's private key guarantees authenticity, integrity, and non-repudiation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A cryptographic hash maps arbitrary data to a fixed-size digest with pre-image resistance and collision resistance."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Signing a hash with the sender's private key guarantees authenticity, integrity, and non-repudiation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Cryptographic Hash Functions (SHA-256) and Digital Signatures performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Cryptographic Hash Functions (SHA-256) and Digital Signatures to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Cryptographic Hash Functions (SHA-256) and Digital Signatures directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A cryptographic hash maps arbitrary data to a fixed-size digest with pre-image resistance and collision resistance.",
        "Signing a hash with the sender's private key guarantees authenticity, integrity, and non-repudiation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "web-security-sql-injection-xss-and-csrf-prevention",
    "title": "Web Security: SQL Injection, XSS, and CSRF Prevention",
    "subject": "Computer Networks",
    "keywords": [
      "sql injection",
      "xss",
      "csrf",
      "owasp",
      "parameterized queries",
      "web security"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Web Security: SQL Injection, XSS, and CSRF Prevention — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Web+Security:+SQL+Injection,+XSS,+and+CSRF+Prevention+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Web Security: SQL Injection, XSS, and CSRF Prevention — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Web+Security:+SQL+Injection,+XSS,+and+CSRF+Prevention+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Web Security: SQL Injection, XSS, and CSRF Prevention — Key Exam Summary",
      "bullets": [
        "Top OWASP web vulnerabilities exploiting unsanitized user input or ambient browser session credentials.",
        "Prevent SQLi with parameterized prepared statements, XSS with output escaping + CSP, and CSRF with SameSite cookies + tokens.",
        "Master the core principle, standard trade-offs, and a concrete example of Web Security: SQL Injection, XSS, and CSRF Prevention for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Web Security: SQL Injection, XSS, and CSRF Prevention, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Top OWASP web vulnerabilities exploiting unsanitized user input or ambient browser session credentials. Prevent SQLi with parameterized prepared statements, XSS with output escaping + CSP, and CSRF with SameSite cookies + tokens.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Top OWASP web vulnerabilities exploiting unsanitized user input or ambient browser session credentials."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Prevent SQLi with parameterized prepared statements, XSS with output escaping + CSP, and CSRF with SameSite cookies + tokens."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Web Security: SQL Injection, XSS, and CSRF Prevention performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Web Security: SQL Injection, XSS, and CSRF Prevention to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Web Security: SQL Injection, XSS, and CSRF Prevention directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Top OWASP web vulnerabilities exploiting unsanitized user input or ambient browser session credentials.",
        "Prevent SQLi with parameterized prepared statements, XSS with output escaping + CSP, and CSRF with SameSite cookies + tokens."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "content-delivery-networks-cdn-and-anycast-routing",
    "title": "Content Delivery Networks (CDN) and Anycast Routing",
    "subject": "Computer Networks",
    "keywords": [
      "cdn",
      "cloudflare",
      "anycast",
      "edge caching",
      "latency"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Content Delivery Networks (CDN) and Anycast Routing — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Content+Delivery+Networks+(CDN)+and+Anycast+Routing+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Content Delivery Networks (CDN) and Anycast Routing — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Content+Delivery+Networks+(CDN)+and+Anycast+Routing+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Content Delivery Networks (CDN) and Anycast Routing — Key Exam Summary",
      "bullets": [
        "CDNs cache static and dynamic assets across globally distributed edge PoPs so users fetch content from the nearest geographic node.",
        "Anycast advertises the same IP prefix from multiple locations, routing users automatically via BGP.",
        "Master the core principle, standard trade-offs, and a concrete example of Content Delivery Networks (CDN) and Anycast Routing for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Content Delivery Networks (CDN) and Anycast Routing, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "CDNs cache static and dynamic assets across globally distributed edge PoPs so users fetch content from the nearest geographic node. Anycast advertises the same IP prefix from multiple locations, routing users automatically via BGP.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "CDNs cache static and dynamic assets across globally distributed edge PoPs so users fetch content from the nearest geographic node."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Anycast advertises the same IP prefix from multiple locations, routing users automatically via BGP."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Content Delivery Networks (CDN) and Anycast Routing performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Content Delivery Networks (CDN) and Anycast Routing to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, Content Delivery Networks (CDN) and Anycast Routing directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "CDNs cache static and dynamic assets across globally distributed edge PoPs so users fetch content from the nearest geographic node.",
        "Anycast advertises the same IP prefix from multiple locations, routing users automatically via BGP."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "websockets-vs-http-polling-vs-server-sent-events-sse",
    "title": "WebSockets vs HTTP Polling vs Server-Sent Events (SSE)",
    "subject": "Computer Networks",
    "keywords": [
      "websocket",
      "sse",
      "long polling",
      "real time",
      "full duplex"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "WebSockets vs HTTP Polling vs Server-Sent Events (SSE) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=WebSockets+vs+HTTP+Polling+vs+Server-Sent+Events+(SSE)+Computer+Networks+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "WebSockets vs HTTP Polling vs Server-Sent Events (SSE) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=WebSockets+vs+HTTP+Polling+vs+Server-Sent+Events+(SSE)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "WebSockets vs HTTP Polling vs Server-Sent Events (SSE) — Key Exam Summary",
      "bullets": [
        "WebSockets upgrade an HTTP handshake into a persistent full-duplex TCP channel; SSE streams one-way server-to-client events over HTTP.",
        "Use WebSockets for chat and multiplayer games; use SSE for live AI token streaming and stock tickers.",
        "Master the core principle, standard trade-offs, and a concrete example of WebSockets vs HTTP Polling vs Server-Sent Events (SSE) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of WebSockets vs HTTP Polling vs Server-Sent Events (SSE), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "WebSockets upgrade an HTTP handshake into a persistent full-duplex TCP channel; SSE streams one-way server-to-client events over HTTP. Use WebSockets for chat and multiplayer games; use SSE for live AI token streaming and stock tickers.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "WebSockets upgrade an HTTP handshake into a persistent full-duplex TCP channel; SSE streams one-way server-to-client events over HTTP."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Use WebSockets for chat and multiplayer games; use SSE for live AI token streaming and stock tickers."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when WebSockets vs HTTP Polling vs Server-Sent Events (SSE) performs best in Computer Networks, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply WebSockets vs HTTP Polling vs Server-Sent Events (SSE) to a standard Computer Networks problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Computer Networks, WebSockets vs HTTP Polling vs Server-Sent Events (SSE) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "WebSockets upgrade an HTTP handshake into a persistent full-duplex TCP channel; SSE streams one-way server-to-client events over HTTP.",
        "Use WebSockets for chat and multiplayer games; use SSE for live AI token streaming and stock tickers."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "linear-regression-and-ordinary-least-squares-ols",
    "title": "Linear Regression and Ordinary Least Squares (OLS)",
    "subject": "Machine Learning",
    "keywords": [
      "linear regression",
      "ols",
      "mse",
      "r squared",
      "regression",
      "closed form"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Linear Regression and Ordinary Least Squares (OLS) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Linear+Regression+and+Ordinary+Least+Squares+(OLS)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Linear Regression and Ordinary Least Squares (OLS) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Linear+Regression+and+Ordinary+Least+Squares+(OLS)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Linear Regression and Ordinary Least Squares (OLS) — Key Exam Summary",
      "bullets": [
        "Models a continuous target y = Xw + b by minimizing Mean Squared Error (MSE) via Gradient Descent or the normal equation.",
        "Normal equation w = (X^T X)^(-1) X^T y solves directly without iteration when feature count d is small.",
        "Master the core principle, standard trade-offs, and a concrete example of Linear Regression and Ordinary Least Squares (OLS) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Linear Regression and Ordinary Least Squares (OLS), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Models a continuous target y = Xw + b by minimizing Mean Squared Error (MSE) via Gradient Descent or the normal equation. Normal equation w = (X^T X)^(-1) X^T y solves directly without iteration when feature count d is small.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Models a continuous target y = Xw + b by minimizing Mean Squared Error (MSE) via Gradient Descent or the normal equation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Normal equation w = (X^T X)^(-1) X^T y solves directly without iteration when feature count d is small."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Linear Regression and Ordinary Least Squares (OLS) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Linear Regression and Ordinary Least Squares (OLS) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Linear Regression and Ordinary Least Squares (OLS) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Models a continuous target y = Xw + b by minimizing Mean Squared Error (MSE) via Gradient Descent or the normal equation.",
        "Normal equation w = (X^T X)^(-1) X^T y solves directly without iteration when feature count d is small."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "logistic-regression-and-cross-entropy-loss",
    "title": "Logistic Regression and Cross-Entropy Loss",
    "subject": "Machine Learning",
    "keywords": [
      "logistic regression",
      "sigmoid",
      "binary cross entropy",
      "log loss",
      "classification"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Logistic Regression and Cross-Entropy Loss — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Logistic+Regression+and+Cross-Entropy+Loss+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Logistic Regression and Cross-Entropy Loss — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Logistic+Regression+and+Cross-Entropy+Loss+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Logistic Regression and Cross-Entropy Loss — Key Exam Summary",
      "bullets": [
        "Applies the sigmoid activation σ(z) = 1 / (1 + e^(-z)) to linear log-odds for calibrated binary classification probabilities.",
        "Trained by minimizing Binary Cross-Entropy (Log Loss) rather than MSE to keep the loss surface convex.",
        "Master the core principle, standard trade-offs, and a concrete example of Logistic Regression and Cross-Entropy Loss for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Logistic Regression and Cross-Entropy Loss, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Applies the sigmoid activation σ(z) = 1 / (1 + e^(-z)) to linear log-odds for calibrated binary classification probabilities. Trained by minimizing Binary Cross-Entropy (Log Loss) rather than MSE to keep the loss surface convex.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Applies the sigmoid activation σ(z) = 1 / (1 + e^(-z)) to linear log-odds for calibrated binary classification probabilities."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Trained by minimizing Binary Cross-Entropy (Log Loss) rather than MSE to keep the loss surface convex."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Logistic Regression and Cross-Entropy Loss performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Logistic Regression and Cross-Entropy Loss to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Logistic Regression and Cross-Entropy Loss directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Applies the sigmoid activation σ(z) = 1 / (1 + e^(-z)) to linear log-odds for calibrated binary classification probabilities.",
        "Trained by minimizing Binary Cross-Entropy (Log Loss) rather than MSE to keep the loss surface convex."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "decision-trees-entropy-information-gain-and-gini-impurity",
    "title": "Decision Trees: Entropy, Information Gain, and Gini Impurity",
    "subject": "Machine Learning",
    "keywords": [
      "decision tree",
      "entropy",
      "information gain",
      "gini impurity",
      "cart",
      "id3",
      "pruning"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Decision Trees: Entropy, Information Gain, and Gini Impurity — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Decision+Trees:+Entropy,+Information+Gain,+and+Gini+Impurity+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Decision Trees: Entropy, Information Gain, and Gini Impurity — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Decision+Trees:+Entropy,+Information+Gain,+and+Gini+Impurity+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Decision Trees: Entropy, Information Gain, and Gini Impurity — Key Exam Summary",
      "bullets": [
        "Recursively partitions feature space by picking splits that maximize Information Gain or minimize Gini Impurity.",
        "Unpruned trees easily overfit; max-depth constraints and cost-complexity pruning restore generalization.",
        "Master the core principle, standard trade-offs, and a concrete example of Decision Trees: Entropy, Information Gain, and Gini Impurity for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Decision Trees: Entropy, Information Gain, and Gini Impurity, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Recursively partitions feature space by picking splits that maximize Information Gain or minimize Gini Impurity. Unpruned trees easily overfit; max-depth constraints and cost-complexity pruning restore generalization.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Recursively partitions feature space by picking splits that maximize Information Gain or minimize Gini Impurity."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Unpruned trees easily overfit; max-depth constraints and cost-complexity pruning restore generalization."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Decision Trees: Entropy, Information Gain, and Gini Impurity performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Decision Trees: Entropy, Information Gain, and Gini Impurity to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Decision Trees: Entropy, Information Gain, and Gini Impurity directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Recursively partitions feature space by picking splits that maximize Information Gain or minimize Gini Impurity.",
        "Unpruned trees easily overfit; max-depth constraints and cost-complexity pruning restore generalization."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "random-forest-and-bootstrap-aggregation-bagging",
    "title": "Random Forest and Bootstrap Aggregation (Bagging)",
    "subject": "Machine Learning",
    "keywords": [
      "random forest",
      "bagging",
      "ensemble learning",
      "feature randomness",
      "variance reduction"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Random Forest and Bootstrap Aggregation (Bagging) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Random+Forest+and+Bootstrap+Aggregation+(Bagging)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Random Forest and Bootstrap Aggregation (Bagging) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Random+Forest+and+Bootstrap+Aggregation+(Bagging)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Random Forest and Bootstrap Aggregation (Bagging) — Key Exam Summary",
      "bullets": [
        "Trains an ensemble of decorrelated decision trees on bootstrapped data samples and random feature subsets.",
        "Averaging many deep, low-bias trees drastically reduces model variance without increasing bias.",
        "Master the core principle, standard trade-offs, and a concrete example of Random Forest and Bootstrap Aggregation (Bagging) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Random Forest and Bootstrap Aggregation (Bagging), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Trains an ensemble of decorrelated decision trees on bootstrapped data samples and random feature subsets. Averaging many deep, low-bias trees drastically reduces model variance without increasing bias.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Trains an ensemble of decorrelated decision trees on bootstrapped data samples and random feature subsets."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Averaging many deep, low-bias trees drastically reduces model variance without increasing bias."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Random Forest and Bootstrap Aggregation (Bagging) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Random Forest and Bootstrap Aggregation (Bagging) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Random Forest and Bootstrap Aggregation (Bagging) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Trains an ensemble of decorrelated decision trees on bootstrapped data samples and random feature subsets.",
        "Averaging many deep, low-bias trees drastically reduces model variance without increasing bias."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "gradient-boosting-machines-xgboost-lightgbm",
    "title": "Gradient Boosting Machines (XGBoost, LightGBM)",
    "subject": "Machine Learning",
    "keywords": [
      "gradient boosting",
      "xgboost",
      "lightgbm",
      "boosting",
      "residual learning",
      "ensemble"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Gradient Boosting Machines (XGBoost, LightGBM) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Gradient+Boosting+Machines+(XGBoost,+LightGBM)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Gradient Boosting Machines (XGBoost, LightGBM) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Gradient+Boosting+Machines+(XGBoost,+LightGBM)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Gradient Boosting Machines (XGBoost, LightGBM) — Key Exam Summary",
      "bullets": [
        "Builds weak trees sequentially where each new tree fits the negative gradient (pseudo-residuals) of the ensemble's loss function.",
        "XGBoost adds second-order Taylor approximations and L1/L2 tree regularization to dominate tabular benchmarks.",
        "Master the core principle, standard trade-offs, and a concrete example of Gradient Boosting Machines (XGBoost, LightGBM) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Gradient Boosting Machines (XGBoost, LightGBM), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Builds weak trees sequentially where each new tree fits the negative gradient (pseudo-residuals) of the ensemble's loss function. XGBoost adds second-order Taylor approximations and L1/L2 tree regularization to dominate tabular benchmarks.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Builds weak trees sequentially where each new tree fits the negative gradient (pseudo-residuals) of the ensemble's loss function."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "XGBoost adds second-order Taylor approximations and L1/L2 tree regularization to dominate tabular benchmarks."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Gradient Boosting Machines (XGBoost, LightGBM) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Gradient Boosting Machines (XGBoost, LightGBM) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Gradient Boosting Machines (XGBoost, LightGBM) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Builds weak trees sequentially where each new tree fits the negative gradient (pseudo-residuals) of the ensemble's loss function.",
        "XGBoost adds second-order Taylor approximations and L1/L2 tree regularization to dominate tabular benchmarks."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "support-vector-machines-svm-and-the-kernel-trick",
    "title": "Support Vector Machines (SVM) and the Kernel Trick",
    "subject": "Machine Learning",
    "keywords": [
      "svm",
      "support vector machine",
      "maximum margin",
      "kernel trick",
      "rbf kernel",
      "hyperplane"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Support Vector Machines (SVM) and the Kernel Trick — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Support+Vector+Machines+(SVM)+and+the+Kernel+Trick+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Support Vector Machines (SVM) and the Kernel Trick — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Support+Vector+Machines+(SVM)+and+the+Kernel+Trick+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Support Vector Machines (SVM) and the Kernel Trick — Key Exam Summary",
      "bullets": [
        "Finds the decision hyperplane that maximizes the geometric margin between support vectors of opposing classes.",
        "The Kernel Trick (RBF, Polynomial) computes inner products in high-dimensional space without explicit coordinate mapping.",
        "Master the core principle, standard trade-offs, and a concrete example of Support Vector Machines (SVM) and the Kernel Trick for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Support Vector Machines (SVM) and the Kernel Trick, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Finds the decision hyperplane that maximizes the geometric margin between support vectors of opposing classes. The Kernel Trick (RBF, Polynomial) computes inner products in high-dimensional space without explicit coordinate mapping.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Finds the decision hyperplane that maximizes the geometric margin between support vectors of opposing classes."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "The Kernel Trick (RBF, Polynomial) computes inner products in high-dimensional space without explicit coordinate mapping."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Support Vector Machines (SVM) and the Kernel Trick performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Support Vector Machines (SVM) and the Kernel Trick to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Support Vector Machines (SVM) and the Kernel Trick directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Finds the decision hyperplane that maximizes the geometric margin between support vectors of opposing classes.",
        "The Kernel Trick (RBF, Polynomial) computes inner products in high-dimensional space without explicit coordinate mapping."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "k-nearest-neighbors-k-nn-and-curse-of-dimensionality",
    "title": "k-Nearest Neighbors (k-NN) and Curse of Dimensionality",
    "subject": "Machine Learning",
    "keywords": [
      "knn",
      "k nearest neighbors",
      "lazy learner",
      "euclidean distance",
      "curse of dimensionality"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "k-Nearest Neighbors (k-NN) and Curse of Dimensionality — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=k-Nearest+Neighbors+(k-NN)+and+Curse+of+Dimensionality+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "k-Nearest Neighbors (k-NN) and Curse of Dimensionality — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=k-Nearest+Neighbors+(k-NN)+and+Curse+of+Dimensionality+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "k-Nearest Neighbors (k-NN) and Curse of Dimensionality — Key Exam Summary",
      "bullets": [
        "Non-parametric instance-based learner that classifies a query point by majority vote of its k closest training examples.",
        "In high dimensions, distances between all points converge, degrading k-NN unless features are scaled and reduced.",
        "Master the core principle, standard trade-offs, and a concrete example of k-Nearest Neighbors (k-NN) and Curse of Dimensionality for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of k-Nearest Neighbors (k-NN) and Curse of Dimensionality, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Non-parametric instance-based learner that classifies a query point by majority vote of its k closest training examples. In high dimensions, distances between all points converge, degrading k-NN unless features are scaled and reduced.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Non-parametric instance-based learner that classifies a query point by majority vote of its k closest training examples."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "In high dimensions, distances between all points converge, degrading k-NN unless features are scaled and reduced."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when k-Nearest Neighbors (k-NN) and Curse of Dimensionality performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply k-Nearest Neighbors (k-NN) and Curse of Dimensionality to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, k-Nearest Neighbors (k-NN) and Curse of Dimensionality directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Non-parametric instance-based learner that classifies a query point by majority vote of its k closest training examples.",
        "In high dimensions, distances between all points converge, degrading k-NN unless features are scaled and reduced."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "k-means-clustering-and-elbow-method",
    "title": "k-Means Clustering and Elbow Method",
    "subject": "Machine Learning",
    "keywords": [
      "k means",
      "clustering",
      "unsupervised learning",
      "elbow method",
      "silhouette score",
      "centroids"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "k-Means Clustering and Elbow Method — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=k-Means+Clustering+and+Elbow+Method+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "k-Means Clustering and Elbow Method — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=k-Means+Clustering+and+Elbow+Method+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "k-Means Clustering and Elbow Method — Key Exam Summary",
      "bullets": [
        "Partitions unlabeled data into k clusters by alternating between assigning points to nearest centroids and recomputing centroid means.",
        "k-Means++ initialization spreads starting centroids apart to avoid poor local minima.",
        "Master the core principle, standard trade-offs, and a concrete example of k-Means Clustering and Elbow Method for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of k-Means Clustering and Elbow Method, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Partitions unlabeled data into k clusters by alternating between assigning points to nearest centroids and recomputing centroid means. k-Means++ initialization spreads starting centroids apart to avoid poor local minima.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Partitions unlabeled data into k clusters by alternating between assigning points to nearest centroids and recomputing centroid means."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "k-Means++ initialization spreads starting centroids apart to avoid poor local minima."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when k-Means Clustering and Elbow Method performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply k-Means Clustering and Elbow Method to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, k-Means Clustering and Elbow Method directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Partitions unlabeled data into k clusters by alternating between assigning points to nearest centroids and recomputing centroid means.",
        "k-Means++ initialization spreads starting centroids apart to avoid poor local minima."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "hierarchical-clustering-and-dbscan",
    "title": "Hierarchical Clustering and DBSCAN",
    "subject": "Machine Learning",
    "keywords": [
      "dbscan",
      "hierarchical clustering",
      "dendrogram",
      "density clustering",
      "outliers"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Hierarchical Clustering and DBSCAN — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Hierarchical+Clustering+and+DBSCAN+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Hierarchical Clustering and DBSCAN — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Hierarchical+Clustering+and+DBSCAN+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Hierarchical Clustering and DBSCAN — Key Exam Summary",
      "bullets": [
        "DBSCAN groups dense regions of points separated by low-density noise without requiring the cluster count k upfront.",
        "Unlike k-Means, DBSCAN discovers arbitrarily shaped non-convex clusters and flags noise outliers automatically.",
        "Master the core principle, standard trade-offs, and a concrete example of Hierarchical Clustering and DBSCAN for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Hierarchical Clustering and DBSCAN, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "DBSCAN groups dense regions of points separated by low-density noise without requiring the cluster count k upfront. Unlike k-Means, DBSCAN discovers arbitrarily shaped non-convex clusters and flags noise outliers automatically.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "DBSCAN groups dense regions of points separated by low-density noise without requiring the cluster count k upfront."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Unlike k-Means, DBSCAN discovers arbitrarily shaped non-convex clusters and flags noise outliers automatically."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Hierarchical Clustering and DBSCAN performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Hierarchical Clustering and DBSCAN to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Hierarchical Clustering and DBSCAN directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "DBSCAN groups dense regions of points separated by low-density noise without requiring the cluster count k upfront.",
        "Unlike k-Means, DBSCAN discovers arbitrarily shaped non-convex clusters and flags noise outliers automatically."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "principal-component-analysis-pca-for-dimensionality-reduction",
    "title": "Principal Component Analysis (PCA) for Dimensionality Reduction",
    "subject": "Machine Learning",
    "keywords": [
      "pca",
      "principal component analysis",
      "dimensionality reduction",
      "covariance matrix",
      "svd"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Principal Component Analysis (PCA) for Dimensionality Reduction — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Principal+Component+Analysis+(PCA)+for+Dimensionality+Reduction+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Principal Component Analysis (PCA) for Dimensionality Reduction — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Principal+Component+Analysis+(PCA)+for+Dimensionality+Reduction+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Principal Component Analysis (PCA) for Dimensionality Reduction — Key Exam Summary",
      "bullets": [
        "Projects high-dimensional correlated features onto orthogonal principal axes that capture maximum variance.",
        "Computed via eigendecomposition of the covariance matrix or Singular Value Decomposition (SVD).",
        "Master the core principle, standard trade-offs, and a concrete example of Principal Component Analysis (PCA) for Dimensionality Reduction for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Principal Component Analysis (PCA) for Dimensionality Reduction, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Projects high-dimensional correlated features onto orthogonal principal axes that capture maximum variance. Computed via eigendecomposition of the covariance matrix or Singular Value Decomposition (SVD).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Projects high-dimensional correlated features onto orthogonal principal axes that capture maximum variance."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Computed via eigendecomposition of the covariance matrix or Singular Value Decomposition (SVD)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Principal Component Analysis (PCA) for Dimensionality Reduction performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Principal Component Analysis (PCA) for Dimensionality Reduction to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Principal Component Analysis (PCA) for Dimensionality Reduction directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Projects high-dimensional correlated features onto orthogonal principal axes that capture maximum variance.",
        "Computed via eigendecomposition of the covariance matrix or Singular Value Decomposition (SVD)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "confusion-matrix-precision-recall-f1-score-and-roc-auc",
    "title": "Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC",
    "subject": "Machine Learning",
    "keywords": [
      "confusion matrix",
      "precision",
      "recall",
      "f1 score",
      "roc auc",
      "classification metrics"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Confusion+Matrix,+Precision,+Recall,+F1-Score,+and+ROC-AUC+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Confusion+Matrix,+Precision,+Recall,+F1-Score,+and+ROC-AUC+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC — Key Exam Summary",
      "bullets": [
        "Evaluates classifiers beyond raw accuracy on imbalanced datasets using True/False Positives and Negatives.",
        "Precision prevents false alarms (spam filter); Recall prevents missed detections (cancer screening); F1 is their harmonic mean.",
        "Master the core principle, standard trade-offs, and a concrete example of Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Evaluates classifiers beyond raw accuracy on imbalanced datasets using True/False Positives and Negatives. Precision prevents false alarms (spam filter); Recall prevents missed detections (cancer screening); F1 is their harmonic mean.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Evaluates classifiers beyond raw accuracy on imbalanced datasets using True/False Positives and Negatives."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Precision prevents false alarms (spam filter); Recall prevents missed detections (cancer screening); F1 is their harmonic mean."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Evaluates classifiers beyond raw accuracy on imbalanced datasets using True/False Positives and Negatives.",
        "Precision prevents false alarms (spam filter); Recall prevents missed detections (cancer screening); F1 is their harmonic mean."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "l1-lasso-vs-l2-ridge-regularization",
    "title": "L1 (Lasso) vs L2 (Ridge) Regularization",
    "subject": "Machine Learning",
    "keywords": [
      "lasso",
      "ridge",
      "l1 regularization",
      "l2 regularization",
      "elastic net",
      "feature selection"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "L1 (Lasso) vs L2 (Ridge) Regularization — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=L1+(Lasso)+vs+L2+(Ridge)+Regularization+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "L1 (Lasso) vs L2 (Ridge) Regularization — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=L1+(Lasso)+vs+L2+(Ridge)+Regularization+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "L1 (Lasso) vs L2 (Ridge) Regularization — Key Exam Summary",
      "bullets": [
        "Adds a weight penalty to the loss function: L1 penalizes Σ|w_i| and drives irrelevant weights to exact zero; L2 penalizes Σw_i².",
        "L1 diamond constraint contours intersect axes to perform automatic sparse feature selection.",
        "Master the core principle, standard trade-offs, and a concrete example of L1 (Lasso) vs L2 (Ridge) Regularization for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of L1 (Lasso) vs L2 (Ridge) Regularization, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Adds a weight penalty to the loss function: L1 penalizes Σ|w_i| and drives irrelevant weights to exact zero; L2 penalizes Σw_i². L1 diamond constraint contours intersect axes to perform automatic sparse feature selection.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Adds a weight penalty to the loss function: L1 penalizes Σ|w_i| and drives irrelevant weights to exact zero; L2 penalizes Σw_i²."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "L1 diamond constraint contours intersect axes to perform automatic sparse feature selection."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when L1 (Lasso) vs L2 (Ridge) Regularization performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply L1 (Lasso) vs L2 (Ridge) Regularization to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, L1 (Lasso) vs L2 (Ridge) Regularization directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Adds a weight penalty to the loss function: L1 penalizes Σ|w_i| and drives irrelevant weights to exact zero; L2 penalizes Σw_i².",
        "L1 diamond constraint contours intersect axes to perform automatic sparse feature selection."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cross-validation-k-fold-stratified-leave-one-out",
    "title": "Cross-Validation (k-Fold, Stratified, Leave-One-Out)",
    "subject": "Machine Learning",
    "keywords": [
      "cross validation",
      "k fold",
      "stratified k fold",
      "hyperparameter tuning",
      "model selection"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Cross-Validation (k-Fold, Stratified, Leave-One-Out) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Cross-Validation+(k-Fold,+Stratified,+Leave-One-Out)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Cross-Validation (k-Fold, Stratified, Leave-One-Out) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Cross-Validation+(k-Fold,+Stratified,+Leave-One-Out)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Cross-Validation (k-Fold, Stratified, Leave-One-Out) — Key Exam Summary",
      "bullets": [
        "Splits training data into k folds, training on k-1 folds and validating on the held-out fold across all k rotations.",
        "Stratified k-Fold preserves exact class ratios inside every fold for imbalanced classification.",
        "Master the core principle, standard trade-offs, and a concrete example of Cross-Validation (k-Fold, Stratified, Leave-One-Out) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Cross-Validation (k-Fold, Stratified, Leave-One-Out), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Splits training data into k folds, training on k-1 folds and validating on the held-out fold across all k rotations. Stratified k-Fold preserves exact class ratios inside every fold for imbalanced classification.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Splits training data into k folds, training on k-1 folds and validating on the held-out fold across all k rotations."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Stratified k-Fold preserves exact class ratios inside every fold for imbalanced classification."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Cross-Validation (k-Fold, Stratified, Leave-One-Out) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Cross-Validation (k-Fold, Stratified, Leave-One-Out) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Cross-Validation (k-Fold, Stratified, Leave-One-Out) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Splits training data into k folds, training on k-1 folds and validating on the held-out fold across all k rotations.",
        "Stratified k-Fold preserves exact class ratios inside every fold for imbalanced classification."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "naive-bayes-classifier-and-laplace-smoothing",
    "title": "Naive Bayes Classifier and Laplace Smoothing",
    "subject": "Machine Learning",
    "keywords": [
      "naive bayes",
      "bayes theorem",
      "laplace smoothing",
      "spam filtering",
      "text classification"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Naive Bayes Classifier and Laplace Smoothing — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Naive+Bayes+Classifier+and+Laplace+Smoothing+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Naive Bayes Classifier and Laplace Smoothing — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Naive+Bayes+Classifier+and+Laplace+Smoothing+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Naive Bayes Classifier and Laplace Smoothing — Key Exam Summary",
      "bullets": [
        "Applies Bayes' Theorem under conditional feature independence P(X|Y) = Π P(x_i|Y) for ultra-fast probabilistic classification.",
        "Laplace (+1) smoothing prevents unseen test words from zeroing out the entire posterior product.",
        "Master the core principle, standard trade-offs, and a concrete example of Naive Bayes Classifier and Laplace Smoothing for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Naive Bayes Classifier and Laplace Smoothing, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Applies Bayes' Theorem under conditional feature independence P(X|Y) = Π P(x_i|Y) for ultra-fast probabilistic classification. Laplace (+1) smoothing prevents unseen test words from zeroing out the entire posterior product.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Applies Bayes' Theorem under conditional feature independence P(X|Y) = Π P(x_i|Y) for ultra-fast probabilistic classification."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Laplace (+1) smoothing prevents unseen test words from zeroing out the entire posterior product."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Naive Bayes Classifier and Laplace Smoothing performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Naive Bayes Classifier and Laplace Smoothing to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Naive Bayes Classifier and Laplace Smoothing directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Applies Bayes' Theorem under conditional feature independence P(X|Y) = Π P(x_i|Y) for ultra-fast probabilistic classification.",
        "Laplace (+1) smoothing prevents unseen test words from zeroing out the entire posterior product."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "convolutional-neural-networks-cnn-pooling-stride-padding",
    "title": "Convolutional Neural Networks (CNN — Pooling, Stride, Padding)",
    "subject": "Machine Learning",
    "keywords": [
      "cnn",
      "convolutional neural network",
      "conv2d",
      "max pooling",
      "receptive field",
      "computer vision"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Convolutional Neural Networks (CNN — Pooling, Stride, Padding) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Convolutional+Neural+Networks+(CNN+—+Pooling,+Stride,+Padding)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Convolutional Neural Networks (CNN — Pooling, Stride, Padding) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Convolutional+Neural+Networks+(CNN+—+Pooling,+Stride,+Padding)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Convolutional Neural Networks (CNN — Pooling, Stride, Padding) — Key Exam Summary",
      "bullets": [
        "Extracts spatial hierarchies of visual features (edges -> textures -> objects) using shared learnable convolution filters.",
        "Output dimension = floor((W - K + 2P) / S) + 1; parameter sharing provides translation equivariance.",
        "Master the core principle, standard trade-offs, and a concrete example of Convolutional Neural Networks (CNN — Pooling, Stride, Padding) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Convolutional Neural Networks (CNN — Pooling, Stride, Padding), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Extracts spatial hierarchies of visual features (edges -> textures -> objects) using shared learnable convolution filters. Output dimension = floor((W - K + 2P) / S) + 1; parameter sharing provides translation equivariance.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Extracts spatial hierarchies of visual features (edges -> textures -> objects) using shared learnable convolution filters."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Output dimension = floor((W - K + 2P) / S) + 1; parameter sharing provides translation equivariance."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Convolutional Neural Networks (CNN — Pooling, Stride, Padding) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Convolutional Neural Networks (CNN — Pooling, Stride, Padding) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Convolutional Neural Networks (CNN — Pooling, Stride, Padding) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Extracts spatial hierarchies of visual features (edges -> textures -> objects) using shared learnable convolution filters.",
        "Output dimension = floor((W - K + 2P) / S) + 1; parameter sharing provides translation equivariance."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "recurrent-neural-networks-rnn-lstm-and-gru",
    "title": "Recurrent Neural Networks (RNN), LSTM, and GRU",
    "subject": "Machine Learning",
    "keywords": [
      "rnn",
      "lstm",
      "gru",
      "sequence modeling",
      "vanishing gradient",
      "forget gate"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Recurrent Neural Networks (RNN), LSTM, and GRU — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Recurrent+Neural+Networks+(RNN),+LSTM,+and+GRU+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Recurrent Neural Networks (RNN), LSTM, and GRU — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Recurrent+Neural+Networks+(RNN),+LSTM,+and+GRU+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Recurrent Neural Networks (RNN), LSTM, and GRU — Key Exam Summary",
      "bullets": [
        "Processes sequential data using hidden states; LSTMs add forget, input, and output gates with an additive cell highway.",
        "The LSTM cell state highway prevents vanishing gradients across long temporal dependencies.",
        "Master the core principle, standard trade-offs, and a concrete example of Recurrent Neural Networks (RNN), LSTM, and GRU for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Recurrent Neural Networks (RNN), LSTM, and GRU, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Processes sequential data using hidden states; LSTMs add forget, input, and output gates with an additive cell highway. The LSTM cell state highway prevents vanishing gradients across long temporal dependencies.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Processes sequential data using hidden states; LSTMs add forget, input, and output gates with an additive cell highway."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "The LSTM cell state highway prevents vanishing gradients across long temporal dependencies."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Recurrent Neural Networks (RNN), LSTM, and GRU performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Recurrent Neural Networks (RNN), LSTM, and GRU to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Recurrent Neural Networks (RNN), LSTM, and GRU directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Processes sequential data using hidden states; LSTMs add forget, input, and output gates with an additive cell highway.",
        "The LSTM cell state highway prevents vanishing gradients across long temporal dependencies."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "transformer-architecture-and-self-attention-mechanism",
    "title": "Transformer Architecture and Self-Attention Mechanism",
    "subject": "Machine Learning",
    "keywords": [
      "transformer",
      "self attention",
      "multi head attention",
      "positional encoding",
      "qkv",
      "attention is all you need"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Transformer Architecture and Self-Attention Mechanism — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Transformer+Architecture+and+Self-Attention+Mechanism+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Transformer Architecture and Self-Attention Mechanism — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Transformer+Architecture+and+Self-Attention+Mechanism+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Transformer Architecture and Self-Attention Mechanism — Key Exam Summary",
      "bullets": [
        "Replaces sequential recurrence with parallel Scaled Dot-Product Self-Attention: Attention(Q,K,V) = softmax(QK^T / √d_k)V.",
        "Multi-head attention attends to multiple syntactic and semantic subspaces simultaneously across the sequence.",
        "Master the core principle, standard trade-offs, and a concrete example of Transformer Architecture and Self-Attention Mechanism for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Transformer Architecture and Self-Attention Mechanism, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Replaces sequential recurrence with parallel Scaled Dot-Product Self-Attention: Attention(Q,K,V) = softmax(QK^T / √d_k)V. Multi-head attention attends to multiple syntactic and semantic subspaces simultaneously across the sequence.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Replaces sequential recurrence with parallel Scaled Dot-Product Self-Attention: Attention(Q,K,V) = softmax(QK^T / √d_k)V."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Multi-head attention attends to multiple syntactic and semantic subspaces simultaneously across the sequence."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Transformer Architecture and Self-Attention Mechanism performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Transformer Architecture and Self-Attention Mechanism to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Transformer Architecture and Self-Attention Mechanism directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Replaces sequential recurrence with parallel Scaled Dot-Product Self-Attention: Attention(Q,K,V) = softmax(QK^T / √d_k)V.",
        "Multi-head attention attends to multiple syntactic and semantic subspaces simultaneously across the sequence."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "batch-normalization-vs-layer-normalization",
    "title": "Batch Normalization vs Layer Normalization",
    "subject": "Machine Learning",
    "keywords": [
      "batch norm",
      "layer norm",
      "internal covariate shift",
      "deep learning",
      "transformer normalization"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Batch Normalization vs Layer Normalization — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Batch+Normalization+vs+Layer+Normalization+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Batch Normalization vs Layer Normalization — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Batch+Normalization+vs+Layer+Normalization+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Batch Normalization vs Layer Normalization — Key Exam Summary",
      "bullets": [
        "BatchNorm normalizes activations across the mini-batch per channel (standard in CNNs); LayerNorm normalizes across features per token (standard in Transformers).",
        "LayerNorm works identically during training and single-token autoregressive inference.",
        "Master the core principle, standard trade-offs, and a concrete example of Batch Normalization vs Layer Normalization for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Batch Normalization vs Layer Normalization, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "BatchNorm normalizes activations across the mini-batch per channel (standard in CNNs); LayerNorm normalizes across features per token (standard in Transformers). LayerNorm works identically during training and single-token autoregressive inference.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "BatchNorm normalizes activations across the mini-batch per channel (standard in CNNs); LayerNorm normalizes across features per token (standard in Transformers)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "LayerNorm works identically during training and single-token autoregressive inference."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Batch Normalization vs Layer Normalization performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Batch Normalization vs Layer Normalization to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Batch Normalization vs Layer Normalization directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "BatchNorm normalizes activations across the mini-batch per channel (standard in CNNs); LayerNorm normalizes across features per token (standard in Transformers).",
        "LayerNorm works identically during training and single-token autoregressive inference."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "activation-functions-sigmoid-tanh-relu-leaky-relu-gelu-softmax",
    "title": "Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax",
    "subject": "Machine Learning",
    "keywords": [
      "activation function",
      "relu",
      "gelu",
      "sigmoid",
      "softmax",
      "dying relu"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Activation+Functions:+Sigmoid,+Tanh,+ReLU,+Leaky+ReLU,+GELU,+Softmax+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Activation+Functions:+Sigmoid,+Tanh,+ReLU,+Leaky+ReLU,+GELU,+Softmax+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax — Key Exam Summary",
      "bullets": [
        "Injects non-linearity into neural layers so networks can approximate arbitrary continuous functions.",
        "ReLU avoids saturation for positive inputs; GELU is the smooth standard inside modern Transformers (BERT, GPT, Gemini).",
        "Master the core principle, standard trade-offs, and a concrete example of Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Injects non-linearity into neural layers so networks can approximate arbitrary continuous functions. ReLU avoids saturation for positive inputs; GELU is the smooth standard inside modern Transformers (BERT, GPT, Gemini).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Injects non-linearity into neural layers so networks can approximate arbitrary continuous functions."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "ReLU avoids saturation for positive inputs; GELU is the smooth standard inside modern Transformers (BERT, GPT, Gemini)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Activation Functions: Sigmoid, Tanh, ReLU, Leaky ReLU, GELU, Softmax directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Injects non-linearity into neural layers so networks can approximate arbitrary continuous functions.",
        "ReLU avoids saturation for positive inputs; GELU is the smooth standard inside modern Transformers (BERT, GPT, Gemini)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "deep-learning-optimizers-sgd-with-momentum-rmsprop-and-adam",
    "title": "Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam",
    "subject": "Machine Learning",
    "keywords": [
      "adam",
      "sgd",
      "momentum",
      "rmsprop",
      "adamw",
      "optimizer"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Deep+Learning+Optimizers:+SGD+with+Momentum,+RMSProp,+and+Adam+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Deep+Learning+Optimizers:+SGD+with+Momentum,+RMSProp,+and+Adam+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam — Key Exam Summary",
      "bullets": [
        "Adam combines first-moment momentum ( exponentially weighted gradient mean) with second-moment adaptive per-parameter scaling.",
        "AdamW decouples weight decay from gradient scaling for superior Transformer generalization.",
        "Master the core principle, standard trade-offs, and a concrete example of Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Adam combines first-moment momentum ( exponentially weighted gradient mean) with second-moment adaptive per-parameter scaling. AdamW decouples weight decay from gradient scaling for superior Transformer generalization.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Adam combines first-moment momentum ( exponentially weighted gradient mean) with second-moment adaptive per-parameter scaling."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "AdamW decouples weight decay from gradient scaling for superior Transformer generalization."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Deep Learning Optimizers: SGD with Momentum, RMSProp, and Adam directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Adam combines first-moment momentum ( exponentially weighted gradient mean) with second-moment adaptive per-parameter scaling.",
        "AdamW decouples weight decay from gradient scaling for superior Transformer generalization."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "generative-adversarial-networks-gans-and-diffusion-models",
    "title": "Generative Adversarial Networks (GANs) and Diffusion Models",
    "subject": "Machine Learning",
    "keywords": [
      "gan",
      "diffusion model",
      "generator",
      "discriminator",
      "minimax game",
      "denoising"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Generative Adversarial Networks (GANs) and Diffusion Models — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Generative+Adversarial+Networks+(GANs)+and+Diffusion+Models+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Generative Adversarial Networks (GANs) and Diffusion Models — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Generative+Adversarial+Networks+(GANs)+and+Diffusion+Models+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Generative Adversarial Networks (GANs) and Diffusion Models — Key Exam Summary",
      "bullets": [
        "GANs pit a Generator against a Discriminator in a minimax game; Diffusion models learn to reverse a gradual Gaussian noise process.",
        "Denoising Diffusion Probabilistic Models (DDPM) avoid GAN mode collapse and produce state-of-the-art image synthesis.",
        "Master the core principle, standard trade-offs, and a concrete example of Generative Adversarial Networks (GANs) and Diffusion Models for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Generative Adversarial Networks (GANs) and Diffusion Models, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "GANs pit a Generator against a Discriminator in a minimax game; Diffusion models learn to reverse a gradual Gaussian noise process. Denoising Diffusion Probabilistic Models (DDPM) avoid GAN mode collapse and produce state-of-the-art image synthesis.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "GANs pit a Generator against a Discriminator in a minimax game; Diffusion models learn to reverse a gradual Gaussian noise process."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Denoising Diffusion Probabilistic Models (DDPM) avoid GAN mode collapse and produce state-of-the-art image synthesis."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Generative Adversarial Networks (GANs) and Diffusion Models performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Generative Adversarial Networks (GANs) and Diffusion Models to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Generative Adversarial Networks (GANs) and Diffusion Models directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "GANs pit a Generator against a Discriminator in a minimax game; Diffusion models learn to reverse a gradual Gaussian noise process.",
        "Denoising Diffusion Probabilistic Models (DDPM) avoid GAN mode collapse and produce state-of-the-art image synthesis."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "autoencoders-and-variational-autoencoders-vae",
    "title": "Autoencoders and Variational Autoencoders (VAE)",
    "subject": "Machine Learning",
    "keywords": [
      "autoencoder",
      "vae",
      "latent space",
      "elbo",
      "kl divergence",
      "encoder decoder"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Autoencoders and Variational Autoencoders (VAE) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Autoencoders+and+Variational+Autoencoders+(VAE)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Autoencoders and Variational Autoencoders (VAE) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Autoencoders+and+Variational+Autoencoders+(VAE)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Autoencoders and Variational Autoencoders (VAE) — Key Exam Summary",
      "bullets": [
        "Compresses inputs into a low-dimensional latent bottleneck and reconstructs them; VAEs enforce a smooth Gaussian latent prior via KL divergence.",
        "VAEs enable continuous latent interpolation and generative sampling.",
        "Master the core principle, standard trade-offs, and a concrete example of Autoencoders and Variational Autoencoders (VAE) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Autoencoders and Variational Autoencoders (VAE), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Compresses inputs into a low-dimensional latent bottleneck and reconstructs them; VAEs enforce a smooth Gaussian latent prior via KL divergence. VAEs enable continuous latent interpolation and generative sampling.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Compresses inputs into a low-dimensional latent bottleneck and reconstructs them; VAEs enforce a smooth Gaussian latent prior via KL divergence."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "VAEs enable continuous latent interpolation and generative sampling."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Autoencoders and Variational Autoencoders (VAE) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Autoencoders and Variational Autoencoders (VAE) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Autoencoders and Variational Autoencoders (VAE) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Compresses inputs into a low-dimensional latent bottleneck and reconstructs them; VAEs enforce a smooth Gaussian latent prior via KL divergence.",
        "VAEs enable continuous latent interpolation and generative sampling."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "transfer-learning-fine-tuning-and-lora-low-rank-adaptation",
    "title": "Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation)",
    "subject": "Machine Learning",
    "keywords": [
      "transfer learning",
      "fine tuning",
      "lora",
      "peft",
      "pretrained model"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Transfer+Learning,+Fine-Tuning,+and+LoRA+(Low-Rank+Adaptation)+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Transfer+Learning,+Fine-Tuning,+and+LoRA+(Low-Rank+Adaptation)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) — Key Exam Summary",
      "bullets": [
        "Adapts a large pretrained foundation model to a downstream task; LoRA freezes base weights and trains tiny rank-r decomposition matrices ΔW = A·B.",
        "LoRA reduces trainable parameters by >99% with near-zero inference latency overhead.",
        "Master the core principle, standard trade-offs, and a concrete example of Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Adapts a large pretrained foundation model to a downstream task; LoRA freezes base weights and trains tiny rank-r decomposition matrices ΔW = A·B. LoRA reduces trainable parameters by >99% with near-zero inference latency overhead.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Adapts a large pretrained foundation model to a downstream task; LoRA freezes base weights and trains tiny rank-r decomposition matrices ΔW = A·B."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "LoRA reduces trainable parameters by >99% with near-zero inference latency overhead."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Transfer Learning, Fine-Tuning, and LoRA (Low-Rank Adaptation) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Adapts a large pretrained foundation model to a downstream task; LoRA freezes base weights and trains tiny rank-r decomposition matrices ΔW = A·B.",
        "LoRA reduces trainable parameters by >99% with near-zero inference latency overhead."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "reinforcement-learning-markov-decision-processes-mdp-and-q-learning",
    "title": "Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning",
    "subject": "Machine Learning",
    "keywords": [
      "reinforcement learning",
      "mdp",
      "q learning",
      "bellman equation",
      "exploration exploitation",
      "policy"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Reinforcement+Learning:+Markov+Decision+Processes+(MDP)+and+Q-Learning+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Reinforcement+Learning:+Markov+Decision+Processes+(MDP)+and+Q-Learning+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning — Key Exam Summary",
      "bullets": [
        "An agent learns an optimal policy π*(s) by interacting with an environment to maximize cumulative discounted reward γ^t R_t.",
        "Q-Learning iteratively applies the Bellman optimality update off-policy using ε-greedy exploration.",
        "Master the core principle, standard trade-offs, and a concrete example of Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "An agent learns an optimal policy π*(s) by interacting with an environment to maximize cumulative discounted reward γ^t R_t. Q-Learning iteratively applies the Bellman optimality update off-policy using ε-greedy exploration.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "An agent learns an optimal policy π*(s) by interacting with an environment to maximize cumulative discounted reward γ^t R_t."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Q-Learning iteratively applies the Bellman optimality update off-policy using ε-greedy exploration."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Reinforcement Learning: Markov Decision Processes (MDP) and Q-Learning directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "An agent learns an optimal policy π*(s) by interacting with an environment to maximize cumulative discounted reward γ^t R_t.",
        "Q-Learning iteratively applies the Bellman optimality update off-policy using ε-greedy exploration."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "feature-engineering-one-hot-encoding-standardization-and-imputation",
    "title": "Feature Engineering: One-Hot Encoding, Standardization, and Imputation",
    "subject": "Machine Learning",
    "keywords": [
      "feature engineering",
      "standardization",
      "min max scaling",
      "one hot encoding",
      "missing values"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Feature Engineering: One-Hot Encoding, Standardization, and Imputation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Feature+Engineering:+One-Hot+Encoding,+Standardization,+and+Imputation+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Feature Engineering: One-Hot Encoding, Standardization, and Imputation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Feature+Engineering:+One-Hot+Encoding,+Standardization,+and+Imputation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Feature Engineering: One-Hot Encoding, Standardization, and Imputation — Key Exam Summary",
      "bullets": [
        "Transforms raw dirty tabular columns into numerical, scale-normalized tensors suitable for machine learning algorithms.",
        "Always fit scalers and imputers exclusively on the training split to prevent data leakage into test evaluation.",
        "Master the core principle, standard trade-offs, and a concrete example of Feature Engineering: One-Hot Encoding, Standardization, and Imputation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Feature Engineering: One-Hot Encoding, Standardization, and Imputation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Transforms raw dirty tabular columns into numerical, scale-normalized tensors suitable for machine learning algorithms. Always fit scalers and imputers exclusively on the training split to prevent data leakage into test evaluation.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Transforms raw dirty tabular columns into numerical, scale-normalized tensors suitable for machine learning algorithms."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Always fit scalers and imputers exclusively on the training split to prevent data leakage into test evaluation."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Feature Engineering: One-Hot Encoding, Standardization, and Imputation performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Feature Engineering: One-Hot Encoding, Standardization, and Imputation to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Feature Engineering: One-Hot Encoding, Standardization, and Imputation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Transforms raw dirty tabular columns into numerical, scale-normalized tensors suitable for machine learning algorithms.",
        "Always fit scalers and imputers exclusively on the training split to prevent data leakage into test evaluation."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "explainable-ai-xai-shap-and-lime",
    "title": "Explainable AI (XAI): SHAP and LIME",
    "subject": "Machine Learning",
    "keywords": [
      "shap",
      "lime",
      "explainable ai",
      "xai",
      "feature importance",
      "shapley values"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Explainable AI (XAI): SHAP and LIME — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Explainable+AI+(XAI):+SHAP+and+LIME+Machine+Learning+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Explainable AI (XAI): SHAP and LIME — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Explainable+AI+(XAI):+SHAP+and+LIME+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Explainable AI (XAI): SHAP and LIME — Key Exam Summary",
      "bullets": [
        "Explains black-box model predictions using game-theoretic Shapley values (SHAP) or local linear surrogate approximations (LIME).",
        "Essential for high-stakes medical, financial, and regulatory AI auditing.",
        "Master the core principle, standard trade-offs, and a concrete example of Explainable AI (XAI): SHAP and LIME for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Explainable AI (XAI): SHAP and LIME, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Explains black-box model predictions using game-theoretic Shapley values (SHAP) or local linear surrogate approximations (LIME). Essential for high-stakes medical, financial, and regulatory AI auditing.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Explains black-box model predictions using game-theoretic Shapley values (SHAP) or local linear surrogate approximations (LIME)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Essential for high-stakes medical, financial, and regulatory AI auditing."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Explainable AI (XAI): SHAP and LIME performs best in Machine Learning, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Explainable AI (XAI): SHAP and LIME to a standard Machine Learning problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Machine Learning, Explainable AI (XAI): SHAP and LIME directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Explains black-box model predictions using game-theoretic Shapley values (SHAP) or local linear surrogate approximations (LIME).",
        "Essential for high-stakes medical, financial, and regulatory AI auditing."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "a-search-algorithm-and-admissible-heuristics",
    "title": "A* Search Algorithm and Admissible Heuristics",
    "subject": "Artificial Intelligence",
    "keywords": [
      "a star",
      "a* search",
      "heuristic",
      "admissible heuristic",
      "informed search",
      "pathfinding"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "A* Search Algorithm and Admissible Heuristics — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=A*+Search+Algorithm+and+Admissible+Heuristics+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "A* Search Algorithm and Admissible Heuristics — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=A*+Search+Algorithm+and+Admissible+Heuristics+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "A* Search Algorithm and Admissible Heuristics — Key Exam Summary",
      "bullets": [
        "Evaluates search nodes using f(n) = g(n) + h(n), combining actual path cost g(n) from start with estimated heuristic cost h(n) to goal.",
        "If heuristic h(n) never overestimates true cost (admissible) and is consistent, A* is guaranteed optimal.",
        "Master the core principle, standard trade-offs, and a concrete example of A* Search Algorithm and Admissible Heuristics for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of A* Search Algorithm and Admissible Heuristics, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Evaluates search nodes using f(n) = g(n) + h(n), combining actual path cost g(n) from start with estimated heuristic cost h(n) to goal. If heuristic h(n) never overestimates true cost (admissible) and is consistent, A* is guaranteed optimal.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Evaluates search nodes using f(n) = g(n) + h(n), combining actual path cost g(n) from start with estimated heuristic cost h(n) to goal."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "If heuristic h(n) never overestimates true cost (admissible) and is consistent, A* is guaranteed optimal."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when A* Search Algorithm and Admissible Heuristics performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply A* Search Algorithm and Admissible Heuristics to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, A* Search Algorithm and Admissible Heuristics directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Evaluates search nodes using f(n) = g(n) + h(n), combining actual path cost g(n) from start with estimated heuristic cost h(n) to goal.",
        "If heuristic h(n) never overestimates true cost (admissible) and is consistent, A* is guaranteed optimal."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "minimax-algorithm-and-alpha-beta-pruning",
    "title": "Minimax Algorithm and Alpha-Beta Pruning",
    "subject": "Artificial Intelligence",
    "keywords": [
      "minimax",
      "alpha beta pruning",
      "game tree",
      "adversarial search",
      "chess ai"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Minimax Algorithm and Alpha-Beta Pruning — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Minimax+Algorithm+and+Alpha-Beta+Pruning+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Minimax Algorithm and Alpha-Beta Pruning — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Minimax+Algorithm+and+Alpha-Beta+Pruning+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Minimax Algorithm and Alpha-Beta Pruning — Key Exam Summary",
      "bullets": [
        "Computes optimal moves in zero-sum two-player games; Alpha-Beta pruning cuts branches that cannot influence the final decision.",
        "With optimal move ordering, Alpha-Beta doubles searchable tree depth from O(b^d) to O(b^(d/2)).",
        "Master the core principle, standard trade-offs, and a concrete example of Minimax Algorithm and Alpha-Beta Pruning for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Minimax Algorithm and Alpha-Beta Pruning, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Computes optimal moves in zero-sum two-player games; Alpha-Beta pruning cuts branches that cannot influence the final decision. With optimal move ordering, Alpha-Beta doubles searchable tree depth from O(b^d) to O(b^(d/2)).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Computes optimal moves in zero-sum two-player games; Alpha-Beta pruning cuts branches that cannot influence the final decision."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "With optimal move ordering, Alpha-Beta doubles searchable tree depth from O(b^d) to O(b^(d/2))."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Minimax Algorithm and Alpha-Beta Pruning performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Minimax Algorithm and Alpha-Beta Pruning to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Minimax Algorithm and Alpha-Beta Pruning directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Computes optimal moves in zero-sum two-player games; Alpha-Beta pruning cuts branches that cannot influence the final decision.",
        "With optimal move ordering, Alpha-Beta doubles searchable tree depth from O(b^d) to O(b^(d/2))."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "constraint-satisfaction-problems-csp-and-backtracking",
    "title": "Constraint Satisfaction Problems (CSP) and Backtracking",
    "subject": "Artificial Intelligence",
    "keywords": [
      "csp",
      "arc consistency",
      "ac3",
      "mrv heuristic",
      "forward checking",
      "artificial intelligence"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Constraint Satisfaction Problems (CSP) and Backtracking — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Constraint+Satisfaction+Problems+(CSP)+and+Backtracking+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Constraint Satisfaction Problems (CSP) and Backtracking — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Constraint+Satisfaction+Problems+(CSP)+and+Backtracking+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Constraint Satisfaction Problems (CSP) and Backtracking — Key Exam Summary",
      "bullets": [
        "Solves variables over finite domains subject to constraints using Minimum Remaining Values (MRV) and AC-3 arc consistency.",
        "Forward checking prunes neighbor domains immediately upon variable assignment.",
        "Master the core principle, standard trade-offs, and a concrete example of Constraint Satisfaction Problems (CSP) and Backtracking for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Constraint Satisfaction Problems (CSP) and Backtracking, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Solves variables over finite domains subject to constraints using Minimum Remaining Values (MRV) and AC-3 arc consistency. Forward checking prunes neighbor domains immediately upon variable assignment.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Solves variables over finite domains subject to constraints using Minimum Remaining Values (MRV) and AC-3 arc consistency."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Forward checking prunes neighbor domains immediately upon variable assignment."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Constraint Satisfaction Problems (CSP) and Backtracking performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Constraint Satisfaction Problems (CSP) and Backtracking to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Constraint Satisfaction Problems (CSP) and Backtracking directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Solves variables over finite domains subject to constraints using Minimum Remaining Values (MRV) and AC-3 arc consistency.",
        "Forward checking prunes neighbor domains immediately upon variable assignment."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "propositional-logic-first-order-logic-and-resolution",
    "title": "Propositional Logic, First-Order Logic, and Resolution",
    "subject": "Artificial Intelligence",
    "keywords": [
      "first order logic",
      "propositional logic",
      "resolution",
      "cnf",
      "unification",
      "inference"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Propositional Logic, First-Order Logic, and Resolution — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Propositional+Logic,+First-Order+Logic,+and+Resolution+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Propositional Logic, First-Order Logic, and Resolution — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Propositional+Logic,+First-Order+Logic,+and+Resolution+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Propositional Logic, First-Order Logic, and Resolution — Key Exam Summary",
      "bullets": [
        "Formal knowledge representation systems supporting automated theorem proving via Conjunctive Normal Form (CNF) and Resolution refutation.",
        "Unification binds quantified variables in First-Order Logic predicates during inference.",
        "Master the core principle, standard trade-offs, and a concrete example of Propositional Logic, First-Order Logic, and Resolution for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Propositional Logic, First-Order Logic, and Resolution, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Formal knowledge representation systems supporting automated theorem proving via Conjunctive Normal Form (CNF) and Resolution refutation. Unification binds quantified variables in First-Order Logic predicates during inference.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Formal knowledge representation systems supporting automated theorem proving via Conjunctive Normal Form (CNF) and Resolution refutation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Unification binds quantified variables in First-Order Logic predicates during inference."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Propositional Logic, First-Order Logic, and Resolution performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Propositional Logic, First-Order Logic, and Resolution to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Propositional Logic, First-Order Logic, and Resolution directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Formal knowledge representation systems supporting automated theorem proving via Conjunctive Normal Form (CNF) and Resolution refutation.",
        "Unification binds quantified variables in First-Order Logic predicates during inference."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "bayesian-belief-networks-and-probabilistic-reasoning",
    "title": "Bayesian Belief Networks and Probabilistic Reasoning",
    "subject": "Artificial Intelligence",
    "keywords": [
      "bayesian network",
      "conditional independence",
      "dag",
      "probabilistic inference",
      "d separation"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Bayesian Belief Networks and Probabilistic Reasoning — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Bayesian+Belief+Networks+and+Probabilistic+Reasoning+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Bayesian Belief Networks and Probabilistic Reasoning — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Bayesian+Belief+Networks+and+Probabilistic+Reasoning+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Bayesian Belief Networks and Probabilistic Reasoning — Key Exam Summary",
      "bullets": [
        "Represents joint probability distributions compactly as a Directed Acyclic Graph (DAG) of conditional probability tables.",
        "Factorizes P(X1..Xn) = Π P(Xi | Parents(Xi)), avoiding exponential state blowup.",
        "Master the core principle, standard trade-offs, and a concrete example of Bayesian Belief Networks and Probabilistic Reasoning for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Bayesian Belief Networks and Probabilistic Reasoning, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Represents joint probability distributions compactly as a Directed Acyclic Graph (DAG) of conditional probability tables. Factorizes P(X1..Xn) = Π P(Xi | Parents(Xi)), avoiding exponential state blowup.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Represents joint probability distributions compactly as a Directed Acyclic Graph (DAG) of conditional probability tables."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Factorizes P(X1..Xn) = Π P(Xi | Parents(Xi)), avoiding exponential state blowup."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Bayesian Belief Networks and Probabilistic Reasoning performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Bayesian Belief Networks and Probabilistic Reasoning to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Bayesian Belief Networks and Probabilistic Reasoning directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Represents joint probability distributions compactly as a Directed Acyclic Graph (DAG) of conditional probability tables.",
        "Factorizes P(X1..Xn) = Π P(Xi | Parents(Xi)), avoiding exponential state blowup."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "tokenization-in-nlp-wordpiece-bpe-byte-pair-encoding-and-unigram",
    "title": "Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram",
    "subject": "Artificial Intelligence",
    "keywords": [
      "tokenization",
      "bpe",
      "byte pair encoding",
      "wordpiece",
      "subword",
      "nlp"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Tokenization+in+NLP:+WordPiece,+BPE+(Byte-Pair+Encoding),+and+Unigram+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Tokenization+in+NLP:+WordPiece,+BPE+(Byte-Pair+Encoding),+and+Unigram+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram — Key Exam Summary",
      "bullets": [
        "Subword tokenizers merge frequent character pairs iteratively to balance vocabulary size against out-of-vocabulary rare words.",
        "BPE powers GPT models, whereas WordPiece and SentencePiece power BERT and T5/Llama.",
        "Master the core principle, standard trade-offs, and a concrete example of Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Subword tokenizers merge frequent character pairs iteratively to balance vocabulary size against out-of-vocabulary rare words. BPE powers GPT models, whereas WordPiece and SentencePiece power BERT and T5/Llama.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Subword tokenizers merge frequent character pairs iteratively to balance vocabulary size against out-of-vocabulary rare words."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "BPE powers GPT models, whereas WordPiece and SentencePiece power BERT and T5/Llama."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Tokenization in NLP: WordPiece, BPE (Byte-Pair Encoding), and Unigram directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Subword tokenizers merge frequent character pairs iteratively to balance vocabulary size against out-of-vocabulary rare words.",
        "BPE powers GPT models, whereas WordPiece and SentencePiece power BERT and T5/Llama."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "tf-idf-and-bag-of-words-text-representation",
    "title": "TF-IDF and Bag-of-Words Text Representation",
    "subject": "Artificial Intelligence",
    "keywords": [
      "tf idf",
      "bag of words",
      "term frequency",
      "inverse document frequency",
      "information retrieval"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "TF-IDF and Bag-of-Words Text Representation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=TF-IDF+and+Bag-of-Words+Text+Representation+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "TF-IDF and Bag-of-Words Text Representation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=TF-IDF+and+Bag-of-Words+Text+Representation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "TF-IDF and Bag-of-Words Text Representation — Key Exam Summary",
      "bullets": [
        "Weights word importance in a document proportional to Term Frequency (TF) and inversely proportional to corpus Document Frequency (IDF).",
        "Downweights ubiquitous stop-words while highlighting discriminative domain keywords.",
        "Master the core principle, standard trade-offs, and a concrete example of TF-IDF and Bag-of-Words Text Representation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of TF-IDF and Bag-of-Words Text Representation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Weights word importance in a document proportional to Term Frequency (TF) and inversely proportional to corpus Document Frequency (IDF). Downweights ubiquitous stop-words while highlighting discriminative domain keywords.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Weights word importance in a document proportional to Term Frequency (TF) and inversely proportional to corpus Document Frequency (IDF)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Downweights ubiquitous stop-words while highlighting discriminative domain keywords."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when TF-IDF and Bag-of-Words Text Representation performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply TF-IDF and Bag-of-Words Text Representation to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, TF-IDF and Bag-of-Words Text Representation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Weights word importance in a document proportional to Term Frequency (TF) and inversely proportional to corpus Document Frequency (IDF).",
        "Downweights ubiquitous stop-words while highlighting discriminative domain keywords."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "word-embeddings-word2vec-cbow-skip-gram-and-glove",
    "title": "Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe",
    "subject": "Artificial Intelligence",
    "keywords": [
      "word2vec",
      "skip gram",
      "cbow",
      "glove",
      "word embeddings",
      "cosine similarity"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Word+Embeddings:+Word2Vec+(CBOW,+Skip-Gram)+and+GloVe+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Word+Embeddings:+Word2Vec+(CBOW,+Skip-Gram)+and+GloVe+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe — Key Exam Summary",
      "bullets": [
        "Learns dense vector representations where semantically similar words cluster together in vector space (King - Man + Woman ≈ Queen).",
        "Skip-Gram predicts context words from a center word and excels on infrequent terms.",
        "Master the core principle, standard trade-offs, and a concrete example of Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Learns dense vector representations where semantically similar words cluster together in vector space (King - Man + Woman ≈ Queen). Skip-Gram predicts context words from a center word and excels on infrequent terms.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Learns dense vector representations where semantically similar words cluster together in vector space (King - Man + Woman ≈ Queen)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Skip-Gram predicts context words from a center word and excels on infrequent terms."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Word Embeddings: Word2Vec (CBOW, Skip-Gram) and GloVe directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Learns dense vector representations where semantically similar words cluster together in vector space (King - Man + Woman ≈ Queen).",
        "Skip-Gram predicts context words from a center word and excels on infrequent terms."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "bert-vs-gpt-bidirectional-encoder-vs-autoregressive-decoder",
    "title": "BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder",
    "subject": "Artificial Intelligence",
    "keywords": [
      "bert",
      "gpt",
      "masked language model",
      "autoregressive",
      "llm",
      "transformer"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=BERT+vs+GPT:+Bidirectional+Encoder+vs+Autoregressive+Decoder+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=BERT+vs+GPT:+Bidirectional+Encoder+vs+Autoregressive+Decoder+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder — Key Exam Summary",
      "bullets": [
        "BERT is a bidirectional Transformer encoder pretrained with Masked Language Modeling; GPT is a causal left-to-right decoder.",
        "BERT excels at classification and extraction; GPT excels at open-ended text generation and reasoning.",
        "Master the core principle, standard trade-offs, and a concrete example of BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "BERT is a bidirectional Transformer encoder pretrained with Masked Language Modeling; GPT is a causal left-to-right decoder. BERT excels at classification and extraction; GPT excels at open-ended text generation and reasoning.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "BERT is a bidirectional Transformer encoder pretrained with Masked Language Modeling; GPT is a causal left-to-right decoder."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "BERT excels at classification and extraction; GPT excels at open-ended text generation and reasoning."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, BERT vs GPT: Bidirectional Encoder vs Autoregressive Decoder directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "BERT is a bidirectional Transformer encoder pretrained with Masked Language Modeling; GPT is a causal left-to-right decoder.",
        "BERT excels at classification and extraction; GPT excels at open-ended text generation and reasoning."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "retrieval-augmented-generation-rag-architecture",
    "title": "Retrieval-Augmented Generation (RAG) Architecture",
    "subject": "Artificial Intelligence",
    "keywords": [
      "rag",
      "retrieval augmented generation",
      "vector database",
      "embeddings",
      "hallucination",
      "llm"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Retrieval-Augmented Generation (RAG) Architecture — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Retrieval-Augmented+Generation+(RAG)+Architecture+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Retrieval-Augmented Generation (RAG) Architecture — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Retrieval-Augmented+Generation+(RAG)+Architecture+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Retrieval-Augmented Generation (RAG) Architecture — Key Exam Summary",
      "bullets": [
        "Grounds LLM responses by retrieving relevant external document chunks via dense vector similarity and injecting them into the prompt context.",
        "Drastically reduces hallucinations and lets models answer over private, up-to-date data without retraining.",
        "Master the core principle, standard trade-offs, and a concrete example of Retrieval-Augmented Generation (RAG) Architecture for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Retrieval-Augmented Generation (RAG) Architecture, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Grounds LLM responses by retrieving relevant external document chunks via dense vector similarity and injecting them into the prompt context. Drastically reduces hallucinations and lets models answer over private, up-to-date data without retraining.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Grounds LLM responses by retrieving relevant external document chunks via dense vector similarity and injecting them into the prompt context."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Drastically reduces hallucinations and lets models answer over private, up-to-date data without retraining."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Retrieval-Augmented Generation (RAG) Architecture performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Retrieval-Augmented Generation (RAG) Architecture to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Retrieval-Augmented Generation (RAG) Architecture directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Grounds LLM responses by retrieving relevant external document chunks via dense vector similarity and injecting them into the prompt context.",
        "Drastically reduces hallucinations and lets models answer over private, up-to-date data without retraining."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "multi-agent-ai-systems-and-orchestration-patterns",
    "title": "Multi-Agent AI Systems and Orchestration Patterns",
    "subject": "Artificial Intelligence",
    "keywords": [
      "multi agent system",
      "orchestrator",
      "agentic ai",
      "tool use",
      "react pattern"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Multi-Agent AI Systems and Orchestration Patterns — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Multi-Agent+AI+Systems+and+Orchestration+Patterns+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Multi-Agent AI Systems and Orchestration Patterns — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Multi-Agent+AI+Systems+and+Orchestration+Patterns+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Multi-Agent AI Systems and Orchestration Patterns — Key Exam Summary",
      "bullets": [
        "Coordinates specialized autonomous agents (e.g., Orchestrator, Researcher, Summarizer, Tutor) that collaborate to solve complex tasks.",
        "Powers NeuraLearn AI by executing Video, Summary, and Explanation agents concurrently.",
        "Master the core principle, standard trade-offs, and a concrete example of Multi-Agent AI Systems and Orchestration Patterns for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Multi-Agent AI Systems and Orchestration Patterns, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Coordinates specialized autonomous agents (e.g., Orchestrator, Researcher, Summarizer, Tutor) that collaborate to solve complex tasks. Powers NeuraLearn AI by executing Video, Summary, and Explanation agents concurrently.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Coordinates specialized autonomous agents (e.g., Orchestrator, Researcher, Summarizer, Tutor) that collaborate to solve complex tasks."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Powers NeuraLearn AI by executing Video, Summary, and Explanation agents concurrently."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Multi-Agent AI Systems and Orchestration Patterns performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Multi-Agent AI Systems and Orchestration Patterns to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Multi-Agent AI Systems and Orchestration Patterns directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Coordinates specialized autonomous agents (e.g., Orchestrator, Researcher, Summarizer, Tutor) that collaborate to solve complex tasks.",
        "Powers NeuraLearn AI by executing Video, Summary, and Explanation agents concurrently."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "prompt-engineering-zero-shot-few-shot-and-chain-of-thought-cot",
    "title": "Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT)",
    "subject": "Artificial Intelligence",
    "keywords": [
      "prompt engineering",
      "chain of thought",
      "few shot learning",
      "in context learning",
      "llm"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Prompt+Engineering:+Zero-Shot,+Few-Shot,+and+Chain-of-Thought+(CoT)+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Prompt+Engineering:+Zero-Shot,+Few-Shot,+and+Chain-of-Thought+(CoT)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) — Key Exam Summary",
      "bullets": [
        "Guides LLM reasoning at inference time without weight updates by providing structured instructions, exemplars, or step-by-step CoT traces.",
        "Chain-of-Thought prompting significantly improves multi-step math, logic, and coding accuracy.",
        "Master the core principle, standard trade-offs, and a concrete example of Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Guides LLM reasoning at inference time without weight updates by providing structured instructions, exemplars, or step-by-step CoT traces. Chain-of-Thought prompting significantly improves multi-step math, logic, and coding accuracy.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Guides LLM reasoning at inference time without weight updates by providing structured instructions, exemplars, or step-by-step CoT traces."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Chain-of-Thought prompting significantly improves multi-step math, logic, and coding accuracy."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Prompt Engineering: Zero-Shot, Few-Shot, and Chain-of-Thought (CoT) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Guides LLM reasoning at inference time without weight updates by providing structured instructions, exemplars, or step-by-step CoT traces.",
        "Chain-of-Thought prompting significantly improves multi-step math, logic, and coding accuracy."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "rlhf-reinforcement-learning-from-human-feedback-and-dpo",
    "title": "RLHF (Reinforcement Learning from Human Feedback) and DPO",
    "subject": "Artificial Intelligence",
    "keywords": [
      "rlhf",
      "dpo",
      "direct preference optimization",
      "reward model",
      "ppo",
      "alignment"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "RLHF (Reinforcement Learning from Human Feedback) and DPO — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=RLHF+(Reinforcement+Learning+from+Human+Feedback)+and+DPO+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "RLHF (Reinforcement Learning from Human Feedback) and DPO — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=RLHF+(Reinforcement+Learning+from+Human+Feedback)+and+DPO+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "RLHF (Reinforcement Learning from Human Feedback) and DPO — Key Exam Summary",
      "bullets": [
        "Aligns pretrained language models with human preferences for helpfulness, honesty, and safety using preference pairs.",
        "DPO optimizes policy weights directly on preference data without training a separate reward model.",
        "Master the core principle, standard trade-offs, and a concrete example of RLHF (Reinforcement Learning from Human Feedback) and DPO for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of RLHF (Reinforcement Learning from Human Feedback) and DPO, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Aligns pretrained language models with human preferences for helpfulness, honesty, and safety using preference pairs. DPO optimizes policy weights directly on preference data without training a separate reward model.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Aligns pretrained language models with human preferences for helpfulness, honesty, and safety using preference pairs."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "DPO optimizes policy weights directly on preference data without training a separate reward model."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when RLHF (Reinforcement Learning from Human Feedback) and DPO performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply RLHF (Reinforcement Learning from Human Feedback) and DPO to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, RLHF (Reinforcement Learning from Human Feedback) and DPO directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Aligns pretrained language models with human preferences for helpfulness, honesty, and safety using preference pairs.",
        "DPO optimizes policy weights directly on preference data without training a separate reward model."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "vector-databases-and-approximate-nearest-neighbor-ann-hnsw",
    "title": "Vector Databases and Approximate Nearest Neighbor (ANN / HNSW)",
    "subject": "Artificial Intelligence",
    "keywords": [
      "vector database",
      "hnsw",
      "faiss",
      "cosine similarity",
      "ann",
      "semantic search"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Vector+Databases+and+Approximate+Nearest+Neighbor+(ANN+/+HNSW)+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Vector+Databases+and+Approximate+Nearest+Neighbor+(ANN+/+HNSW)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) — Key Exam Summary",
      "bullets": [
        "Indexes high-dimensional embedding vectors using Hierarchical Navigable Small World (HNSW) graphs for sub-millisecond semantic search.",
        "Trades tiny recall approximation for orders-of-magnitude speedup over brute-force k-NN.",
        "Master the core principle, standard trade-offs, and a concrete example of Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Vector Databases and Approximate Nearest Neighbor (ANN / HNSW), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Indexes high-dimensional embedding vectors using Hierarchical Navigable Small World (HNSW) graphs for sub-millisecond semantic search. Trades tiny recall approximation for orders-of-magnitude speedup over brute-force k-NN.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Indexes high-dimensional embedding vectors using Hierarchical Navigable Small World (HNSW) graphs for sub-millisecond semantic search."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Trades tiny recall approximation for orders-of-magnitude speedup over brute-force k-NN."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Vector Databases and Approximate Nearest Neighbor (ANN / HNSW) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Indexes high-dimensional embedding vectors using Hierarchical Navigable Small World (HNSW) graphs for sub-millisecond semantic search.",
        "Trades tiny recall approximation for orders-of-magnitude speedup over brute-force k-NN."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "named-entity-recognition-ner-and-part-of-speech-pos-tagging",
    "title": "Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging",
    "subject": "Artificial Intelligence",
    "keywords": [
      "ner",
      "named entity recognition",
      "pos tagging",
      "sequence labeling",
      "bilstm crf"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Named+Entity+Recognition+(NER)+and+Part-of-Speech+(POS)+Tagging+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Named+Entity+Recognition+(NER)+and+Part-of-Speech+(POS)+Tagging+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging — Key Exam Summary",
      "bullets": [
        "Sequence-labeling NLP tasks that classify each token's grammatical role (POS) or real-world entity type (Person, Org, Location).",
        "Uses BIO (Beginning-Inside-Outside) tagging schemes evaluated with entity-level F1 score.",
        "Master the core principle, standard trade-offs, and a concrete example of Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Sequence-labeling NLP tasks that classify each token's grammatical role (POS) or real-world entity type (Person, Org, Location). Uses BIO (Beginning-Inside-Outside) tagging schemes evaluated with entity-level F1 score.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Sequence-labeling NLP tasks that classify each token's grammatical role (POS) or real-world entity type (Person, Org, Location)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Uses BIO (Beginning-Inside-Outside) tagging schemes evaluated with entity-level F1 score."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Named Entity Recognition (NER) and Part-of-Speech (POS) Tagging directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Sequence-labeling NLP tasks that classify each token's grammatical role (POS) or real-world entity type (Person, Org, Location).",
        "Uses BIO (Beginning-Inside-Outside) tagging schemes evaluated with entity-level F1 score."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "machine-translation-and-bleu-score-evaluation",
    "title": "Machine Translation and BLEU Score Evaluation",
    "subject": "Artificial Intelligence",
    "keywords": [
      "machine translation",
      "seq2seq",
      "bleu score",
      "beam search",
      "encoder decoder"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Machine Translation and BLEU Score Evaluation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Machine+Translation+and+BLEU+Score+Evaluation+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Machine Translation and BLEU Score Evaluation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Machine+Translation+and+BLEU+Score+Evaluation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Machine Translation and BLEU Score Evaluation — Key Exam Summary",
      "bullets": [
        "Sequence-to-sequence models translate text across languages using beam search decoding and n-gram precision BLEU metrics.",
        "Attention mechanisms eliminated the fixed-vector bottleneck of early RNN seq2seq translators.",
        "Master the core principle, standard trade-offs, and a concrete example of Machine Translation and BLEU Score Evaluation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Machine Translation and BLEU Score Evaluation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Sequence-to-sequence models translate text across languages using beam search decoding and n-gram precision BLEU metrics. Attention mechanisms eliminated the fixed-vector bottleneck of early RNN seq2seq translators.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Sequence-to-sequence models translate text across languages using beam search decoding and n-gram precision BLEU metrics."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Attention mechanisms eliminated the fixed-vector bottleneck of early RNN seq2seq translators."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Machine Translation and BLEU Score Evaluation performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Machine Translation and BLEU Score Evaluation to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Machine Translation and BLEU Score Evaluation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Sequence-to-sequence models translate text across languages using beam search decoding and n-gram precision BLEU metrics.",
        "Attention mechanisms eliminated the fixed-vector bottleneck of early RNN seq2seq translators."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "computer-vision-object-detection-yolo-vs-faster-r-cnn",
    "title": "Computer Vision: Object Detection (YOLO vs Faster R-CNN)",
    "subject": "Artificial Intelligence",
    "keywords": [
      "yolo",
      "object detection",
      "faster rcnn",
      "bounding box",
      "iou",
      "nms"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Computer Vision: Object Detection (YOLO vs Faster R-CNN) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Computer+Vision:+Object+Detection+(YOLO+vs+Faster+R-CNN)+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Computer Vision: Object Detection (YOLO vs Faster R-CNN) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Computer+Vision:+Object+Detection+(YOLO+vs+Faster+R-CNN)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Computer Vision: Object Detection (YOLO vs Faster R-CNN) — Key Exam Summary",
      "bullets": [
        "Localizes and classifies multiple objects in an image; YOLO frames detection as a single-pass regression problem for real-time FPS.",
        "Non-Maximum Suppression (NMS) filters overlapping duplicate bounding boxes using Intersection over Union (IoU).",
        "Master the core principle, standard trade-offs, and a concrete example of Computer Vision: Object Detection (YOLO vs Faster R-CNN) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Computer Vision: Object Detection (YOLO vs Faster R-CNN), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Localizes and classifies multiple objects in an image; YOLO frames detection as a single-pass regression problem for real-time FPS. Non-Maximum Suppression (NMS) filters overlapping duplicate bounding boxes using Intersection over Union (IoU).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Localizes and classifies multiple objects in an image; YOLO frames detection as a single-pass regression problem for real-time FPS."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Non-Maximum Suppression (NMS) filters overlapping duplicate bounding boxes using Intersection over Union (IoU)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Computer Vision: Object Detection (YOLO vs Faster R-CNN) performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Computer Vision: Object Detection (YOLO vs Faster R-CNN) to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Computer Vision: Object Detection (YOLO vs Faster R-CNN) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Localizes and classifies multiple objects in an image; YOLO frames detection as a single-pass regression problem for real-time FPS.",
        "Non-Maximum Suppression (NMS) filters overlapping duplicate bounding boxes using Intersection over Union (IoU)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "image-segmentation-u-net-and-semantic-vs-instance-segmentation",
    "title": "Image Segmentation: U-Net and Semantic vs Instance Segmentation",
    "subject": "Artificial Intelligence",
    "keywords": [
      "image segmentation",
      "u net",
      "semantic segmentation",
      "instance segmentation",
      "mask rcnn"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Image Segmentation: U-Net and Semantic vs Instance Segmentation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Image+Segmentation:+U-Net+and+Semantic+vs+Instance+Segmentation+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Image Segmentation: U-Net and Semantic vs Instance Segmentation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Image+Segmentation:+U-Net+and+Semantic+vs+Instance+Segmentation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Image Segmentation: U-Net and Semantic vs Instance Segmentation — Key Exam Summary",
      "bullets": [
        "Assigns a class label to every pixel; U-Net uses symmetric encoder-decoder skip connections to preserve fine spatial boundaries.",
        "Instance segmentation distinguishes individual overlapping objects of the same class.",
        "Master the core principle, standard trade-offs, and a concrete example of Image Segmentation: U-Net and Semantic vs Instance Segmentation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Image Segmentation: U-Net and Semantic vs Instance Segmentation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Assigns a class label to every pixel; U-Net uses symmetric encoder-decoder skip connections to preserve fine spatial boundaries. Instance segmentation distinguishes individual overlapping objects of the same class.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Assigns a class label to every pixel; U-Net uses symmetric encoder-decoder skip connections to preserve fine spatial boundaries."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Instance segmentation distinguishes individual overlapping objects of the same class."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Image Segmentation: U-Net and Semantic vs Instance Segmentation performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Image Segmentation: U-Net and Semantic vs Instance Segmentation to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Image Segmentation: U-Net and Semantic vs Instance Segmentation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Assigns a class label to every pixel; U-Net uses symmetric encoder-decoder skip connections to preserve fine spatial boundaries.",
        "Instance segmentation distinguishes individual overlapping objects of the same class."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "speech-recognition-asr-and-text-to-speech-tts-fundamentals",
    "title": "Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals",
    "subject": "Artificial Intelligence",
    "keywords": [
      "asr",
      "speech recognition",
      "mfcc",
      "mel spectrogram",
      "whisper",
      "ctc loss"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Speech+Recognition+(ASR)+and+Text-to-Speech+(TTS)+Fundamentals+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Speech+Recognition+(ASR)+and+Text-to-Speech+(TTS)+Fundamentals+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals — Key Exam Summary",
      "bullets": [
        "Converts raw audio waveforms into log-Mel spectrograms processed by Conformer or Transformer encoders (such as Whisper).",
        "Connectionist Temporal Classification (CTC) aligns variable-length audio frames with text transcripts.",
        "Master the core principle, standard trade-offs, and a concrete example of Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Converts raw audio waveforms into log-Mel spectrograms processed by Conformer or Transformer encoders (such as Whisper). Connectionist Temporal Classification (CTC) aligns variable-length audio frames with text transcripts.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Converts raw audio waveforms into log-Mel spectrograms processed by Conformer or Transformer encoders (such as Whisper)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Connectionist Temporal Classification (CTC) aligns variable-length audio frames with text transcripts."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, Speech Recognition (ASR) and Text-to-Speech (TTS) Fundamentals directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Converts raw audio waveforms into log-Mel spectrograms processed by Conformer or Transformer encoders (such as Whisper).",
        "Connectionist Temporal Classification (CTC) aligns variable-length audio frames with text transcripts."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "ai-ethics-hallucinations-bias-mitigation-and-guardrails",
    "title": "AI Ethics, Hallucinations, Bias Mitigation, and Guardrails",
    "subject": "Artificial Intelligence",
    "keywords": [
      "ai ethics",
      "algorithmic bias",
      "hallucination",
      "ai safety",
      "fairness"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "AI Ethics, Hallucinations, Bias Mitigation, and Guardrails — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=AI+Ethics,+Hallucinations,+Bias+Mitigation,+and+Guardrails+Artificial+Intelligence+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "AI Ethics, Hallucinations, Bias Mitigation, and Guardrails — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=AI+Ethics,+Hallucinations,+Bias+Mitigation,+and+Guardrails+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "AI Ethics, Hallucinations, Bias Mitigation, and Guardrails — Key Exam Summary",
      "bullets": [
        "Addresses dataset bias, factual hallucination, privacy leakage, and adversarial prompt injection in deployed AI systems.",
        "Combines dataset auditing, RAG source attribution, and input/output safety classifiers.",
        "Master the core principle, standard trade-offs, and a concrete example of AI Ethics, Hallucinations, Bias Mitigation, and Guardrails for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of AI Ethics, Hallucinations, Bias Mitigation, and Guardrails, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Addresses dataset bias, factual hallucination, privacy leakage, and adversarial prompt injection in deployed AI systems. Combines dataset auditing, RAG source attribution, and input/output safety classifiers.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Addresses dataset bias, factual hallucination, privacy leakage, and adversarial prompt injection in deployed AI systems."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Combines dataset auditing, RAG source attribution, and input/output safety classifiers."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when AI Ethics, Hallucinations, Bias Mitigation, and Guardrails performs best in Artificial Intelligence, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply AI Ethics, Hallucinations, Bias Mitigation, and Guardrails to a standard Artificial Intelligence problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Artificial Intelligence, AI Ethics, Hallucinations, Bias Mitigation, and Guardrails directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Addresses dataset bias, factual hallucination, privacy leakage, and adversarial prompt injection in deployed AI systems.",
        "Combines dataset auditing, RAG source attribution, and input/output safety classifiers."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "restful-api-design-principles-and-http-status-codes",
    "title": "RESTful API Design Principles and HTTP Status Codes",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "rest api",
      "http methods",
      "stateless",
      "status codes",
      "idempotent",
      "json"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "RESTful API Design Principles and HTTP Status Codes — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=RESTful+API+Design+Principles+and+HTTP+Status+Codes+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "RESTful API Design Principles and HTTP Status Codes — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=RESTful+API+Design+Principles+and+HTTP+Status+Codes+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "RESTful API Design Principles and HTTP Status Codes — Key Exam Summary",
      "bullets": [
        "Architectural style modeling resources via nouns (/api/topics) manipulated with standard HTTP verbs (GET, POST, PUT, DELETE).",
        "GET, PUT, and DELETE are idempotent; POST is non-idempotent. Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.",
        "Master the core principle, standard trade-offs, and a concrete example of RESTful API Design Principles and HTTP Status Codes for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of RESTful API Design Principles and HTTP Status Codes, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Architectural style modeling resources via nouns (/api/topics) manipulated with standard HTTP verbs (GET, POST, PUT, DELETE). GET, PUT, and DELETE are idempotent; POST is non-idempotent. Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Architectural style modeling resources via nouns (/api/topics) manipulated with standard HTTP verbs (GET, POST, PUT, DELETE)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "GET, PUT, and DELETE are idempotent; POST is non-idempotent. Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when RESTful API Design Principles and HTTP Status Codes performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply RESTful API Design Principles and HTTP Status Codes to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, RESTful API Design Principles and HTTP Status Codes directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Architectural style modeling resources via nouns (/api/topics) manipulated with standard HTTP verbs (GET, POST, PUT, DELETE).",
        "GET, PUT, and DELETE are idempotent; POST is non-idempotent. Status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "graphql-vs-rest-vs-grpc",
    "title": "GraphQL vs REST vs gRPC",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "graphql",
      "grpc",
      "rest",
      "protobuf",
      "overfetching",
      "api architecture"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "GraphQL vs REST vs gRPC — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=GraphQL+vs+REST+vs+gRPC+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "GraphQL vs REST vs gRPC — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=GraphQL+vs+REST+vs+gRPC+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "GraphQL vs REST vs gRPC — Key Exam Summary",
      "bullets": [
        "REST uses resource endpoints; GraphQL lets clients query exact nested fields in one round-trip; gRPC uses binary Protocol Buffers over HTTP/2.",
        "gRPC excels at low-latency internal microservice communication; GraphQL eliminates mobile over-fetching.",
        "Master the core principle, standard trade-offs, and a concrete example of GraphQL vs REST vs gRPC for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of GraphQL vs REST vs gRPC, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "REST uses resource endpoints; GraphQL lets clients query exact nested fields in one round-trip; gRPC uses binary Protocol Buffers over HTTP/2. gRPC excels at low-latency internal microservice communication; GraphQL eliminates mobile over-fetching.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "REST uses resource endpoints; GraphQL lets clients query exact nested fields in one round-trip; gRPC uses binary Protocol Buffers over HTTP/2."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "gRPC excels at low-latency internal microservice communication; GraphQL eliminates mobile over-fetching."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when GraphQL vs REST vs gRPC performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply GraphQL vs REST vs gRPC to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, GraphQL vs REST vs gRPC directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "REST uses resource endpoints; GraphQL lets clients query exact nested fields in one round-trip; gRPC uses binary Protocol Buffers over HTTP/2.",
        "gRPC excels at low-latency internal microservice communication; GraphQL eliminates mobile over-fetching."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "jwt-json-web-tokens-vs-session-cookie-authentication",
    "title": "JWT (JSON Web Tokens) vs Session-Cookie Authentication",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "jwt",
      "json web token",
      "authentication",
      "oauth2",
      "hmac",
      "bearer token",
      "session"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "JWT (JSON Web Tokens) vs Session-Cookie Authentication — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=JWT+(JSON+Web+Tokens)+vs+Session-Cookie+Authentication+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "JWT (JSON Web Tokens) vs Session-Cookie Authentication — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=JWT+(JSON+Web+Tokens)+vs+Session-Cookie+Authentication+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "JWT (JSON Web Tokens) vs Session-Cookie Authentication — Key Exam Summary",
      "bullets": [
        "Sessions store state on the server via an ID cookie; JWTs encode signed, stateless claims (Header.Payload.Signature) verified via HMAC or RSA.",
        "NeuraLearn AI's admin panel uses HMAC-SHA256 signed bearer tokens for stateless authentication.",
        "Master the core principle, standard trade-offs, and a concrete example of JWT (JSON Web Tokens) vs Session-Cookie Authentication for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of JWT (JSON Web Tokens) vs Session-Cookie Authentication, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Sessions store state on the server via an ID cookie; JWTs encode signed, stateless claims (Header.Payload.Signature) verified via HMAC or RSA. NeuraLearn AI's admin panel uses HMAC-SHA256 signed bearer tokens for stateless authentication.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Sessions store state on the server via an ID cookie; JWTs encode signed, stateless claims (Header.Payload.Signature) verified via HMAC or RSA."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "NeuraLearn AI's admin panel uses HMAC-SHA256 signed bearer tokens for stateless authentication."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when JWT (JSON Web Tokens) vs Session-Cookie Authentication performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply JWT (JSON Web Tokens) vs Session-Cookie Authentication to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, JWT (JSON Web Tokens) vs Session-Cookie Authentication directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Sessions store state on the server via an ID cookie; JWTs encode signed, stateless claims (Header.Payload.Signature) verified via HMAC or RSA.",
        "NeuraLearn AI's admin panel uses HMAC-SHA256 signed bearer tokens for stateless authentication."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "node-js-event-loop-libuv-and-non-blocking-i-o",
    "title": "Node.js Event Loop, Libuv, and Non-Blocking I/O",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "nodejs",
      "event loop",
      "libuv",
      "async await",
      "microtask",
      "non blocking io"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Node.js Event Loop, Libuv, and Non-Blocking I/O — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Node.js+Event+Loop,+Libuv,+and+Non-Blocking+I/O+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Node.js Event Loop, Libuv, and Non-Blocking I/O — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Node.js+Event+Loop,+Libuv,+and+Non-Blocking+I/O+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Node.js Event Loop, Libuv, and Non-Blocking I/O — Key Exam Summary",
      "bullets": [
        "Node.js handles thousands of concurrent connections on a single JavaScript thread by offloading I/O to libuv and scheduling callbacks via the Event Loop.",
        "Promise microtasks (process.nextTick, Promise.then) execute immediately between Event Loop phases.",
        "Master the core principle, standard trade-offs, and a concrete example of Node.js Event Loop, Libuv, and Non-Blocking I/O for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Node.js Event Loop, Libuv, and Non-Blocking I/O, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Node.js handles thousands of concurrent connections on a single JavaScript thread by offloading I/O to libuv and scheduling callbacks via the Event Loop. Promise microtasks (process.nextTick, Promise.then) execute immediately between Event Loop phases.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Node.js handles thousands of concurrent connections on a single JavaScript thread by offloading I/O to libuv and scheduling callbacks via the Event Loop."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Promise microtasks (process.nextTick, Promise.then) execute immediately between Event Loop phases."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Node.js Event Loop, Libuv, and Non-Blocking I/O performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Node.js Event Loop, Libuv, and Non-Blocking I/O to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Node.js Event Loop, Libuv, and Non-Blocking I/O directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Node.js handles thousands of concurrent connections on a single JavaScript thread by offloading I/O to libuv and scheduling callbacks via the Event Loop.",
        "Promise microtasks (process.nextTick, Promise.then) execute immediately between Event Loop phases."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "docker-containers-vs-virtual-machines",
    "title": "Docker Containers vs Virtual Machines",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "docker",
      "containers",
      "virtual machine",
      "dockerfile",
      "cgroups",
      "namespaces"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Docker Containers vs Virtual Machines — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Docker+Containers+vs+Virtual+Machines+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Docker Containers vs Virtual Machines — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Docker+Containers+vs+Virtual+Machines+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Docker Containers vs Virtual Machines — Key Exam Summary",
      "bullets": [
        "Containers virtualize at the OS level by sharing the host Linux kernel via namespaces and cgroups; VMs virtualize full guest hardware via a hypervisor.",
        "Containers boot in milliseconds with minimal MB overhead compared to multi-GB virtual machines.",
        "Master the core principle, standard trade-offs, and a concrete example of Docker Containers vs Virtual Machines for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Docker Containers vs Virtual Machines, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Containers virtualize at the OS level by sharing the host Linux kernel via namespaces and cgroups; VMs virtualize full guest hardware via a hypervisor. Containers boot in milliseconds with minimal MB overhead compared to multi-GB virtual machines.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Containers virtualize at the OS level by sharing the host Linux kernel via namespaces and cgroups; VMs virtualize full guest hardware via a hypervisor."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Containers boot in milliseconds with minimal MB overhead compared to multi-GB virtual machines."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Docker Containers vs Virtual Machines performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Docker Containers vs Virtual Machines to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Docker Containers vs Virtual Machines directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Containers virtualize at the OS level by sharing the host Linux kernel via namespaces and cgroups; VMs virtualize full guest hardware via a hypervisor.",
        "Containers boot in milliseconds with minimal MB overhead compared to multi-GB virtual machines."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "kubernetes-architecture-pods-services-deployments-ingress",
    "title": "Kubernetes Architecture (Pods, Services, Deployments, Ingress)",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "kubernetes",
      "k8s",
      "pod",
      "deployment",
      "ingress",
      "container orchestration"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Kubernetes Architecture (Pods, Services, Deployments, Ingress) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Kubernetes+Architecture+(Pods,+Services,+Deployments,+Ingress)+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Kubernetes Architecture (Pods, Services, Deployments, Ingress) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Kubernetes+Architecture+(Pods,+Services,+Deployments,+Ingress)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Kubernetes Architecture (Pods, Services, Deployments, Ingress) — Key Exam Summary",
      "bullets": [
        "Automates deployment, scaling, self-healing, and load balancing of containerized applications across a cluster of nodes.",
        "The Control Plane (API Server, etcd, Scheduler, Controller Manager) reconciles desired YAML state with actual cluster state.",
        "Master the core principle, standard trade-offs, and a concrete example of Kubernetes Architecture (Pods, Services, Deployments, Ingress) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Kubernetes Architecture (Pods, Services, Deployments, Ingress), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Automates deployment, scaling, self-healing, and load balancing of containerized applications across a cluster of nodes. The Control Plane (API Server, etcd, Scheduler, Controller Manager) reconciles desired YAML state with actual cluster state.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Automates deployment, scaling, self-healing, and load balancing of containerized applications across a cluster of nodes."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "The Control Plane (API Server, etcd, Scheduler, Controller Manager) reconciles desired YAML state with actual cluster state."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Kubernetes Architecture (Pods, Services, Deployments, Ingress) performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Kubernetes Architecture (Pods, Services, Deployments, Ingress) to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Kubernetes Architecture (Pods, Services, Deployments, Ingress) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Automates deployment, scaling, self-healing, and load balancing of containerized applications across a cluster of nodes.",
        "The Control Plane (API Server, etcd, Scheduler, Controller Manager) reconciles desired YAML state with actual cluster state."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "microservices-vs-monolithic-architecture",
    "title": "Microservices vs Monolithic Architecture",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "microservices",
      "monolith",
      "api gateway",
      "service discovery",
      "distributed systems"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Microservices vs Monolithic Architecture — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Microservices+vs+Monolithic+Architecture+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Microservices vs Monolithic Architecture — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Microservices+vs+Monolithic+Architecture+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Microservices vs Monolithic Architecture — Key Exam Summary",
      "bullets": [
        "Monoliths package all modules in one deployable unit; Microservices split business domains into independently deployable services with isolated data stores.",
        "Start with a modular monolith and extract microservices when team scale or independent scaling demands it.",
        "Master the core principle, standard trade-offs, and a concrete example of Microservices vs Monolithic Architecture for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Microservices vs Monolithic Architecture, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Monoliths package all modules in one deployable unit; Microservices split business domains into independently deployable services with isolated data stores. Start with a modular monolith and extract microservices when team scale or independent scaling demands it.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Monoliths package all modules in one deployable unit; Microservices split business domains into independently deployable services with isolated data stores."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Start with a modular monolith and extract microservices when team scale or independent scaling demands it."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Microservices vs Monolithic Architecture performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Microservices vs Monolithic Architecture to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Microservices vs Monolithic Architecture directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Monoliths package all modules in one deployable unit; Microservices split business domains into independently deployable services with isolated data stores.",
        "Start with a modular monolith and extract microservices when team scale or independent scaling demands it."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "nginx-reverse-proxy-load-balancing-and-tls-termination",
    "title": "Nginx Reverse Proxy, Load Balancing, and TLS Termination",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "nginx",
      "reverse proxy",
      "load balancer",
      "tls termination",
      "certbot"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Nginx Reverse Proxy, Load Balancing, and TLS Termination — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Nginx+Reverse+Proxy,+Load+Balancing,+and+TLS+Termination+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Nginx Reverse Proxy, Load Balancing, and TLS Termination — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Nginx+Reverse+Proxy,+Load+Balancing,+and+TLS+Termination+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Nginx Reverse Proxy, Load Balancing, and TLS Termination — Key Exam Summary",
      "bullets": [
        "Sits in front of backend application servers (like Express on port 5000) to handle HTTPS encryption, static caching, and traffic distribution.",
        "Powers https://neuralearn.eldian-network.tech by proxying port 443 HTTPS traffic to 127.0.0.1:5000.",
        "Master the core principle, standard trade-offs, and a concrete example of Nginx Reverse Proxy, Load Balancing, and TLS Termination for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Nginx Reverse Proxy, Load Balancing, and TLS Termination, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Sits in front of backend application servers (like Express on port 5000) to handle HTTPS encryption, static caching, and traffic distribution. Powers https://neuralearn.eldian-network.tech by proxying port 443 HTTPS traffic to 127.0.0.1:5000.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Sits in front of backend application servers (like Express on port 5000) to handle HTTPS encryption, static caching, and traffic distribution."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Powers https://neuralearn.eldian-network.tech by proxying port 443 HTTPS traffic to 127.0.0.1:5000."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Nginx Reverse Proxy, Load Balancing, and TLS Termination performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Nginx Reverse Proxy, Load Balancing, and TLS Termination to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Nginx Reverse Proxy, Load Balancing, and TLS Termination directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Sits in front of backend application servers (like Express on port 5000) to handle HTTPS encryption, static caching, and traffic distribution.",
        "Powers https://neuralearn.eldian-network.tech by proxying port 443 HTTPS traffic to 127.0.0.1:5000."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "ci-cd-pipelines-github-actions-automated-testing-deployment",
    "title": "CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment)",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "cicd",
      "continuous integration",
      "continuous deployment",
      "github actions",
      "devops"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=CI/CD+Pipelines+(GitHub+Actions,+Automated+Testing+&+Deployment)+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=CI/CD+Pipelines+(GitHub+Actions,+Automated+Testing+&+Deployment)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) — Key Exam Summary",
      "bullets": [
        "Automates linting, unit/integration testing, artifact building, and zero-downtime server deployment on every Git push.",
        "Catches regressions early and eliminates manual SSH deployment errors.",
        "Master the core principle, standard trade-offs, and a concrete example of CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Automates linting, unit/integration testing, artifact building, and zero-downtime server deployment on every Git push. Catches regressions early and eliminates manual SSH deployment errors.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Automates linting, unit/integration testing, artifact building, and zero-downtime server deployment on every Git push."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Catches regressions early and eliminates manual SSH deployment errors."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, CI/CD Pipelines (GitHub Actions, Automated Testing & Deployment) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Automates linting, unit/integration testing, artifact building, and zero-downtime server deployment on every Git push.",
        "Catches regressions early and eliminates manual SSH deployment errors."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "solid-principles-of-object-oriented-design",
    "title": "SOLID Principles of Object-Oriented Design",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "solid",
      "single responsibility",
      "open closed",
      "liskov",
      "interface segregation",
      "dependency inversion"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "SOLID Principles of Object-Oriented Design — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=SOLID+Principles+of+Object-Oriented+Design+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "SOLID Principles of Object-Oriented Design — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=SOLID+Principles+of+Object-Oriented+Design+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "SOLID Principles of Object-Oriented Design — Key Exam Summary",
      "bullets": [
        "Five foundational OOP design guidelines that keep software modular, testable, and easy to extend without breaking existing code.",
        "Dependency Inversion decouples high-level business logic from low-level database or API implementations.",
        "Master the core principle, standard trade-offs, and a concrete example of SOLID Principles of Object-Oriented Design for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of SOLID Principles of Object-Oriented Design, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Five foundational OOP design guidelines that keep software modular, testable, and easy to extend without breaking existing code. Dependency Inversion decouples high-level business logic from low-level database or API implementations.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Five foundational OOP design guidelines that keep software modular, testable, and easy to extend without breaking existing code."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Dependency Inversion decouples high-level business logic from low-level database or API implementations."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when SOLID Principles of Object-Oriented Design performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply SOLID Principles of Object-Oriented Design to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, SOLID Principles of Object-Oriented Design directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Five foundational OOP design guidelines that keep software modular, testable, and easy to extend without breaking existing code.",
        "Dependency Inversion decouples high-level business logic from low-level database or API implementations."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "software-design-patterns-singleton-factory-observer-and-strategy",
    "title": "Software Design Patterns: Singleton, Factory, Observer, and Strategy",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "design patterns",
      "singleton",
      "factory",
      "observer",
      "strategy",
      "gang of four"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Software Design Patterns: Singleton, Factory, Observer, and Strategy — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Software+Design+Patterns:+Singleton,+Factory,+Observer,+and+Strategy+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Software Design Patterns: Singleton, Factory, Observer, and Strategy — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Software+Design+Patterns:+Singleton,+Factory,+Observer,+and+Strategy+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Software Design Patterns: Singleton, Factory, Observer, and Strategy — Key Exam Summary",
      "bullets": [
        "Reusable architectural solutions to recurring software design problems across Creational, Structural, and Behavioral categories.",
        "Observer powers event emitters and reactive UIs; Strategy swaps algorithms (like payment or auth providers) at runtime.",
        "Master the core principle, standard trade-offs, and a concrete example of Software Design Patterns: Singleton, Factory, Observer, and Strategy for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Software Design Patterns: Singleton, Factory, Observer, and Strategy, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Reusable architectural solutions to recurring software design problems across Creational, Structural, and Behavioral categories. Observer powers event emitters and reactive UIs; Strategy swaps algorithms (like payment or auth providers) at runtime.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Reusable architectural solutions to recurring software design problems across Creational, Structural, and Behavioral categories."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Observer powers event emitters and reactive UIs; Strategy swaps algorithms (like payment or auth providers) at runtime."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Software Design Patterns: Singleton, Factory, Observer, and Strategy performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Software Design Patterns: Singleton, Factory, Observer, and Strategy to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Software Design Patterns: Singleton, Factory, Observer, and Strategy directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Reusable architectural solutions to recurring software design problems across Creational, Structural, and Behavioral categories.",
        "Observer powers event emitters and reactive UIs; Strategy swaps algorithms (like payment or auth providers) at runtime."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "agile-scrum-and-software-development-life-cycle-sdlc",
    "title": "Agile, Scrum, and Software Development Life Cycle (SDLC)",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "sdlc",
      "agile",
      "scrum",
      "sprint",
      "waterfall",
      "software engineering"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Agile, Scrum, and Software Development Life Cycle (SDLC) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Agile,+Scrum,+and+Software+Development+Life+Cycle+(SDLC)+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Agile, Scrum, and Software Development Life Cycle (SDLC) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Agile,+Scrum,+and+Software+Development+Life+Cycle+(SDLC)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Agile, Scrum, and Software Development Life Cycle (SDLC) — Key Exam Summary",
      "bullets": [
        "Iterative delivery frameworks organizing requirements, design, implementation, testing, and deployment into short feedback sprints.",
        "Contrasts with sequential Waterfall by embracing evolving user requirements through continuous releases.",
        "Master the core principle, standard trade-offs, and a concrete example of Agile, Scrum, and Software Development Life Cycle (SDLC) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Agile, Scrum, and Software Development Life Cycle (SDLC), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Iterative delivery frameworks organizing requirements, design, implementation, testing, and deployment into short feedback sprints. Contrasts with sequential Waterfall by embracing evolving user requirements through continuous releases.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Iterative delivery frameworks organizing requirements, design, implementation, testing, and deployment into short feedback sprints."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Contrasts with sequential Waterfall by embracing evolving user requirements through continuous releases."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Agile, Scrum, and Software Development Life Cycle (SDLC) performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Agile, Scrum, and Software Development Life Cycle (SDLC) to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Agile, Scrum, and Software Development Life Cycle (SDLC) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Iterative delivery frameworks organizing requirements, design, implementation, testing, and deployment into short feedback sprints.",
        "Contrasts with sequential Waterfall by embracing evolving user requirements through continuous releases."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "software-testing-unit-integration-end-to-end-e2e-and-tdd",
    "title": "Software Testing: Unit, Integration, End-to-End (E2E), and TDD",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "unit testing",
      "integration testing",
      "e2e testing",
      "tdd",
      "testing pyramid"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Software Testing: Unit, Integration, End-to-End (E2E), and TDD — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Software+Testing:+Unit,+Integration,+End-to-End+(E2E),+and+TDD+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Software Testing: Unit, Integration, End-to-End (E2E), and TDD — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Software+Testing:+Unit,+Integration,+End-to-End+(E2E),+and+TDD+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Software Testing: Unit, Integration, End-to-End (E2E), and TDD — Key Exam Summary",
      "bullets": [
        "The Testing Pyramid layers fast isolated Unit Tests at the base, API/DB Integration Tests in the middle, and full UI E2E Tests at the top.",
        "Test-Driven Development (TDD) follows the Red -> Green -> Refactor cycle.",
        "Master the core principle, standard trade-offs, and a concrete example of Software Testing: Unit, Integration, End-to-End (E2E), and TDD for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Software Testing: Unit, Integration, End-to-End (E2E), and TDD, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "The Testing Pyramid layers fast isolated Unit Tests at the base, API/DB Integration Tests in the middle, and full UI E2E Tests at the top. Test-Driven Development (TDD) follows the Red -> Green -> Refactor cycle.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "The Testing Pyramid layers fast isolated Unit Tests at the base, API/DB Integration Tests in the middle, and full UI E2E Tests at the top."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Test-Driven Development (TDD) follows the Red -> Green -> Refactor cycle."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Software Testing: Unit, Integration, End-to-End (E2E), and TDD performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Software Testing: Unit, Integration, End-to-End (E2E), and TDD to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Software Testing: Unit, Integration, End-to-End (E2E), and TDD directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "The Testing Pyramid layers fast isolated Unit Tests at the base, API/DB Integration Tests in the middle, and full UI E2E Tests at the top.",
        "Test-Driven Development (TDD) follows the Red -> Green -> Refactor cycle."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "caching-strategies-cache-aside-write-through-write-back-redis",
    "title": "Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "caching",
      "redis",
      "cache aside",
      "write through",
      "ttl",
      "cache invalidation"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Caching+Strategies:+Cache-Aside,+Write-Through,+Write-Back+&+Redis+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Caching+Strategies:+Cache-Aside,+Write-Through,+Write-Back+&+Redis+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis — Key Exam Summary",
      "bullets": [
        "Stores hot data in fast memory (or local DB cache) to avoid repeated expensive upstream computation or network calls.",
        "NeuraLearn AI uses Cache-Aside: unseen topics are fetched from the web once and cached into MongoDB for instant repeat reads.",
        "Master the core principle, standard trade-offs, and a concrete example of Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Stores hot data in fast memory (or local DB cache) to avoid repeated expensive upstream computation or network calls. NeuraLearn AI uses Cache-Aside: unseen topics are fetched from the web once and cached into MongoDB for instant repeat reads.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Stores hot data in fast memory (or local DB cache) to avoid repeated expensive upstream computation or network calls."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "NeuraLearn AI uses Cache-Aside: unseen topics are fetched from the web once and cached into MongoDB for instant repeat reads."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Caching Strategies: Cache-Aside, Write-Through, Write-Back & Redis directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Stores hot data in fast memory (or local DB cache) to avoid repeated expensive upstream computation or network calls.",
        "NeuraLearn AI uses Cache-Aside: unseen topics are fetched from the web once and cached into MongoDB for instant repeat reads."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "system-design-load-balancers-rate-limiting-and-message-queues-kafka-rabb",
    "title": "System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ)",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "system design",
      "rate limiting",
      "token bucket",
      "kafka",
      "message queue",
      "scalability"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=System+Design:+Load+Balancers,+Rate+Limiting,+and+Message+Queues+(Kafka/RabbitMQ)+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=System+Design:+Load+Balancers,+Rate+Limiting,+and+Message+Queues+(Kafka/RabbitMQ)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) — Key Exam Summary",
      "bullets": [
        "Decouples high-traffic distributed systems using Token Bucket rate limiters and asynchronous publish-subscribe event queues.",
        "Message queues absorb traffic spikes and guarantee eventual processing of background jobs.",
        "Master the core principle, standard trade-offs, and a concrete example of System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Decouples high-traffic distributed systems using Token Bucket rate limiters and asynchronous publish-subscribe event queues. Message queues absorb traffic spikes and guarantee eventual processing of background jobs.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Decouples high-traffic distributed systems using Token Bucket rate limiters and asynchronous publish-subscribe event queues."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Message queues absorb traffic spikes and guarantee eventual processing of background jobs."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, System Design: Load Balancers, Rate Limiting, and Message Queues (Kafka/RabbitMQ) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Decouples high-traffic distributed systems using Token Bucket rate limiters and asynchronous publish-subscribe event queues.",
        "Message queues absorb traffic spikes and guarantee eventual processing of background jobs."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "git-internals-branching-rebasing-merging-and-conflict-resolution",
    "title": "Git Internals: Branching, Rebasing, Merging, and Conflict Resolution",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "git",
      "git rebase",
      "git merge",
      "commit graph",
      "version control"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Git Internals: Branching, Rebasing, Merging, and Conflict Resolution — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Git+Internals:+Branching,+Rebasing,+Merging,+and+Conflict+Resolution+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Git Internals: Branching, Rebasing, Merging, and Conflict Resolution — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Git+Internals:+Branching,+Rebasing,+Merging,+and+Conflict+Resolution+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Git Internals: Branching, Rebasing, Merging, and Conflict Resolution — Key Exam Summary",
      "bullets": [
        "Distributed content-addressable version control system tracking snapshots as a Directed Acyclic Graph (DAG) of commit SHA hashes.",
        "git merge preserves true historical branching; git rebase replays commits onto a linear history.",
        "Master the core principle, standard trade-offs, and a concrete example of Git Internals: Branching, Rebasing, Merging, and Conflict Resolution for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Git Internals: Branching, Rebasing, Merging, and Conflict Resolution, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Distributed content-addressable version control system tracking snapshots as a Directed Acyclic Graph (DAG) of commit SHA hashes. git merge preserves true historical branching; git rebase replays commits onto a linear history.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Distributed content-addressable version control system tracking snapshots as a Directed Acyclic Graph (DAG) of commit SHA hashes."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "git merge preserves true historical branching; git rebase replays commits onto a linear history."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Git Internals: Branching, Rebasing, Merging, and Conflict Resolution performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Git Internals: Branching, Rebasing, Merging, and Conflict Resolution to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Git Internals: Branching, Rebasing, Merging, and Conflict Resolution directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Distributed content-addressable version control system tracking snapshots as a Directed Acyclic Graph (DAG) of commit SHA hashes.",
        "git merge preserves true historical branching; git rebase replays commits onto a linear history."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "browser-rendering-pipeline-dom-cssom-render-tree-layout-paint-composite",
    "title": "Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "browser rendering",
      "dom",
      "cssom",
      "reflow",
      "repaint",
      "gpu compositing"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Browser+Rendering+Pipeline:+DOM,+CSSOM,+Render+Tree,+Layout,+Paint,+Composite+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Browser+Rendering+Pipeline:+DOM,+CSSOM,+Render+Tree,+Layout,+Paint,+Composite+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite — Key Exam Summary",
      "bullets": [
        "Browsers parse HTML into DOM and CSS into CSSOM, merge them into the Render Tree, compute geometry (Layout), Paint pixels, and Composite GPU layers.",
        "Animating transform and opacity runs directly on the GPU compositor thread at 60fps without triggering layout reflows.",
        "Master the core principle, standard trade-offs, and a concrete example of Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Browsers parse HTML into DOM and CSS into CSSOM, merge them into the Render Tree, compute geometry (Layout), Paint pixels, and Composite GPU layers. Animating transform and opacity runs directly on the GPU compositor thread at 60fps without triggering layout reflows.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Browsers parse HTML into DOM and CSS into CSSOM, merge them into the Render Tree, compute geometry (Layout), Paint pixels, and Composite GPU layers."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Animating transform and opacity runs directly on the GPU compositor thread at 60fps without triggering layout reflows."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Browser Rendering Pipeline: DOM, CSSOM, Render Tree, Layout, Paint, Composite directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Browsers parse HTML into DOM and CSS into CSSOM, merge them into the Render Tree, compute geometry (Layout), Paint pixels, and Composite GPU layers.",
        "Animating transform and opacity runs directly on the GPU compositor thread at 60fps without triggering layout reflows."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cross-origin-resource-sharing-cors-and-preflight-requests",
    "title": "Cross-Origin Resource Sharing (CORS) and Preflight Requests",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "cors",
      "preflight",
      "options request",
      "access control allow origin",
      "same origin policy"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Cross-Origin Resource Sharing (CORS) and Preflight Requests — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Cross-Origin+Resource+Sharing+(CORS)+and+Preflight+Requests+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Cross-Origin Resource Sharing (CORS) and Preflight Requests — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Cross-Origin+Resource+Sharing+(CORS)+and+Preflight+Requests+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Cross-Origin Resource Sharing (CORS) and Preflight Requests — Key Exam Summary",
      "bullets": [
        "Browser security mechanism using HTTP headers (Access-Control-Allow-Origin) to permit controlled cross-domain API requests.",
        "Non-simple requests (like JSON POST/DELETE) trigger an automatic OPTIONS preflight check.",
        "Master the core principle, standard trade-offs, and a concrete example of Cross-Origin Resource Sharing (CORS) and Preflight Requests for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Cross-Origin Resource Sharing (CORS) and Preflight Requests, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Browser security mechanism using HTTP headers (Access-Control-Allow-Origin) to permit controlled cross-domain API requests. Non-simple requests (like JSON POST/DELETE) trigger an automatic OPTIONS preflight check.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Browser security mechanism using HTTP headers (Access-Control-Allow-Origin) to permit controlled cross-domain API requests."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Non-simple requests (like JSON POST/DELETE) trigger an automatic OPTIONS preflight check."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Cross-Origin Resource Sharing (CORS) and Preflight Requests performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Cross-Origin Resource Sharing (CORS) and Preflight Requests to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Cross-Origin Resource Sharing (CORS) and Preflight Requests directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Browser security mechanism using HTTP headers (Access-Control-Allow-Origin) to permit controlled cross-domain API requests.",
        "Non-simple requests (like JSON POST/DELETE) trigger an automatic OPTIONS preflight check."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "linux-systemd-services-daemons-and-process-management",
    "title": "Linux systemd Services, Daemons, and Process Management",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "systemd",
      "systemctl",
      "journalctl",
      "linux daemon",
      "service unit"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Linux systemd Services, Daemons, and Process Management — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Linux+systemd+Services,+Daemons,+and+Process+Management+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Linux systemd Services, Daemons, and Process Management — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Linux+systemd+Services,+Daemons,+and+Process+Management+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Linux systemd Services, Daemons, and Process Management — Key Exam Summary",
      "bullets": [
        "Manages Linux background services with dependency ordering (After=mongod.service), automatic crash restarts (Restart=always), and centralized journald logging.",
        "Keeps NeuraLearn AI's Node.js backend running 24/7 on Ubuntu 22.04.",
        "Master the core principle, standard trade-offs, and a concrete example of Linux systemd Services, Daemons, and Process Management for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Linux systemd Services, Daemons, and Process Management, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Manages Linux background services with dependency ordering (After=mongod.service), automatic crash restarts (Restart=always), and centralized journald logging. Keeps NeuraLearn AI's Node.js backend running 24/7 on Ubuntu 22.04.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Manages Linux background services with dependency ordering (After=mongod.service), automatic crash restarts (Restart=always), and centralized journald logging."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Keeps NeuraLearn AI's Node.js backend running 24/7 on Ubuntu 22.04."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Linux systemd Services, Daemons, and Process Management performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Linux systemd Services, Daemons, and Process Management to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, Linux systemd Services, Daemons, and Process Management directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Manages Linux background services with dependency ordering (After=mongod.service), automatic crash restarts (Restart=always), and centralized journald logging.",
        "Keeps NeuraLearn AI's Node.js backend running 24/7 on Ubuntu 22.04."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "oauth-2-0-and-openid-connect-oidc-authorization-flows",
    "title": "OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows",
    "subject": "Web & Cloud Engineering",
    "keywords": [
      "oauth2",
      "oidc",
      "authorization code flow",
      "pkce",
      "access token",
      "refresh token"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=OAuth+2.0+and+OpenID+Connect+(OIDC)+Authorization+Flows+Web+&+Cloud+Engineering+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=OAuth+2.0+and+OpenID+Connect+(OIDC)+Authorization+Flows+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows — Key Exam Summary",
      "bullets": [
        "Industry-standard delegated authorization (OAuth 2.0) and identity layer (OIDC) powering 'Sign in with Google/GitHub'.",
        "Authorization Code Flow with PKCE prevents token interception in public SPAs and mobile apps.",
        "Master the core principle, standard trade-offs, and a concrete example of OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Industry-standard delegated authorization (OAuth 2.0) and identity layer (OIDC) powering 'Sign in with Google/GitHub'. Authorization Code Flow with PKCE prevents token interception in public SPAs and mobile apps.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Industry-standard delegated authorization (OAuth 2.0) and identity layer (OIDC) powering 'Sign in with Google/GitHub'."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Authorization Code Flow with PKCE prevents token interception in public SPAs and mobile apps."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows performs best in Web & Cloud Engineering, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows to a standard Web & Cloud Engineering problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Web & Cloud Engineering, OAuth 2.0 and OpenID Connect (OIDC) Authorization Flows directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Industry-standard delegated authorization (OAuth 2.0) and identity layer (OIDC) powering 'Sign in with Google/GitHub'.",
        "Authorization Code Flow with PKCE prevents token interception in public SPAs and mobile apps."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "phases-of-a-compiler-lexical-syntax-semantic-ir-optimizer-codegen",
    "title": "Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "compiler phases",
      "lexical analysis",
      "syntax analysis",
      "ast",
      "three address code",
      "code optimization"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Phases+of+a+Compiler+(Lexical,+Syntax,+Semantic,+IR,+Optimizer,+Codegen)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Phases+of+a+Compiler+(Lexical,+Syntax,+Semantic,+IR,+Optimizer,+Codegen)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) — Key Exam Summary",
      "bullets": [
        "Translates high-level source code into target machine code across six structured front-end and back-end compilation stages.",
        "The Symbol Table and Error Handler interact with every phase from Lexer to Code Generator.",
        "Master the core principle, standard trade-offs, and a concrete example of Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Translates high-level source code into target machine code across six structured front-end and back-end compilation stages. The Symbol Table and Error Handler interact with every phase from Lexer to Code Generator.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Translates high-level source code into target machine code across six structured front-end and back-end compilation stages."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "The Symbol Table and Error Handler interact with every phase from Lexer to Code Generator."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Phases of a Compiler (Lexical, Syntax, Semantic, IR, Optimizer, Codegen) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Translates high-level source code into target machine code across six structured front-end and back-end compilation stages.",
        "The Symbol Table and Error Handler interact with every phase from Lexer to Code Generator."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "deterministic-vs-non-deterministic-finite-automata-dfa-vs-nfa",
    "title": "Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "dfa",
      "nfa",
      "regular languages",
      "subset construction",
      "kleene closure",
      "automata"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Deterministic+vs+Non-Deterministic+Finite+Automata+(DFA+vs+NFA)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Deterministic+vs+Non-Deterministic+Finite+Automata+(DFA+vs+NFA)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) — Key Exam Summary",
      "bullets": [
        "Finite state machines recognizing Regular Languages (Type-3 Chomsky grammar); every NFA can be converted to an equivalent DFA via Subset Construction.",
        "An n-state NFA can require up to 2^n states in its equivalent DFA, though both have identical expressive power.",
        "Master the core principle, standard trade-offs, and a concrete example of Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Finite state machines recognizing Regular Languages (Type-3 Chomsky grammar); every NFA can be converted to an equivalent DFA via Subset Construction. An n-state NFA can require up to 2^n states in its equivalent DFA, though both have identical expressive power.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Finite state machines recognizing Regular Languages (Type-3 Chomsky grammar); every NFA can be converted to an equivalent DFA via Subset Construction."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "An n-state NFA can require up to 2^n states in its equivalent DFA, though both have identical expressive power."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Deterministic vs Non-Deterministic Finite Automata (DFA vs NFA) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Finite state machines recognizing Regular Languages (Type-3 Chomsky grammar); every NFA can be converted to an equivalent DFA via Subset Construction.",
        "An n-state NFA can require up to 2^n states in its equivalent DFA, though both have identical expressive power."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "pumping-lemma-for-regular-and-context-free-languages",
    "title": "Pumping Lemma for Regular and Context-Free Languages",
    "subject": "Compiler Design & COA",
    "keywords": [
      "pumping lemma",
      "regular language",
      "context free language",
      "non regular proof"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Pumping Lemma for Regular and Context-Free Languages — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Pumping+Lemma+for+Regular+and+Context-Free+Languages+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Pumping Lemma for Regular and Context-Free Languages — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Pumping+Lemma+for+Regular+and+Context-Free+Languages+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Pumping Lemma for Regular and Context-Free Languages — Key Exam Summary",
      "bullets": [
        "Proof-by-contradiction tool used to demonstrate that languages like {a^n b^n} are not Regular or {a^n b^n c^n} are not Context-Free.",
        "Regular languages cannot count unbounded matching pairs because finite automata have finite memory.",
        "Master the core principle, standard trade-offs, and a concrete example of Pumping Lemma for Regular and Context-Free Languages for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Pumping Lemma for Regular and Context-Free Languages, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Proof-by-contradiction tool used to demonstrate that languages like {a^n b^n} are not Regular or {a^n b^n c^n} are not Context-Free. Regular languages cannot count unbounded matching pairs because finite automata have finite memory.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Proof-by-contradiction tool used to demonstrate that languages like {a^n b^n} are not Regular or {a^n b^n c^n} are not Context-Free."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Regular languages cannot count unbounded matching pairs because finite automata have finite memory."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Pumping Lemma for Regular and Context-Free Languages performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Pumping Lemma for Regular and Context-Free Languages to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Pumping Lemma for Regular and Context-Free Languages directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Proof-by-contradiction tool used to demonstrate that languages like {a^n b^n} are not Regular or {a^n b^n c^n} are not Context-Free.",
        "Regular languages cannot count unbounded matching pairs because finite automata have finite memory."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "context-free-grammars-cfg-ambiguity-and-chomsky-normal-form-cnf",
    "title": "Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "cfg",
      "context free grammar",
      "ambiguous grammar",
      "chomsky normal form",
      "parse tree"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Context-Free+Grammars+(CFG),+Ambiguity,+and+Chomsky+Normal+Form+(CNF)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Context-Free+Grammars+(CFG),+Ambiguity,+and+Chomsky+Normal+Form+(CNF)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) — Key Exam Summary",
      "bullets": [
        "Defines recursive syntax rules for programming languages; a grammar is ambiguous if a string admits two distinct parse trees.",
        "CNF restricts productions to A -> BC or A -> a, enabling the O(n³) CYK parsing algorithm.",
        "Master the core principle, standard trade-offs, and a concrete example of Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Defines recursive syntax rules for programming languages; a grammar is ambiguous if a string admits two distinct parse trees. CNF restricts productions to A -> BC or A -> a, enabling the O(n³) CYK parsing algorithm.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Defines recursive syntax rules for programming languages; a grammar is ambiguous if a string admits two distinct parse trees."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "CNF restricts productions to A -> BC or A -> a, enabling the O(n³) CYK parsing algorithm."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Context-Free Grammars (CFG), Ambiguity, and Chomsky Normal Form (CNF) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Defines recursive syntax rules for programming languages; a grammar is ambiguous if a string admits two distinct parse trees.",
        "CNF restricts productions to A -> BC or A -> a, enabling the O(n³) CYK parsing algorithm."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "top-down-ll-1-vs-bottom-up-lr-slr-lalr-clr-parsing",
    "title": "Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing",
    "subject": "Compiler Design & COA",
    "keywords": [
      "ll1 parser",
      "lr parser",
      "lalr",
      "first and follow",
      "shift reduce",
      "left recursion"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Top-Down+(LL(1))+vs+Bottom-Up+(LR,+SLR,+LALR,+CLR)+Parsing+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Top-Down+(LL(1))+vs+Bottom-Up+(LR,+SLR,+LALR,+CLR)+Parsing+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing — Key Exam Summary",
      "bullets": [
        "LL(1) builds the parse tree top-down after eliminating left recursion; LR parsers shift tokens and reduce handles bottom-up.",
        "Power hierarchy: LL(1) & SLR(1) < LALR(1) < CLR(1). Yacc and Bison generate LALR(1) parsers.",
        "Master the core principle, standard trade-offs, and a concrete example of Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "LL(1) builds the parse tree top-down after eliminating left recursion; LR parsers shift tokens and reduce handles bottom-up. Power hierarchy: LL(1) & SLR(1) < LALR(1) < CLR(1). Yacc and Bison generate LALR(1) parsers.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "LL(1) builds the parse tree top-down after eliminating left recursion; LR parsers shift tokens and reduce handles bottom-up."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Power hierarchy: LL(1) & SLR(1) < LALR(1) < CLR(1). Yacc and Bison generate LALR(1) parsers."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Top-Down (LL(1)) vs Bottom-Up (LR, SLR, LALR, CLR) Parsing directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "LL(1) builds the parse tree top-down after eliminating left recursion; LR parsers shift tokens and reduce handles bottom-up.",
        "Power hierarchy: LL(1) & SLR(1) < LALR(1) < CLR(1). Yacc and Bison generate LALR(1) parsers."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "pushdown-automata-pda-and-turing-machines",
    "title": "Pushdown Automata (PDA) and Turing Machines",
    "subject": "Compiler Design & COA",
    "keywords": [
      "pda",
      "pushdown automata",
      "turing machine",
      "halting problem",
      "chomsky hierarchy"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Pushdown Automata (PDA) and Turing Machines — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Pushdown+Automata+(PDA)+and+Turing+Machines+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Pushdown Automata (PDA) and Turing Machines — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Pushdown+Automata+(PDA)+and+Turing+Machines+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Pushdown Automata (PDA) and Turing Machines — Key Exam Summary",
      "bullets": [
        "PDA adds an unbounded stack to recognize Context-Free Languages; Turing Machines add an infinite read/write tape to model universal computation.",
        "The Halting Problem is undecidable—no Turing Machine can decide whether an arbitrary program halts.",
        "Master the core principle, standard trade-offs, and a concrete example of Pushdown Automata (PDA) and Turing Machines for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Pushdown Automata (PDA) and Turing Machines, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "PDA adds an unbounded stack to recognize Context-Free Languages; Turing Machines add an infinite read/write tape to model universal computation. The Halting Problem is undecidable—no Turing Machine can decide whether an arbitrary program halts.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "PDA adds an unbounded stack to recognize Context-Free Languages; Turing Machines add an infinite read/write tape to model universal computation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "The Halting Problem is undecidable—no Turing Machine can decide whether an arbitrary program halts."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Pushdown Automata (PDA) and Turing Machines performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Pushdown Automata (PDA) and Turing Machines to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Pushdown Automata (PDA) and Turing Machines directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "PDA adds an unbounded stack to recognize Context-Free Languages; Turing Machines add an infinite read/write tape to model universal computation.",
        "The Halting Problem is undecidable—no Turing Machine can decide whether an arbitrary program halts."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "instruction-pipelining-and-pipeline-hazards-structural-data-control",
    "title": "Instruction Pipelining and Pipeline Hazards (Structural, Data, Control)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "pipelining",
      "data hazard",
      "control hazard",
      "forwarding",
      "branch prediction",
      "risc"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Instruction+Pipelining+and+Pipeline+Hazards+(Structural,+Data,+Control)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Instruction+Pipelining+and+Pipeline+Hazards+(Structural,+Data,+Control)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) — Key Exam Summary",
      "bullets": [
        "Overlaps Instruction Fetch, Decode, Execute, Memory, and Writeback stages to approach 1 instruction per clock cycle (CPI ≈ 1).",
        "Operand forwarding resolves RAW data hazards; branch prediction mitigates control hazard stalls.",
        "Master the core principle, standard trade-offs, and a concrete example of Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Instruction Pipelining and Pipeline Hazards (Structural, Data, Control), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Overlaps Instruction Fetch, Decode, Execute, Memory, and Writeback stages to approach 1 instruction per clock cycle (CPI ≈ 1). Operand forwarding resolves RAW data hazards; branch prediction mitigates control hazard stalls.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Overlaps Instruction Fetch, Decode, Execute, Memory, and Writeback stages to approach 1 instruction per clock cycle (CPI ≈ 1)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Operand forwarding resolves RAW data hazards; branch prediction mitigates control hazard stalls."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Instruction Pipelining and Pipeline Hazards (Structural, Data, Control) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Overlaps Instruction Fetch, Decode, Execute, Memory, and Writeback stages to approach 1 instruction per clock cycle (CPI ≈ 1).",
        "Operand forwarding resolves RAW data hazards; branch prediction mitigates control hazard stalls."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cpu-cache-memory-mapping-direct-fully-associative-set-associative",
    "title": "CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "cache memory",
      "direct mapped",
      "set associative",
      "cache miss",
      "locality of reference"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=CPU+Cache+Memory+Mapping+(Direct,+Fully+Associative,+Set-Associative)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=CPU+Cache+Memory+Mapping+(Direct,+Fully+Associative,+Set-Associative)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) — Key Exam Summary",
      "bullets": [
        "Bridges the speed gap between fast CPU registers and slower DRAM using Temporal and Spatial Locality of Reference.",
        "k-Way Set-Associative caches balance low conflict-miss rates against hardware comparator cost.",
        "Master the core principle, standard trade-offs, and a concrete example of CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Bridges the speed gap between fast CPU registers and slower DRAM using Temporal and Spatial Locality of Reference. k-Way Set-Associative caches balance low conflict-miss rates against hardware comparator cost.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Bridges the speed gap between fast CPU registers and slower DRAM using Temporal and Spatial Locality of Reference."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "k-Way Set-Associative caches balance low conflict-miss rates against hardware comparator cost."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, CPU Cache Memory Mapping (Direct, Fully Associative, Set-Associative) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Bridges the speed gap between fast CPU registers and slower DRAM using Temporal and Spatial Locality of Reference.",
        "k-Way Set-Associative caches balance low conflict-miss rates against hardware comparator cost."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "cache-coherence-protocols-mesi-and-write-policies",
    "title": "Cache Coherence Protocols (MESI) and Write Policies",
    "subject": "Compiler Design & COA",
    "keywords": [
      "cache coherence",
      "mesi protocol",
      "write through",
      "write back",
      " snooping",
      "multicore"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Cache Coherence Protocols (MESI) and Write Policies — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Cache+Coherence+Protocols+(MESI)+and+Write+Policies+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Cache Coherence Protocols (MESI) and Write Policies — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Cache+Coherence+Protocols+(MESI)+and+Write+Policies+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Cache Coherence Protocols (MESI) and Write Policies — Key Exam Summary",
      "bullets": [
        "Ensures multiple CPU cores see a consistent view of shared memory by tracking cache lines across Modified, Exclusive, Shared, and Invalid states.",
        "Write-Back with dirty bits minimizes main-memory bus traffic compared to Write-Through.",
        "Master the core principle, standard trade-offs, and a concrete example of Cache Coherence Protocols (MESI) and Write Policies for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Cache Coherence Protocols (MESI) and Write Policies, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Ensures multiple CPU cores see a consistent view of shared memory by tracking cache lines across Modified, Exclusive, Shared, and Invalid states. Write-Back with dirty bits minimizes main-memory bus traffic compared to Write-Through.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Ensures multiple CPU cores see a consistent view of shared memory by tracking cache lines across Modified, Exclusive, Shared, and Invalid states."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Write-Back with dirty bits minimizes main-memory bus traffic compared to Write-Through."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Cache Coherence Protocols (MESI) and Write Policies performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Cache Coherence Protocols (MESI) and Write Policies to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Cache Coherence Protocols (MESI) and Write Policies directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Ensures multiple CPU cores see a consistent view of shared memory by tracking cache lines across Modified, Exclusive, Shared, and Invalid states.",
        "Write-Back with dirty bits minimizes main-memory bus traffic compared to Write-Through."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "risc-vs-cisc-processor-architectures-arm-risc-v-vs-x86",
    "title": "RISC vs CISC Processor Architectures (ARM/RISC-V vs x86)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "risc",
      "cisc",
      "load store architecture",
      "arm",
      "x86",
      "riscv"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=RISC+vs+CISC+Processor+Architectures+(ARM/RISC-V+vs+x86)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=RISC+vs+CISC+Processor+Architectures+(ARM/RISC-V+vs+x86)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) — Key Exam Summary",
      "bullets": [
        "RISC uses fixed-length instructions, large register files, and load-store memory access for uniform pipelining; CISC uses variable-length complex instructions.",
        "Modern x86 CPUs decode CISC instructions internally into RISC-like micro-operations (μops).",
        "Master the core principle, standard trade-offs, and a concrete example of RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of RISC vs CISC Processor Architectures (ARM/RISC-V vs x86), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "RISC uses fixed-length instructions, large register files, and load-store memory access for uniform pipelining; CISC uses variable-length complex instructions. Modern x86 CPUs decode CISC instructions internally into RISC-like micro-operations (μops).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "RISC uses fixed-length instructions, large register files, and load-store memory access for uniform pipelining; CISC uses variable-length complex instructions."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Modern x86 CPUs decode CISC instructions internally into RISC-like micro-operations (μops)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, RISC vs CISC Processor Architectures (ARM/RISC-V vs x86) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "RISC uses fixed-length instructions, large register files, and load-store memory access for uniform pipelining; CISC uses variable-length complex instructions.",
        "Modern x86 CPUs decode CISC instructions internally into RISC-like micro-operations (μops)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "ieee-754-floating-point-representation",
    "title": "IEEE 754 Floating-Point Representation",
    "subject": "Compiler Design & COA",
    "keywords": [
      "ieee 754",
      "floating point",
      "mantissa",
      "exponent bias",
      "nan",
      "denormalized"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "IEEE 754 Floating-Point Representation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=IEEE+754+Floating-Point+Representation+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "IEEE 754 Floating-Point Representation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=IEEE+754+Floating-Point+Representation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "IEEE 754 Floating-Point Representation — Key Exam Summary",
      "bullets": [
        "Encodes real numbers in binary scientific notation: (-1)^S × (1.Mantissa) × 2^(Exponent - Bias).",
        "Single-precision (32-bit) uses 1 sign bit, 8 exponent bits (bias 127), and 23 fraction bits.",
        "Master the core principle, standard trade-offs, and a concrete example of IEEE 754 Floating-Point Representation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of IEEE 754 Floating-Point Representation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Encodes real numbers in binary scientific notation: (-1)^S × (1.Mantissa) × 2^(Exponent - Bias). Single-precision (32-bit) uses 1 sign bit, 8 exponent bits (bias 127), and 23 fraction bits.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Encodes real numbers in binary scientific notation: (-1)^S × (1.Mantissa) × 2^(Exponent - Bias)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Single-precision (32-bit) uses 1 sign bit, 8 exponent bits (bias 127), and 23 fraction bits."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when IEEE 754 Floating-Point Representation performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply IEEE 754 Floating-Point Representation to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, IEEE 754 Floating-Point Representation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Encodes real numbers in binary scientific notation: (-1)^S × (1.Mantissa) × 2^(Exponent - Bias).",
        "Single-precision (32-bit) uses 1 sign bit, 8 exponent bits (bias 127), and 23 fraction bits."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "interrupt-driven-i-o-vs-direct-memory-access-dma",
    "title": "Interrupt-Driven I/O vs Direct Memory Access (DMA)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "dma",
      "direct memory access",
      "interrupt",
      "polling",
      "cycle stealing",
      "io"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Interrupt-Driven I/O vs Direct Memory Access (DMA) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Interrupt-Driven+I/O+vs+Direct+Memory+Access+(DMA)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Interrupt-Driven I/O vs Direct Memory Access (DMA) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Interrupt-Driven+I/O+vs+Direct+Memory+Access+(DMA)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Interrupt-Driven I/O vs Direct Memory Access (DMA) — Key Exam Summary",
      "bullets": [
        "DMA offloads bulk data transfers between peripherals and RAM to a dedicated DMA controller, freeing the CPU from byte-by-byte copying.",
        "The CPU only initializes the transfer and receives a single completion interrupt when the entire block finishes.",
        "Master the core principle, standard trade-offs, and a concrete example of Interrupt-Driven I/O vs Direct Memory Access (DMA) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Interrupt-Driven I/O vs Direct Memory Access (DMA), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "DMA offloads bulk data transfers between peripherals and RAM to a dedicated DMA controller, freeing the CPU from byte-by-byte copying. The CPU only initializes the transfer and receives a single completion interrupt when the entire block finishes.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "DMA offloads bulk data transfers between peripherals and RAM to a dedicated DMA controller, freeing the CPU from byte-by-byte copying."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "The CPU only initializes the transfer and receives a single completion interrupt when the entire block finishes."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Interrupt-Driven I/O vs Direct Memory Access (DMA) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Interrupt-Driven I/O vs Direct Memory Access (DMA) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Interrupt-Driven I/O vs Direct Memory Access (DMA) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "DMA offloads bulk data transfers between peripherals and RAM to a dedicated DMA controller, freeing the CPU from byte-by-byte copying.",
        "The CPU only initializes the transfer and receives a single completion interrupt when the entire block finishes."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "booth-s-multiplication-algorithm-and-alu-design",
    "title": "Booth's Multiplication Algorithm and ALU Design",
    "subject": "Compiler Design & COA",
    "keywords": [
      "booths algorithm",
      "alu",
      "twos complement",
      "binary multiplication",
      "carry lookahead adder"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Booth's Multiplication Algorithm and ALU Design — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Booth's+Multiplication+Algorithm+and+ALU+Design+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Booth's Multiplication Algorithm and ALU Design — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Booth's+Multiplication+Algorithm+and+ALU+Design+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Booth's Multiplication Algorithm and ALU Design — Key Exam Summary",
      "bullets": [
        "Multiplies signed two's-complement binary numbers efficiently by encoding contiguous strings of 1s into a single subtraction and addition.",
        "Carry-Lookahead Adders (CLA) compute carry signals in parallel using Generate and Propagate logic in O(log n) gate delay.",
        "Master the core principle, standard trade-offs, and a concrete example of Booth's Multiplication Algorithm and ALU Design for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Booth's Multiplication Algorithm and ALU Design, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Multiplies signed two's-complement binary numbers efficiently by encoding contiguous strings of 1s into a single subtraction and addition. Carry-Lookahead Adders (CLA) compute carry signals in parallel using Generate and Propagate logic in O(log n) gate delay.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Multiplies signed two's-complement binary numbers efficiently by encoding contiguous strings of 1s into a single subtraction and addition."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Carry-Lookahead Adders (CLA) compute carry signals in parallel using Generate and Propagate logic in O(log n) gate delay."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Booth's Multiplication Algorithm and ALU Design performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Booth's Multiplication Algorithm and ALU Design to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Booth's Multiplication Algorithm and ALU Design directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Multiplies signed two's-complement binary numbers efficiently by encoding contiguous strings of 1s into a single subtraction and addition.",
        "Carry-Lookahead Adders (CLA) compute carry signals in parallel using Generate and Propagate logic in O(log n) gate delay."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "syntax-directed-translation-synthesized-vs-inherited-attributes",
    "title": "Syntax-Directed Translation (Synthesized vs Inherited Attributes)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "sdt",
      "syntax directed translation",
      "s attributed",
      "l attributed",
      "semantic analysis"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Syntax-Directed Translation (Synthesized vs Inherited Attributes) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Syntax-Directed+Translation+(Synthesized+vs+Inherited+Attributes)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Syntax-Directed Translation (Synthesized vs Inherited Attributes) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Syntax-Directed+Translation+(Synthesized+vs+Inherited+Attributes)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Syntax-Directed Translation (Synthesized vs Inherited Attributes) — Key Exam Summary",
      "bullets": [
        "Attaches semantic rules and attributes to grammar productions to perform type checking and intermediate code generation.",
        "Synthesized attributes flow bottom-up from children; Inherited attributes flow top-down/left-to-right.",
        "Master the core principle, standard trade-offs, and a concrete example of Syntax-Directed Translation (Synthesized vs Inherited Attributes) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Syntax-Directed Translation (Synthesized vs Inherited Attributes), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Attaches semantic rules and attributes to grammar productions to perform type checking and intermediate code generation. Synthesized attributes flow bottom-up from children; Inherited attributes flow top-down/left-to-right.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Attaches semantic rules and attributes to grammar productions to perform type checking and intermediate code generation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Synthesized attributes flow bottom-up from children; Inherited attributes flow top-down/left-to-right."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Syntax-Directed Translation (Synthesized vs Inherited Attributes) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Syntax-Directed Translation (Synthesized vs Inherited Attributes) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Syntax-Directed Translation (Synthesized vs Inherited Attributes) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Attaches semantic rules and attributes to grammar productions to perform type checking and intermediate code generation.",
        "Synthesized attributes flow bottom-up from children; Inherited attributes flow top-down/left-to-right."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "compiler-code-optimization-constant-folding-dead-code-loop-invariant",
    "title": "Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "code optimization",
      "constant folding",
      "dead code elimination",
      "loop invariant",
      "basic block",
      "dag"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Compiler+Code+Optimization+(Constant+Folding,+Dead+Code,+Loop+Invariant)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Compiler+Code+Optimization+(Constant+Folding,+Dead+Code,+Loop+Invariant)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) — Key Exam Summary",
      "bullets": [
        "Transforms Intermediate Representation (Three-Address Code / SSA) to reduce execution time and memory footprint without altering program semantics.",
        "Hoisting loop-invariant expressions outside loops eliminates redundant recalculation on every iteration.",
        "Master the core principle, standard trade-offs, and a concrete example of Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Transforms Intermediate Representation (Three-Address Code / SSA) to reduce execution time and memory footprint without altering program semantics. Hoisting loop-invariant expressions outside loops eliminates redundant recalculation on every iteration.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Transforms Intermediate Representation (Three-Address Code / SSA) to reduce execution time and memory footprint without altering program semantics."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Hoisting loop-invariant expressions outside loops eliminates redundant recalculation on every iteration."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Compiler Code Optimization (Constant Folding, Dead Code, Loop Invariant) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Transforms Intermediate Representation (Three-Address Code / SSA) to reduce execution time and memory footprint without altering program semantics.",
        "Hoisting loop-invariant expressions outside loops eliminates redundant recalculation on every iteration."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "register-allocation-via-graph-coloring-chaitin-s-algorithm",
    "title": "Register Allocation via Graph Coloring (Chaitin's Algorithm)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "register allocation",
      "graph coloring",
      "live range",
      "interference graph",
      "register spilling"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Register Allocation via Graph Coloring (Chaitin's Algorithm) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Register+Allocation+via+Graph+Coloring+(Chaitin's+Algorithm)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Register Allocation via Graph Coloring (Chaitin's Algorithm) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Register+Allocation+via+Graph+Coloring+(Chaitin's+Algorithm)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Register Allocation via Graph Coloring (Chaitin's Algorithm) — Key Exam Summary",
      "bullets": [
        "Models variables with overlapping live ranges as edges in an interference graph and assigns k physical CPU registers via k-coloring.",
        "When a graph is not k-colorable, selected variables are spilled to stack memory.",
        "Master the core principle, standard trade-offs, and a concrete example of Register Allocation via Graph Coloring (Chaitin's Algorithm) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Register Allocation via Graph Coloring (Chaitin's Algorithm), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Models variables with overlapping live ranges as edges in an interference graph and assigns k physical CPU registers via k-coloring. When a graph is not k-colorable, selected variables are spilled to stack memory.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Models variables with overlapping live ranges as edges in an interference graph and assigns k physical CPU registers via k-coloring."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "When a graph is not k-colorable, selected variables are spilled to stack memory."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Register Allocation via Graph Coloring (Chaitin's Algorithm) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Register Allocation via Graph Coloring (Chaitin's Algorithm) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Register Allocation via Graph Coloring (Chaitin's Algorithm) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Models variables with overlapping live ranges as edges in an interference graph and assigns k physical CPU registers via k-coloring.",
        "When a graph is not k-colorable, selected variables are spilled to stack memory."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "static-single-assignment-ssa-form-and-phi-nodes",
    "title": "Static Single Assignment (SSA) Form and Phi (Φ) Nodes",
    "subject": "Compiler Design & COA",
    "keywords": [
      "ssa",
      "static single assignment",
      "phi node",
      "llvm",
      "compiler ir"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Static Single Assignment (SSA) Form and Phi (Φ) Nodes — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Static+Single+Assignment+(SSA)+Form+and+Phi+(Φ)+Nodes+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Static Single Assignment (SSA) Form and Phi (Φ) Nodes — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Static+Single+Assignment+(SSA)+Form+and+Phi+(Φ)+Nodes+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Static Single Assignment (SSA) Form and Phi (Φ) Nodes — Key Exam Summary",
      "bullets": [
        "Intermediate representation where every variable is assigned exactly once, using Φ-functions at control-flow merge points.",
        "Forms the backbone of modern optimizing compilers including LLVM, GCC, and V8.",
        "Master the core principle, standard trade-offs, and a concrete example of Static Single Assignment (SSA) Form and Phi (Φ) Nodes for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Static Single Assignment (SSA) Form and Phi (Φ) Nodes, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Intermediate representation where every variable is assigned exactly once, using Φ-functions at control-flow merge points. Forms the backbone of modern optimizing compilers including LLVM, GCC, and V8.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Intermediate representation where every variable is assigned exactly once, using Φ-functions at control-flow merge points."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Forms the backbone of modern optimizing compilers including LLVM, GCC, and V8."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Static Single Assignment (SSA) Form and Phi (Φ) Nodes performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Static Single Assignment (SSA) Form and Phi (Φ) Nodes to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Static Single Assignment (SSA) Form and Phi (Φ) Nodes directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Intermediate representation where every variable is assigned exactly once, using Φ-functions at control-flow merge points.",
        "Forms the backbone of modern optimizing compilers including LLVM, GCC, and V8."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "amdahl-s-law-and-parallel-speedup-limits",
    "title": "Amdahl's Law and Parallel Speedup Limits",
    "subject": "Compiler Design & COA",
    "keywords": [
      "amdahls law",
      "parallel computing",
      "speedup",
      "gustafsons law",
      "multicore"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Amdahl's Law and Parallel Speedup Limits — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Amdahl's+Law+and+Parallel+Speedup+Limits+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Amdahl's Law and Parallel Speedup Limits — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Amdahl's+Law+and+Parallel+Speedup+Limits+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Amdahl's Law and Parallel Speedup Limits — Key Exam Summary",
      "bullets": [
        "Speedup S = 1 / ((1 - P) + P / N), where P is the parallelizable fraction and N is the number of processor cores.",
        "Even with infinite cores, total speedup is strictly capped by the serial bottleneck 1 / (1 - P).",
        "Master the core principle, standard trade-offs, and a concrete example of Amdahl's Law and Parallel Speedup Limits for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Amdahl's Law and Parallel Speedup Limits, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Speedup S = 1 / ((1 - P) + P / N), where P is the parallelizable fraction and N is the number of processor cores. Even with infinite cores, total speedup is strictly capped by the serial bottleneck 1 / (1 - P).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Speedup S = 1 / ((1 - P) + P / N), where P is the parallelizable fraction and N is the number of processor cores."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Even with infinite cores, total speedup is strictly capped by the serial bottleneck 1 / (1 - P)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Amdahl's Law and Parallel Speedup Limits performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Amdahl's Law and Parallel Speedup Limits to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Amdahl's Law and Parallel Speedup Limits directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Speedup S = 1 / ((1 - P) + P / N), where P is the parallelizable fraction and N is the number of processor cores.",
        "Even with infinite cores, total speedup is strictly capped by the serial bottleneck 1 / (1 - P)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "flynn-s-taxonomy-sisd-simd-misd-and-mimd",
    "title": "Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD",
    "subject": "Compiler Design & COA",
    "keywords": [
      "flynns taxonomy",
      "simd",
      "mimd",
      "gpu architecture",
      "vector processing"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Flynn's+Taxonomy:+SISD,+SIMD,+MISD,+and+MIMD+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Flynn's+Taxonomy:+SISD,+SIMD,+MISD,+and+MIMD+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD — Key Exam Summary",
      "bullets": [
        "Classifies computer architectures by concurrency of Instruction streams and Data streams.",
        "GPUs and CPU vector extensions (AVX/NEON) leverage SIMD to apply one instruction across massive data arrays simultaneously.",
        "Master the core principle, standard trade-offs, and a concrete example of Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Classifies computer architectures by concurrency of Instruction streams and Data streams. GPUs and CPU vector extensions (AVX/NEON) leverage SIMD to apply one instruction across massive data arrays simultaneously.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Classifies computer architectures by concurrency of Instruction streams and Data streams."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "GPUs and CPU vector extensions (AVX/NEON) leverage SIMD to apply one instruction across massive data arrays simultaneously."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Flynn's Taxonomy: SISD, SIMD, MISD, and MIMD directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Classifies computer architectures by concurrency of Instruction streams and Data streams.",
        "GPUs and CPU vector extensions (AVX/NEON) leverage SIMD to apply one instruction across massive data arrays simultaneously."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "garbage-collection-algorithms-mark-and-sweep-generational-reference-coun",
    "title": "Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting)",
    "subject": "Compiler Design & COA",
    "keywords": [
      "garbage collection",
      "mark and sweep",
      "generational gc",
      "reference counting",
      "memory leak"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Garbage+Collection+Algorithms+(Mark-and-Sweep,+Generational,+Reference+Counting)+Compiler+Design+&+COA+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Garbage+Collection+Algorithms+(Mark-and-Sweep,+Generational,+Reference+Counting)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) — Key Exam Summary",
      "bullets": [
        "Automatically reclaims unreachable heap memory; Generational GC exploits the weak generational hypothesis that most objects die young.",
        "Reference counting cannot reclaim cyclic references without a backup cycle detector.",
        "Master the core principle, standard trade-offs, and a concrete example of Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Automatically reclaims unreachable heap memory; Generational GC exploits the weak generational hypothesis that most objects die young. Reference counting cannot reclaim cyclic references without a backup cycle detector.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Automatically reclaims unreachable heap memory; Generational GC exploits the weak generational hypothesis that most objects die young."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Reference counting cannot reclaim cyclic references without a backup cycle detector."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) performs best in Compiler Design & COA, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) to a standard Compiler Design & COA problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Compiler Design & COA, Garbage Collection Algorithms (Mark-and-Sweep, Generational, Reference Counting) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Automatically reclaims unreachable heap memory; Generational GC exploits the weak generational hypothesis that most objects die young.",
        "Reference counting cannot reclaim cyclic references without a backup cycle detector."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "carnot-cycle-and-maximum-heat-engine-efficiency",
    "title": "Carnot Cycle and Maximum Heat Engine Efficiency",
    "subject": "Thermodynamics",
    "keywords": [
      "carnot cycle",
      "carnot efficiency",
      "isothermal",
      "adiabatic",
      "heat engine",
      "second law"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Carnot Cycle and Maximum Heat Engine Efficiency — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Carnot+Cycle+and+Maximum+Heat+Engine+Efficiency+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Carnot Cycle and Maximum Heat Engine Efficiency — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Carnot+Cycle+and+Maximum+Heat+Engine+Efficiency+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Carnot Cycle and Maximum Heat Engine Efficiency — Key Exam Summary",
      "bullets": [
        "Idealized reversible thermodynamic cycle consisting of two isothermal and two adiabatic processes operating between T_H and T_C.",
        "Maximum theoretical efficiency η_max = 1 - (T_C / T_H) using absolute Kelvin temperatures.",
        "Master the core principle, standard trade-offs, and a concrete example of Carnot Cycle and Maximum Heat Engine Efficiency for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Carnot Cycle and Maximum Heat Engine Efficiency, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Idealized reversible thermodynamic cycle consisting of two isothermal and two adiabatic processes operating between T_H and T_C. Maximum theoretical efficiency η_max = 1 - (T_C / T_H) using absolute Kelvin temperatures.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Idealized reversible thermodynamic cycle consisting of two isothermal and two adiabatic processes operating between T_H and T_C."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Maximum theoretical efficiency η_max = 1 - (T_C / T_H) using absolute Kelvin temperatures."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Carnot Cycle and Maximum Heat Engine Efficiency performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Carnot Cycle and Maximum Heat Engine Efficiency to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Carnot Cycle and Maximum Heat Engine Efficiency directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Idealized reversible thermodynamic cycle consisting of two isothermal and two adiabatic processes operating between T_H and T_C.",
        "Maximum theoretical efficiency η_max = 1 - (T_C / T_H) using absolute Kelvin temperatures."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "entropy-clausius-inequality-and-irreversibility",
    "title": "Entropy, Clausius Inequality, and Irreversibility",
    "subject": "Thermodynamics",
    "keywords": [
      "entropy",
      "clausius inequality",
      "irreversibility",
      "second law of thermodynamics",
      "ts diagram"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Entropy, Clausius Inequality, and Irreversibility — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Entropy,+Clausius+Inequality,+and+Irreversibility+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Entropy, Clausius Inequality, and Irreversibility — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Entropy,+Clausius+Inequality,+and+Irreversibility+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Entropy, Clausius Inequality, and Irreversibility — Key Exam Summary",
      "bullets": [
        "Entropy S is a state property measuring microscopic disorder and energy dispersal: dS ≥ δQ / T.",
        "For any real irreversible process in an isolated system, ΔS_universe > 0 (Entropy Generation).",
        "Master the core principle, standard trade-offs, and a concrete example of Entropy, Clausius Inequality, and Irreversibility for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Entropy, Clausius Inequality, and Irreversibility, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Entropy S is a state property measuring microscopic disorder and energy dispersal: dS ≥ δQ / T. For any real irreversible process in an isolated system, ΔS_universe > 0 (Entropy Generation).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Entropy S is a state property measuring microscopic disorder and energy dispersal: dS ≥ δQ / T."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "For any real irreversible process in an isolated system, ΔS_universe > 0 (Entropy Generation)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Entropy, Clausius Inequality, and Irreversibility performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Entropy, Clausius Inequality, and Irreversibility to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Entropy, Clausius Inequality, and Irreversibility directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Entropy S is a state property measuring microscopic disorder and energy dispersal: dS ≥ δQ / T.",
        "For any real irreversible process in an isolated system, ΔS_universe > 0 (Entropy Generation)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "rankine-cycle-for-steam-power-plants",
    "title": "Rankine Cycle for Steam Power Plants",
    "subject": "Thermodynamics",
    "keywords": [
      "rankine cycle",
      "steam turbine",
      "boiler",
      "condenser",
      "pump",
      "reheat",
      "regeneration"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Rankine Cycle for Steam Power Plants — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Rankine+Cycle+for+Steam+Power+Plants+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Rankine Cycle for Steam Power Plants — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Rankine+Cycle+for+Steam+Power+Plants+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Rankine Cycle for Steam Power Plants — Key Exam Summary",
      "bullets": [
        "Practical vapor power cycle converting water into superheated high-pressure steam to drive electrical power turbines.",
        "Superheating, reheating, and regenerative feedwater heating increase mean heat-addition temperature and cycle efficiency.",
        "Master the core principle, standard trade-offs, and a concrete example of Rankine Cycle for Steam Power Plants for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Rankine Cycle for Steam Power Plants, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Practical vapor power cycle converting water into superheated high-pressure steam to drive electrical power turbines. Superheating, reheating, and regenerative feedwater heating increase mean heat-addition temperature and cycle efficiency.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Practical vapor power cycle converting water into superheated high-pressure steam to drive electrical power turbines."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Superheating, reheating, and regenerative feedwater heating increase mean heat-addition temperature and cycle efficiency."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Rankine Cycle for Steam Power Plants performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Rankine Cycle for Steam Power Plants to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Rankine Cycle for Steam Power Plants directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Practical vapor power cycle converting water into superheated high-pressure steam to drive electrical power turbines.",
        "Superheating, reheating, and regenerative feedwater heating increase mean heat-addition temperature and cycle efficiency."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "otto-cycle-vs-diesel-cycle-internal-combustion-engines",
    "title": "Otto Cycle vs Diesel Cycle (Internal Combustion Engines)",
    "subject": "Thermodynamics",
    "keywords": [
      "otto cycle",
      "diesel cycle",
      "compression ratio",
      "spark ignition",
      "compression ignition"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Otto Cycle vs Diesel Cycle (Internal Combustion Engines) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Otto+Cycle+vs+Diesel+Cycle+(Internal+Combustion+Engines)+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Otto Cycle vs Diesel Cycle (Internal Combustion Engines) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Otto+Cycle+vs+Diesel+Cycle+(Internal+Combustion+Engines)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Otto Cycle vs Diesel Cycle (Internal Combustion Engines) — Key Exam Summary",
      "bullets": [
        "Otto cycle adds heat at constant volume (petrol spark-ignition); Diesel cycle adds heat at constant pressure (compression-ignition).",
        "For the same compression ratio r, η_Otto > η_Diesel, but Diesel engines operate at much higher compression ratios in practice.",
        "Master the core principle, standard trade-offs, and a concrete example of Otto Cycle vs Diesel Cycle (Internal Combustion Engines) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Otto Cycle vs Diesel Cycle (Internal Combustion Engines), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Otto cycle adds heat at constant volume (petrol spark-ignition); Diesel cycle adds heat at constant pressure (compression-ignition). For the same compression ratio r, η_Otto > η_Diesel, but Diesel engines operate at much higher compression ratios in practice.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Otto cycle adds heat at constant volume (petrol spark-ignition); Diesel cycle adds heat at constant pressure (compression-ignition)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "For the same compression ratio r, η_Otto > η_Diesel, but Diesel engines operate at much higher compression ratios in practice."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Otto Cycle vs Diesel Cycle (Internal Combustion Engines) performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Otto Cycle vs Diesel Cycle (Internal Combustion Engines) to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Otto Cycle vs Diesel Cycle (Internal Combustion Engines) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Otto cycle adds heat at constant volume (petrol spark-ignition); Diesel cycle adds heat at constant pressure (compression-ignition).",
        "For the same compression ratio r, η_Otto > η_Diesel, but Diesel engines operate at much higher compression ratios in practice."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "heat-transfer-modes-conduction-fourier-convection-newton-radiation-stefa",
    "title": "Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann)",
    "subject": "Thermodynamics",
    "keywords": [
      "heat transfer",
      "conduction",
      "convection",
      "radiation",
      "fourier law",
      "stefan boltzmann"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Heat+Transfer+Modes:+Conduction+(Fourier),+Convection+(Newton),+Radiation+(Stefan-Boltzmann)+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Heat+Transfer+Modes:+Conduction+(Fourier),+Convection+(Newton),+Radiation+(Stefan-Boltzmann)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) — Key Exam Summary",
      "bullets": [
        "Conduction transfers energy via molecular collisions (q = -k∇T); Convection via bulk fluid motion (q = hΔT); Radiation via electromagnetic waves (q = εσT⁴).",
        "Thermal resistance networks model multi-layer composite walls analogously to electrical resistors in series.",
        "Master the core principle, standard trade-offs, and a concrete example of Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Conduction transfers energy via molecular collisions (q = -k∇T); Convection via bulk fluid motion (q = hΔT); Radiation via electromagnetic waves (q = εσT⁴). Thermal resistance networks model multi-layer composite walls analogously to electrical resistors in series.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Conduction transfers energy via molecular collisions (q = -k∇T); Convection via bulk fluid motion (q = hΔT); Radiation via electromagnetic waves (q = εσT⁴)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Thermal resistance networks model multi-layer composite walls analogously to electrical resistors in series."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Heat Transfer Modes: Conduction (Fourier), Convection (Newton), Radiation (Stefan-Boltzmann) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Conduction transfers energy via molecular collisions (q = -k∇T); Convection via bulk fluid motion (q = hΔT); Radiation via electromagnetic waves (q = εσT⁴).",
        "Thermal resistance networks model multi-layer composite walls analogously to electrical resistors in series."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "reynolds-number-laminar-vs-turbulent-fluid-flow",
    "title": "Reynolds Number: Laminar vs Turbulent Fluid Flow",
    "subject": "Thermodynamics",
    "keywords": [
      "reynolds number",
      "laminar flow",
      "turbulent flow",
      "viscosity",
      "pipe flow",
      "fluid mechanics"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Reynolds Number: Laminar vs Turbulent Fluid Flow — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Reynolds+Number:+Laminar+vs+Turbulent+Fluid+Flow+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Reynolds Number: Laminar vs Turbulent Fluid Flow — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Reynolds+Number:+Laminar+vs+Turbulent+Fluid+Flow+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Reynolds Number: Laminar vs Turbulent Fluid Flow — Key Exam Summary",
      "bullets": [
        "Dimensionless ratio of inertial forces to viscous forces: Re = (ρ·v·D) / μ.",
        "In circular pipes, flow is laminar for Re < 2300, transitional for 2300–4000, and turbulent for Re > 4000.",
        "Master the core principle, standard trade-offs, and a concrete example of Reynolds Number: Laminar vs Turbulent Fluid Flow for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Reynolds Number: Laminar vs Turbulent Fluid Flow, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Dimensionless ratio of inertial forces to viscous forces: Re = (ρ·v·D) / μ. In circular pipes, flow is laminar for Re < 2300, transitional for 2300–4000, and turbulent for Re > 4000.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Dimensionless ratio of inertial forces to viscous forces: Re = (ρ·v·D) / μ."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "In circular pipes, flow is laminar for Re < 2300, transitional for 2300–4000, and turbulent for Re > 4000."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Reynolds Number: Laminar vs Turbulent Fluid Flow performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Reynolds Number: Laminar vs Turbulent Fluid Flow to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Reynolds Number: Laminar vs Turbulent Fluid Flow directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Dimensionless ratio of inertial forces to viscous forces: Re = (ρ·v·D) / μ.",
        "In circular pipes, flow is laminar for Re < 2300, transitional for 2300–4000, and turbulent for Re > 4000."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "continuity-equation-and-conservation-of-mass-in-fluids",
    "title": "Continuity Equation and Conservation of Mass in Fluids",
    "subject": "Thermodynamics",
    "keywords": [
      "continuity equation",
      "conservation of mass",
      "incompressible flow",
      "fluid mechanics",
      "flow rate"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Continuity Equation and Conservation of Mass in Fluids — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Continuity+Equation+and+Conservation+of+Mass+in+Fluids+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Continuity Equation and Conservation of Mass in Fluids — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Continuity+Equation+and+Conservation+of+Mass+in+Fluids+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Continuity Equation and Conservation of Mass in Fluids — Key Exam Summary",
      "bullets": [
        "Mass entering a control volume equals mass leaving plus accumulation; for steady incompressible flow, A1·v1 = A2·v2 = Q.",
        "Narrowing a pipe cross-section forces fluid velocity to increase proportionally.",
        "Master the core principle, standard trade-offs, and a concrete example of Continuity Equation and Conservation of Mass in Fluids for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Continuity Equation and Conservation of Mass in Fluids, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Mass entering a control volume equals mass leaving plus accumulation; for steady incompressible flow, A1·v1 = A2·v2 = Q. Narrowing a pipe cross-section forces fluid velocity to increase proportionally.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Mass entering a control volume equals mass leaving plus accumulation; for steady incompressible flow, A1·v1 = A2·v2 = Q."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Narrowing a pipe cross-section forces fluid velocity to increase proportionally."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Continuity Equation and Conservation of Mass in Fluids performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Continuity Equation and Conservation of Mass in Fluids to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Continuity Equation and Conservation of Mass in Fluids directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Mass entering a control volume equals mass leaving plus accumulation; for steady incompressible flow, A1·v1 = A2·v2 = Q.",
        "Narrowing a pipe cross-section forces fluid velocity to increase proportionally."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "navier-stokes-equations-and-viscous-boundary-layers",
    "title": "Navier-Stokes Equations and Viscous Boundary Layers",
    "subject": "Thermodynamics",
    "keywords": [
      "navier stokes",
      "boundary layer",
      "no slip condition",
      "viscosity",
      "aerodynamics"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Navier-Stokes Equations and Viscous Boundary Layers — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Navier-Stokes+Equations+and+Viscous+Boundary+Layers+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Navier-Stokes Equations and Viscous Boundary Layers — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Navier-Stokes+Equations+and+Viscous+Boundary+Layers+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Navier-Stokes Equations and Viscous Boundary Layers — Key Exam Summary",
      "bullets": [
        "Applies Newton's Second Law (F = ma) to viscous fluid elements, balancing pressure gradients, viscous shear stresses, and body forces.",
        "Prandtl's boundary layer concept confines viscous effects to a thin sheet near solid surfaces.",
        "Master the core principle, standard trade-offs, and a concrete example of Navier-Stokes Equations and Viscous Boundary Layers for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Navier-Stokes Equations and Viscous Boundary Layers, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Applies Newton's Second Law (F = ma) to viscous fluid elements, balancing pressure gradients, viscous shear stresses, and body forces. Prandtl's boundary layer concept confines viscous effects to a thin sheet near solid surfaces.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Applies Newton's Second Law (F = ma) to viscous fluid elements, balancing pressure gradients, viscous shear stresses, and body forces."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Prandtl's boundary layer concept confines viscous effects to a thin sheet near solid surfaces."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Navier-Stokes Equations and Viscous Boundary Layers performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Navier-Stokes Equations and Viscous Boundary Layers to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Navier-Stokes Equations and Viscous Boundary Layers directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Applies Newton's Second Law (F = ma) to viscous fluid elements, balancing pressure gradients, viscous shear stresses, and body forces.",
        "Prandtl's boundary layer concept confines viscous effects to a thin sheet near solid surfaces."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "mach-number-and-compressible-supersonic-flow",
    "title": "Mach Number and Compressible Supersonic Flow",
    "subject": "Thermodynamics",
    "keywords": [
      "mach number",
      "compressible flow",
      "shock wave",
      "converging diverging nozzle",
      "speed of sound"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Mach Number and Compressible Supersonic Flow — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Mach+Number+and+Compressible+Supersonic+Flow+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Mach Number and Compressible Supersonic Flow — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Mach+Number+and+Compressible+Supersonic+Flow+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Mach Number and Compressible Supersonic Flow — Key Exam Summary",
      "bullets": [
        "Ratio of flow speed v to local speed of sound c = √(γRT); M < 1 is subsonic, M = 1 is sonic, and M > 1 is supersonic.",
        "Accelerating gas above M = 1 requires a Converging-Diverging (De Laval) nozzle choked at M = 1 at the throat.",
        "Master the core principle, standard trade-offs, and a concrete example of Mach Number and Compressible Supersonic Flow for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Mach Number and Compressible Supersonic Flow, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Ratio of flow speed v to local speed of sound c = √(γRT); M < 1 is subsonic, M = 1 is sonic, and M > 1 is supersonic. Accelerating gas above M = 1 requires a Converging-Diverging (De Laval) nozzle choked at M = 1 at the throat.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Ratio of flow speed v to local speed of sound c = √(γRT); M < 1 is subsonic, M = 1 is sonic, and M > 1 is supersonic."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Accelerating gas above M = 1 requires a Converging-Diverging (De Laval) nozzle choked at M = 1 at the throat."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Mach Number and Compressible Supersonic Flow performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Mach Number and Compressible Supersonic Flow to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Mach Number and Compressible Supersonic Flow directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Ratio of flow speed v to local speed of sound c = √(γRT); M < 1 is subsonic, M = 1 is sonic, and M > 1 is supersonic.",
        "Accelerating gas above M = 1 requires a Converging-Diverging (De Laval) nozzle choked at M = 1 at the throat."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "psychrometrics-relative-humidity-and-refrigeration-vapor-compression",
    "title": "Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression)",
    "subject": "Thermodynamics",
    "keywords": [
      "refrigeration",
      "cop",
      "coefficient of performance",
      "psychrometrics",
      "dew point",
      "hvac"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Psychrometrics,+Relative+Humidity,+and+Refrigeration+(Vapor-Compression)+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Psychrometrics,+Relative+Humidity,+and+Refrigeration+(Vapor-Compression)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) — Key Exam Summary",
      "bullets": [
        "Vapor-compression refrigeration absorbs heat at low temperature and rejects it at high temperature using an evaporator, compressor, condenser, and throttling valve.",
        "COP_refrigerator = Q_L / W_in = T_L / (T_H - T_L) for an ideal reversed Carnot cycle.",
        "Master the core principle, standard trade-offs, and a concrete example of Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Vapor-compression refrigeration absorbs heat at low temperature and rejects it at high temperature using an evaporator, compressor, condenser, and throttling valve. COP_refrigerator = Q_L / W_in = T_L / (T_H - T_L) for an ideal reversed Carnot cycle.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Vapor-compression refrigeration absorbs heat at low temperature and rejects it at high temperature using an evaporator, compressor, condenser, and throttling valve."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "COP_refrigerator = Q_L / W_in = T_L / (T_H - T_L) for an ideal reversed Carnot cycle."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Psychrometrics, Relative Humidity, and Refrigeration (Vapor-Compression) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Vapor-compression refrigeration absorbs heat at low temperature and rejects it at high temperature using an evaporator, compressor, condenser, and throttling valve.",
        "COP_refrigerator = Q_L / W_in = T_L / (T_H - T_L) for an ideal reversed Carnot cycle."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "maxwell-s-equations-of-electromagnetism",
    "title": "Maxwell's Equations of Electromagnetism",
    "subject": "Thermodynamics",
    "keywords": [
      "maxwell equations",
      "gauss law",
      "faraday law",
      "ampere law",
      "electromagnetic waves"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Maxwell's Equations of Electromagnetism — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Maxwell's+Equations+of+Electromagnetism+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Maxwell's Equations of Electromagnetism — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Maxwell's+Equations+of+Electromagnetism+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Maxwell's Equations of Electromagnetism — Key Exam Summary",
      "bullets": [
        "Four coupled partial differential equations unifying electric fields, magnetic fields, charges, currents, and light propagation.",
        "Faraday's Law (∇ × E = -∂B/∂t) explains how a time-varying magnetic flux induces an electromotive force in generators and transformers.",
        "Master the core principle, standard trade-offs, and a concrete example of Maxwell's Equations of Electromagnetism for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Maxwell's Equations of Electromagnetism, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Four coupled partial differential equations unifying electric fields, magnetic fields, charges, currents, and light propagation. Faraday's Law (∇ × E = -∂B/∂t) explains how a time-varying magnetic flux induces an electromotive force in generators and transformers.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Four coupled partial differential equations unifying electric fields, magnetic fields, charges, currents, and light propagation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Faraday's Law (∇ × E = -∂B/∂t) explains how a time-varying magnetic flux induces an electromotive force in generators and transformers."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Maxwell's Equations of Electromagnetism performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Maxwell's Equations of Electromagnetism to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Maxwell's Equations of Electromagnetism directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Four coupled partial differential equations unifying electric fields, magnetic fields, charges, currents, and light propagation.",
        "Faraday's Law (∇ × E = -∂B/∂t) explains how a time-varying magnetic flux induces an electromotive force in generators and transformers."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "kirchhoff-s-current-and-voltage-laws-kcl-kvl-and-thevenin-s-theorem",
    "title": "Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem",
    "subject": "Thermodynamics",
    "keywords": [
      "kcl",
      "kvl",
      "thevenin theorem",
      "norton theorem",
      "circuit analysis"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Kirchhoff's+Current+and+Voltage+Laws+(KCL+&+KVL)+and+Thevenin's+Theorem+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Kirchhoff's+Current+and+Voltage+Laws+(KCL+&+KVL)+and+Thevenin's+Theorem+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem — Key Exam Summary",
      "bullets": [
        "KCL states ΣI = 0 at any node (charge conservation); KVL states ΣV = 0 around any closed loop (energy conservation).",
        "Thevenin's theorem simplifies any linear two-terminal circuit into a single voltage source V_th in series with resistance R_th.",
        "Master the core principle, standard trade-offs, and a concrete example of Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "KCL states ΣI = 0 at any node (charge conservation); KVL states ΣV = 0 around any closed loop (energy conservation). Thevenin's theorem simplifies any linear two-terminal circuit into a single voltage source V_th in series with resistance R_th.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "KCL states ΣI = 0 at any node (charge conservation); KVL states ΣV = 0 around any closed loop (energy conservation)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Thevenin's theorem simplifies any linear two-terminal circuit into a single voltage source V_th in series with resistance R_th."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Kirchhoff's Current and Voltage Laws (KCL & KVL) and Thevenin's Theorem directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "KCL states ΣI = 0 at any node (charge conservation); KVL states ΣV = 0 around any closed loop (energy conservation).",
        "Thevenin's theorem simplifies any linear two-terminal circuit into a single voltage source V_th in series with resistance R_th."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "operational-amplifiers-op-amp-inverting-non-inverting-and-integrator",
    "title": "Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator",
    "subject": "Thermodynamics",
    "keywords": [
      "op amp",
      "operational amplifier",
      "virtual short",
      "negative feedback",
      "cmrr"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Operational+Amplifiers+(Op-Amp):+Inverting,+Non-Inverting,+and+Integrator+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Operational+Amplifiers+(Op-Amp):+Inverting,+Non-Inverting,+and+Integrator+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator — Key Exam Summary",
      "bullets": [
        "High-gain differential amplifier where negative feedback enforces the virtual-short condition (V+ ≈ V-) with near-infinite input impedance.",
        "Inverting gain = -R_f / R_in; Non-inverting gain = 1 + (R_f / R_1).",
        "Master the core principle, standard trade-offs, and a concrete example of Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "High-gain differential amplifier where negative feedback enforces the virtual-short condition (V+ ≈ V-) with near-infinite input impedance. Inverting gain = -R_f / R_in; Non-inverting gain = 1 + (R_f / R_1).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "High-gain differential amplifier where negative feedback enforces the virtual-short condition (V+ ≈ V-) with near-infinite input impedance."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Inverting gain = -R_f / R_in; Non-inverting gain = 1 + (R_f / R_1)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Operational Amplifiers (Op-Amp): Inverting, Non-Inverting, and Integrator directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "High-gain differential amplifier where negative feedback enforces the virtual-short condition (V+ ≈ V-) with near-infinite input impedance.",
        "Inverting gain = -R_f / R_in; Non-inverting gain = 1 + (R_f / R_1)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "semiconductor-physics-p-n-junction-diode-mosfet-and-cmos-logic",
    "title": "Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic",
    "subject": "Thermodynamics",
    "keywords": [
      "pn junction",
      "diode",
      "mosfet",
      "cmos",
      "depletion region",
      "transistor"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Semiconductor+Physics:+p-n+Junction+Diode,+MOSFET,+and+CMOS+Logic+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Semiconductor+Physics:+p-n+Junction+Diode,+MOSFET,+and+CMOS+Logic+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic — Key Exam Summary",
      "bullets": [
        "A p-n junction conducts under forward bias and blocks under reverse bias; complementary nMOS and pMOS pairs form ultra-low-static-power CMOS logic gates.",
        "CMOS dissipates power primarily during dynamic capacitive switching P = α·C·V_dd²·f.",
        "Master the core principle, standard trade-offs, and a concrete example of Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A p-n junction conducts under forward bias and blocks under reverse bias; complementary nMOS and pMOS pairs form ultra-low-static-power CMOS logic gates. CMOS dissipates power primarily during dynamic capacitive switching P = α·C·V_dd²·f.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A p-n junction conducts under forward bias and blocks under reverse bias; complementary nMOS and pMOS pairs form ultra-low-static-power CMOS logic gates."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "CMOS dissipates power primarily during dynamic capacitive switching P = α·C·V_dd²·f."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Semiconductor Physics: p-n Junction Diode, MOSFET, and CMOS Logic directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A p-n junction conducts under forward bias and blocks under reverse bias; complementary nMOS and pMOS pairs form ultra-low-static-power CMOS logic gates.",
        "CMOS dissipates power primarily during dynamic capacitive switching P = α·C·V_dd²·f."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "three-phase-ac-power-systems-power-factor-and-transformers",
    "title": "Three-Phase AC Power Systems, Power Factor, and Transformers",
    "subject": "Thermodynamics",
    "keywords": [
      "three phase",
      "power factor",
      "transformer",
      "active reactive power",
      "star delta"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Three-Phase AC Power Systems, Power Factor, and Transformers — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Three-Phase+AC+Power+Systems,+Power+Factor,+and+Transformers+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Three-Phase AC Power Systems, Power Factor, and Transformers — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Three-Phase+AC+Power+Systems,+Power+Factor,+and+Transformers+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Three-Phase AC Power Systems, Power Factor, and Transformers — Key Exam Summary",
      "bullets": [
        "Delivers constant instantaneous power using three sinusoidal voltages phase-shifted by 120°; transformers step voltage up/down via mutual induction.",
        "Capacitor banks correct lagging inductive power factor (cos φ -> 1) to reduce transmission line I²R losses.",
        "Master the core principle, standard trade-offs, and a concrete example of Three-Phase AC Power Systems, Power Factor, and Transformers for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Three-Phase AC Power Systems, Power Factor, and Transformers, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Delivers constant instantaneous power using three sinusoidal voltages phase-shifted by 120°; transformers step voltage up/down via mutual induction. Capacitor banks correct lagging inductive power factor (cos φ -> 1) to reduce transmission line I²R losses.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Delivers constant instantaneous power using three sinusoidal voltages phase-shifted by 120°; transformers step voltage up/down via mutual induction."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Capacitor banks correct lagging inductive power factor (cos φ -> 1) to reduce transmission line I²R losses."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Three-Phase AC Power Systems, Power Factor, and Transformers performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Three-Phase AC Power Systems, Power Factor, and Transformers to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Three-Phase AC Power Systems, Power Factor, and Transformers directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Delivers constant instantaneous power using three sinusoidal voltages phase-shifted by 120°; transformers step voltage up/down via mutual induction.",
        "Capacitor banks correct lagging inductive power factor (cos φ -> 1) to reduce transmission line I²R losses."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "induction-motors-vs-synchronous-motors",
    "title": "Induction Motors vs Synchronous Motors",
    "subject": "Thermodynamics",
    "keywords": [
      "induction motor",
      "synchronous speed",
      "slip",
      "rotating magnetic field",
      "back emf"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Induction Motors vs Synchronous Motors — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Induction+Motors+vs+Synchronous+Motors+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Induction Motors vs Synchronous Motors — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Induction+Motors+vs+Synchronous+Motors+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Induction Motors vs Synchronous Motors — Key Exam Summary",
      "bullets": [
        "Stator windings produce a rotating magnetic field at N_s = 120f / P; induction rotors turn slightly slower to induce slip current.",
        "Slip s = (N_s - N_r) / N_s is essential for torque production in an induction motor.",
        "Master the core principle, standard trade-offs, and a concrete example of Induction Motors vs Synchronous Motors for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Induction Motors vs Synchronous Motors, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Stator windings produce a rotating magnetic field at N_s = 120f / P; induction rotors turn slightly slower to induce slip current. Slip s = (N_s - N_r) / N_s is essential for torque production in an induction motor.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Stator windings produce a rotating magnetic field at N_s = 120f / P; induction rotors turn slightly slower to induce slip current."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Slip s = (N_s - N_r) / N_s is essential for torque production in an induction motor."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Induction Motors vs Synchronous Motors performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Induction Motors vs Synchronous Motors to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Induction Motors vs Synchronous Motors directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Stator windings produce a rotating magnetic field at N_s = 120f / P; induction rotors turn slightly slower to induce slip current.",
        "Slip s = (N_s - N_r) / N_s is essential for torque production in an induction motor."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "pid-controllers-proportional-integral-derivative-in-control-systems",
    "title": "PID Controllers (Proportional-Integral-Derivative) in Control Systems",
    "subject": "Thermodynamics",
    "keywords": [
      "pid controller",
      "feedback control",
      "overshoot",
      "steady state error",
      "ziegler nichols"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "PID Controllers (Proportional-Integral-Derivative) in Control Systems — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=PID+Controllers+(Proportional-Integral-Derivative)+in+Control+Systems+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "PID Controllers (Proportional-Integral-Derivative) in Control Systems — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=PID+Controllers+(Proportional-Integral-Derivative)+in+Control+Systems+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "PID Controllers (Proportional-Integral-Derivative) in Control Systems — Key Exam Summary",
      "bullets": [
        "Closed-loop feedback controller combining present error (P), accumulated past error (I), and predicted future error rate (D).",
        "Integral action eliminates steady-state error; Derivative action adds damping to reduce overshoot.",
        "Master the core principle, standard trade-offs, and a concrete example of PID Controllers (Proportional-Integral-Derivative) in Control Systems for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of PID Controllers (Proportional-Integral-Derivative) in Control Systems, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Closed-loop feedback controller combining present error (P), accumulated past error (I), and predicted future error rate (D). Integral action eliminates steady-state error; Derivative action adds damping to reduce overshoot.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Closed-loop feedback controller combining present error (P), accumulated past error (I), and predicted future error rate (D)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Integral action eliminates steady-state error; Derivative action adds damping to reduce overshoot."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when PID Controllers (Proportional-Integral-Derivative) in Control Systems performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply PID Controllers (Proportional-Integral-Derivative) in Control Systems to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, PID Controllers (Proportional-Integral-Derivative) in Control Systems directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Closed-loop feedback controller combining present error (P), accumulated past error (I), and predicted future error rate (D).",
        "Integral action eliminates steady-state error; Derivative action adds damping to reduce overshoot."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "quantum-mechanics-fundamentals-wave-particle-duality-and-schr-dinger-equ",
    "title": "Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation",
    "subject": "Thermodynamics",
    "keywords": [
      "quantum mechanics",
      "schrodinger equation",
      "wave function",
      "heisenberg uncertainty",
      "tunneling"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Quantum+Mechanics+Fundamentals:+Wave-Particle+Duality+and+Schrödinger+Equation+Thermodynamics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Quantum+Mechanics+Fundamentals:+Wave-Particle+Duality+and+Schrödinger+Equation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation — Key Exam Summary",
      "bullets": [
        "Describes matter at atomic scales via complex probability wavefunctions ψ(x,t) governed by Hψ = Eψ and Heisenberg uncertainty Δx·Δp ≥ ℏ/2.",
        "Quantum tunneling allows electrons to penetrate finite potential barriers, enabling flash memory and scanning tunneling microscopes.",
        "Master the core principle, standard trade-offs, and a concrete example of Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Describes matter at atomic scales via complex probability wavefunctions ψ(x,t) governed by Hψ = Eψ and Heisenberg uncertainty Δx·Δp ≥ ℏ/2. Quantum tunneling allows electrons to penetrate finite potential barriers, enabling flash memory and scanning tunneling microscopes.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Describes matter at atomic scales via complex probability wavefunctions ψ(x,t) governed by Hψ = Eψ and Heisenberg uncertainty Δx·Δp ≥ ℏ/2."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Quantum tunneling allows electrons to penetrate finite potential barriers, enabling flash memory and scanning tunneling microscopes."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation performs best in Thermodynamics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation to a standard Thermodynamics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Thermodynamics, Quantum Mechanics Fundamentals: Wave-Particle Duality and Schrödinger Equation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Describes matter at atomic scales via complex probability wavefunctions ψ(x,t) governed by Hψ = Eψ and Heisenberg uncertainty Δx·Δp ≥ ℏ/2.",
        "Quantum tunneling allows electrons to penetrate finite potential barriers, enabling flash memory and scanning tunneling microscopes."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "nyquist-shannon-sampling-theorem-and-aliasing",
    "title": "Nyquist-Shannon Sampling Theorem and Aliasing",
    "subject": "Signals and Systems",
    "keywords": [
      "sampling theorem",
      "nyquist rate",
      "aliasing",
      "anti aliasing filter",
      "adc",
      "dsp"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Nyquist-Shannon Sampling Theorem and Aliasing — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Nyquist-Shannon+Sampling+Theorem+and+Aliasing+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Nyquist-Shannon Sampling Theorem and Aliasing — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Nyquist-Shannon+Sampling+Theorem+and+Aliasing+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Nyquist-Shannon Sampling Theorem and Aliasing — Key Exam Summary",
      "bullets": [
        "A bandlimited continuous signal with maximum frequency f_max can be reconstructed exactly if sampled at f_s ≥ 2·f_max.",
        "Sampling below the Nyquist rate causes high frequencies to fold back as distortion (aliasing), prevented by an anti-aliasing low-pass filter.",
        "Master the core principle, standard trade-offs, and a concrete example of Nyquist-Shannon Sampling Theorem and Aliasing for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Nyquist-Shannon Sampling Theorem and Aliasing, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "A bandlimited continuous signal with maximum frequency f_max can be reconstructed exactly if sampled at f_s ≥ 2·f_max. Sampling below the Nyquist rate causes high frequencies to fold back as distortion (aliasing), prevented by an anti-aliasing low-pass filter.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "A bandlimited continuous signal with maximum frequency f_max can be reconstructed exactly if sampled at f_s ≥ 2·f_max."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Sampling below the Nyquist rate causes high frequencies to fold back as distortion (aliasing), prevented by an anti-aliasing low-pass filter."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Nyquist-Shannon Sampling Theorem and Aliasing performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Nyquist-Shannon Sampling Theorem and Aliasing to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, Nyquist-Shannon Sampling Theorem and Aliasing directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "A bandlimited continuous signal with maximum frequency f_max can be reconstructed exactly if sampled at f_s ≥ 2·f_max.",
        "Sampling below the Nyquist rate causes high frequencies to fold back as distortion (aliasing), prevented by an anti-aliasing low-pass filter."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "laplace-transform-region-of-convergence-roc-and-system-stability",
    "title": "Laplace Transform, Region of Convergence (ROC), and System Stability",
    "subject": "Signals and Systems",
    "keywords": [
      "laplace transform",
      "roc",
      "region of convergence",
      "poles and zeros",
      "s plane",
      "bibo stability"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Laplace Transform, Region of Convergence (ROC), and System Stability — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Laplace+Transform,+Region+of+Convergence+(ROC),+and+System+Stability+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Laplace Transform, Region of Convergence (ROC), and System Stability — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Laplace+Transform,+Region+of+Convergence+(ROC),+and+System+Stability+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Laplace Transform, Region of Convergence (ROC), and System Stability — Key Exam Summary",
      "bullets": [
        "Generalizes the Fourier Transform to complex frequency s = σ + jω to analyze transient response and unstable LTI systems.",
        "A causal LTI system is BIBO stable if and only if all poles of H(s) lie strictly in the Left-Half s-Plane (Re(p) < 0).",
        "Master the core principle, standard trade-offs, and a concrete example of Laplace Transform, Region of Convergence (ROC), and System Stability for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Laplace Transform, Region of Convergence (ROC), and System Stability, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Generalizes the Fourier Transform to complex frequency s = σ + jω to analyze transient response and unstable LTI systems. A causal LTI system is BIBO stable if and only if all poles of H(s) lie strictly in the Left-Half s-Plane (Re(p) < 0).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Generalizes the Fourier Transform to complex frequency s = σ + jω to analyze transient response and unstable LTI systems."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "A causal LTI system is BIBO stable if and only if all poles of H(s) lie strictly in the Left-Half s-Plane (Re(p) < 0)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Laplace Transform, Region of Convergence (ROC), and System Stability performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Laplace Transform, Region of Convergence (ROC), and System Stability to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, Laplace Transform, Region of Convergence (ROC), and System Stability directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Generalizes the Fourier Transform to complex frequency s = σ + jω to analyze transient response and unstable LTI systems.",
        "A causal LTI system is BIBO stable if and only if all poles of H(s) lie strictly in the Left-Half s-Plane (Re(p) < 0)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "z-transform-for-discrete-time-signals-and-digital-filters",
    "title": "Z-Transform for Discrete-Time Signals and Digital Filters",
    "subject": "Signals and Systems",
    "keywords": [
      "z transform",
      "discrete time",
      "unit circle",
      "iir filter",
      "fir filter",
      "dsp"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Z-Transform for Discrete-Time Signals and Digital Filters — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Z-Transform+for+Discrete-Time+Signals+and+Digital+Filters+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Z-Transform for Discrete-Time Signals and Digital Filters — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Z-Transform+for+Discrete-Time+Signals+and+Digital+Filters+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Z-Transform for Discrete-Time Signals and Digital Filters — Key Exam Summary",
      "bullets": [
        "Maps discrete sequences x[n] into the complex z-plane X(z) = Σ x[n]·z^(-n), turning difference equations into algebraic transfer functions.",
        "A causal discrete LTI system is stable if all poles of H(z) lie strictly inside the unit circle (|z| < 1).",
        "Master the core principle, standard trade-offs, and a concrete example of Z-Transform for Discrete-Time Signals and Digital Filters for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Z-Transform for Discrete-Time Signals and Digital Filters, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Maps discrete sequences x[n] into the complex z-plane X(z) = Σ x[n]·z^(-n), turning difference equations into algebraic transfer functions. A causal discrete LTI system is stable if all poles of H(z) lie strictly inside the unit circle (|z| < 1).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Maps discrete sequences x[n] into the complex z-plane X(z) = Σ x[n]·z^(-n), turning difference equations into algebraic transfer functions."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "A causal discrete LTI system is stable if all poles of H(z) lie strictly inside the unit circle (|z| < 1)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Z-Transform for Discrete-Time Signals and Digital Filters performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Z-Transform for Discrete-Time Signals and Digital Filters to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, Z-Transform for Discrete-Time Signals and Digital Filters directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Maps discrete sequences x[n] into the complex z-plane X(z) = Σ x[n]·z^(-n), turning difference equations into algebraic transfer functions.",
        "A causal discrete LTI system is stable if all poles of H(z) lie strictly inside the unit circle (|z| < 1)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "linear-time-invariant-lti-systems-and-convolution",
    "title": "Linear Time-Invariant (LTI) Systems and Convolution",
    "subject": "Signals and Systems",
    "keywords": [
      "lti system",
      "convolution",
      "impulse response",
      "causality",
      "bibo stability"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Linear Time-Invariant (LTI) Systems and Convolution — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Linear+Time-Invariant+(LTI)+Systems+and+Convolution+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Linear Time-Invariant (LTI) Systems and Convolution — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Linear+Time-Invariant+(LTI)+Systems+and+Convolution+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Linear Time-Invariant (LTI) Systems and Convolution — Key Exam Summary",
      "bullets": [
        "Any LTI system is completely characterized by its unit impulse response h(t), with output y(t) = x(t) * h(t) = ∫ x(τ)h(t - τ)dτ.",
        "Convolution in the time domain equals point-wise multiplication Y(ω) = X(ω)·H(ω) in the frequency domain.",
        "Master the core principle, standard trade-offs, and a concrete example of Linear Time-Invariant (LTI) Systems and Convolution for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Linear Time-Invariant (LTI) Systems and Convolution, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Any LTI system is completely characterized by its unit impulse response h(t), with output y(t) = x(t) * h(t) = ∫ x(τ)h(t - τ)dτ. Convolution in the time domain equals point-wise multiplication Y(ω) = X(ω)·H(ω) in the frequency domain.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Any LTI system is completely characterized by its unit impulse response h(t), with output y(t) = x(t) * h(t) = ∫ x(τ)h(t - τ)dτ."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Convolution in the time domain equals point-wise multiplication Y(ω) = X(ω)·H(ω) in the frequency domain."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Linear Time-Invariant (LTI) Systems and Convolution performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Linear Time-Invariant (LTI) Systems and Convolution to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, Linear Time-Invariant (LTI) Systems and Convolution directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Any LTI system is completely characterized by its unit impulse response h(t), with output y(t) = x(t) * h(t) = ∫ x(τ)h(t - τ)dτ.",
        "Convolution in the time domain equals point-wise multiplication Y(ω) = X(ω)·H(ω) in the frequency domain."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "fir-vs-iir-digital-filters",
    "title": "FIR vs IIR Digital Filters",
    "subject": "Signals and Systems",
    "keywords": [
      "fir filter",
      "iir filter",
      "linear phase",
      "butterworth",
      "digital signal processing"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "FIR vs IIR Digital Filters — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=FIR+vs+IIR+Digital+Filters+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "FIR vs IIR Digital Filters — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=FIR+vs+IIR+Digital+Filters+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "FIR vs IIR Digital Filters — Key Exam Summary",
      "bullets": [
        "FIR (Finite Impulse Response) filters use no feedback, are inherently stable, and achieve exact linear phase; IIR filters use feedback for sharper cutoffs at lower order.",
        "Pick FIR when phase distortion must be zero (audio/biomedical); pick IIR when computational budget is tight.",
        "Master the core principle, standard trade-offs, and a concrete example of FIR vs IIR Digital Filters for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of FIR vs IIR Digital Filters, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "FIR (Finite Impulse Response) filters use no feedback, are inherently stable, and achieve exact linear phase; IIR filters use feedback for sharper cutoffs at lower order. Pick FIR when phase distortion must be zero (audio/biomedical); pick IIR when computational budget is tight.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "FIR (Finite Impulse Response) filters use no feedback, are inherently stable, and achieve exact linear phase; IIR filters use feedback for sharper cutoffs at lower order."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Pick FIR when phase distortion must be zero (audio/biomedical); pick IIR when computational budget is tight."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when FIR vs IIR Digital Filters performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply FIR vs IIR Digital Filters to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, FIR vs IIR Digital Filters directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "FIR (Finite Impulse Response) filters use no feedback, are inherently stable, and achieve exact linear phase; IIR filters use feedback for sharper cutoffs at lower order.",
        "Pick FIR when phase distortion must be zero (audio/biomedical); pick IIR when computational budget is tight."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "fast-fourier-transform-fft-cooley-tukey-algorithm",
    "title": "Fast Fourier Transform (FFT — Cooley-Tukey Algorithm)",
    "subject": "Signals and Systems",
    "keywords": [
      "fft",
      "fast fourier transform",
      "dft",
      "cooley tukey",
      "butterfly diagram"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Fast+Fourier+Transform+(FFT+—+Cooley-Tukey+Algorithm)+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Fast+Fourier+Transform+(FFT+—+Cooley-Tukey+Algorithm)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) — Key Exam Summary",
      "bullets": [
        "Divide-and-conquer algorithm that computes the N-point Discrete Fourier Transform (DFT) in O(N log N) operations instead of O(N²).",
        "Splits N-point DFT recursively into even-indexed and odd-indexed N/2-point DFTs using twiddle-factor symmetries.",
        "Master the core principle, standard trade-offs, and a concrete example of Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Fast Fourier Transform (FFT — Cooley-Tukey Algorithm), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Divide-and-conquer algorithm that computes the N-point Discrete Fourier Transform (DFT) in O(N log N) operations instead of O(N²). Splits N-point DFT recursively into even-indexed and odd-indexed N/2-point DFTs using twiddle-factor symmetries.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Divide-and-conquer algorithm that computes the N-point Discrete Fourier Transform (DFT) in O(N log N) operations instead of O(N²)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Splits N-point DFT recursively into even-indexed and odd-indexed N/2-point DFTs using twiddle-factor symmetries."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, Fast Fourier Transform (FFT — Cooley-Tukey Algorithm) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Divide-and-conquer algorithm that computes the N-point Discrete Fourier Transform (DFT) in O(N log N) operations instead of O(N²).",
        "Splits N-point DFT recursively into even-indexed and odd-indexed N/2-point DFTs using twiddle-factor symmetries."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "modulation-techniques-am-fm-qam-and-ofdm-5g-wi-fi",
    "title": "Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi)",
    "subject": "Signals and Systems",
    "keywords": [
      "modulation",
      "am",
      "fm",
      "qam",
      "ofdm",
      "telecommunications"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Modulation+Techniques:+AM,+FM,+QAM,+and+OFDM+(5G+/+Wi-Fi)+Signals+and+Systems+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Modulation+Techniques:+AM,+FM,+QAM,+and+OFDM+(5G+/+Wi-Fi)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) — Key Exam Summary",
      "bullets": [
        "Encodes baseband information onto high-frequency carrier waves; OFDM splits a wideband channel into orthogonal narrowband subcarriers via IFFT.",
        "OFDM resists multipath fading and powers modern Wi-Fi 6/7, 4G LTE, and 5G NR.",
        "Master the core principle, standard trade-offs, and a concrete example of Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Encodes baseband information onto high-frequency carrier waves; OFDM splits a wideband channel into orthogonal narrowband subcarriers via IFFT. OFDM resists multipath fading and powers modern Wi-Fi 6/7, 4G LTE, and 5G NR.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Encodes baseband information onto high-frequency carrier waves; OFDM splits a wideband channel into orthogonal narrowband subcarriers via IFFT."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "OFDM resists multipath fading and powers modern Wi-Fi 6/7, 4G LTE, and 5G NR."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) performs best in Signals and Systems, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) to a standard Signals and Systems problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Signals and Systems, Modulation Techniques: AM, FM, QAM, and OFDM (5G / Wi-Fi) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Encodes baseband information onto high-frequency carrier waves; OFDM splits a wideband channel into orthogonal narrowband subcarriers via IFFT.",
        "OFDM resists multipath fading and powers modern Wi-Fi 6/7, 4G LTE, and 5G NR."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "singular-value-decomposition-svd-and-low-rank-matrix-approximation",
    "title": "Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation",
    "subject": "Engineering Mathematics",
    "keywords": [
      "svd",
      "singular value decomposition",
      "matrix factorization",
      "rank",
      "pseudoinverse"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Singular+Value+Decomposition+(SVD)+and+Low-Rank+Matrix+Approximation+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Singular+Value+Decomposition+(SVD)+and+Low-Rank+Matrix+Approximation+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation — Key Exam Summary",
      "bullets": [
        "Factorizes any m×n matrix A = U·Σ·V^T into orthogonal singular vectors and non-negative singular values σ_1 ≥ σ_2 ≥ ... ≥ 0.",
        "Keeping the top k singular values gives the optimal rank-k Eckart-Young matrix compression.",
        "Master the core principle, standard trade-offs, and a concrete example of Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Factorizes any m×n matrix A = U·Σ·V^T into orthogonal singular vectors and non-negative singular values σ_1 ≥ σ_2 ≥ ... ≥ 0. Keeping the top k singular values gives the optimal rank-k Eckart-Young matrix compression.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Factorizes any m×n matrix A = U·Σ·V^T into orthogonal singular vectors and non-negative singular values σ_1 ≥ σ_2 ≥ ... ≥ 0."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Keeping the top k singular values gives the optimal rank-k Eckart-Young matrix compression."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Singular Value Decomposition (SVD) and Low-Rank Matrix Approximation directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Factorizes any m×n matrix A = U·Σ·V^T into orthogonal singular vectors and non-negative singular values σ_1 ≥ σ_2 ≥ ... ≥ 0.",
        "Keeping the top k singular values gives the optimal rank-k Eckart-Young matrix compression."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "bayes-theorem-conditional-probability-and-maximum-likelihood-estimation-",
    "title": "Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE)",
    "subject": "Engineering Mathematics",
    "keywords": [
      "bayes theorem",
      "conditional probability",
      "posterior",
      "prior",
      "mle",
      "statistics"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Bayes'+Theorem,+Conditional+Probability,+and+Maximum+Likelihood+Estimation+(MLE)+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Bayes'+Theorem,+Conditional+Probability,+and+Maximum+Likelihood+Estimation+(MLE)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) — Key Exam Summary",
      "bullets": [
        "Updates the prior belief P(A) given new evidence B: P(A|B) = [P(B|A)·P(A)] / P(B).",
        "Maximum A Posteriori (MAP) estimation adds a prior distribution regularizer to Maximum Likelihood Estimation (MLE).",
        "Master the core principle, standard trade-offs, and a concrete example of Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Updates the prior belief P(A) given new evidence B: P(A|B) = [P(B|A)·P(A)] / P(B). Maximum A Posteriori (MAP) estimation adds a prior distribution regularizer to Maximum Likelihood Estimation (MLE).",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Updates the prior belief P(A) given new evidence B: P(A|B) = [P(B|A)·P(A)] / P(B)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Maximum A Posteriori (MAP) estimation adds a prior distribution regularizer to Maximum Likelihood Estimation (MLE)."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Bayes' Theorem, Conditional Probability, and Maximum Likelihood Estimation (MLE) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Updates the prior belief P(A) given new evidence B: P(A|B) = [P(B|A)·P(A)] / P(B).",
        "Maximum A Posteriori (MAP) estimation adds a prior distribution regularizer to Maximum Likelihood Estimation (MLE)."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "normal-gaussian-distribution-and-central-limit-theorem-clt",
    "title": "Normal (Gaussian) Distribution and Central Limit Theorem (CLT)",
    "subject": "Engineering Mathematics",
    "keywords": [
      "central limit theorem",
      "normal distribution",
      "gaussian",
      "z score",
      "standard deviation"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Normal (Gaussian) Distribution and Central Limit Theorem (CLT) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Normal+(Gaussian)+Distribution+and+Central+Limit+Theorem+(CLT)+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Normal (Gaussian) Distribution and Central Limit Theorem (CLT) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Normal+(Gaussian)+Distribution+and+Central+Limit+Theorem+(CLT)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Normal (Gaussian) Distribution and Central Limit Theorem (CLT) — Key Exam Summary",
      "bullets": [
        "The Central Limit Theorem states that the sample mean of independent random variables converges to a Gaussian bell curve as sample size n grows.",
        "Explains why Gaussian noise and z-score hypothesis testing apply universally across science and engineering.",
        "Master the core principle, standard trade-offs, and a concrete example of Normal (Gaussian) Distribution and Central Limit Theorem (CLT) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Normal (Gaussian) Distribution and Central Limit Theorem (CLT), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "The Central Limit Theorem states that the sample mean of independent random variables converges to a Gaussian bell curve as sample size n grows. Explains why Gaussian noise and z-score hypothesis testing apply universally across science and engineering.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "The Central Limit Theorem states that the sample mean of independent random variables converges to a Gaussian bell curve as sample size n grows."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Explains why Gaussian noise and z-score hypothesis testing apply universally across science and engineering."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Normal (Gaussian) Distribution and Central Limit Theorem (CLT) performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Normal (Gaussian) Distribution and Central Limit Theorem (CLT) to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Normal (Gaussian) Distribution and Central Limit Theorem (CLT) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "The Central Limit Theorem states that the sample mean of independent random variables converges to a Gaussian bell curve as sample size n grows.",
        "Explains why Gaussian noise and z-score hypothesis testing apply universally across science and engineering."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "hypothesis-testing-p-value-t-test-chi-square-and-type-i-type-ii-errors",
    "title": "Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors",
    "subject": "Engineering Mathematics",
    "keywords": [
      "hypothesis testing",
      "p value",
      "null hypothesis",
      "type 1 error",
      "t test",
      "confidence interval"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Hypothesis+Testing:+p-Value,+t-Test,+Chi-Square,+and+Type+I+/+Type+II+Errors+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Hypothesis+Testing:+p-Value,+t-Test,+Chi-Square,+and+Type+I+/+Type+II+Errors+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors — Key Exam Summary",
      "bullets": [
        "Evaluates whether observed sample effects are statistically significant against a Null Hypothesis H_0 at significance threshold α (e.g., 0.05).",
        "Type I Error (α) is a False Positive (rejecting a true H_0); Type II Error (β) is a False Negative.",
        "Master the core principle, standard trade-offs, and a concrete example of Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Evaluates whether observed sample effects are statistically significant against a Null Hypothesis H_0 at significance threshold α (e.g., 0.05). Type I Error (α) is a False Positive (rejecting a true H_0); Type II Error (β) is a False Negative.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Evaluates whether observed sample effects are statistically significant against a Null Hypothesis H_0 at significance threshold α (e.g., 0.05)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Type I Error (α) is a False Positive (rejecting a true H_0); Type II Error (β) is a False Negative."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Hypothesis Testing: p-Value, t-Test, Chi-Square, and Type I / Type II Errors directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Evaluates whether observed sample effects are statistically significant against a Null Hypothesis H_0 at significance threshold α (e.g., 0.05).",
        "Type I Error (α) is a False Positive (rejecting a true H_0); Type II Error (β) is a False Negative."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "ordinary-differential-equations-odes-and-runge-kutta-rk4-numerical-integ",
    "title": "Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration",
    "subject": "Engineering Mathematics",
    "keywords": [
      "differential equations",
      "ode",
      "runge kutta",
      "rk4",
      "euler method",
      "characteristic equation"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Ordinary+Differential+Equations+(ODEs)+and+Runge-Kutta+(RK4)+Numerical+Integration+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Ordinary+Differential+Equations+(ODEs)+and+Runge-Kutta+(RK4)+Numerical+Integration+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration — Key Exam Summary",
      "bullets": [
        "Models dynamic physical rates of change dy/dx = f(x,y); fourth-order Runge-Kutta (RK4) integrates non-linear ODEs with O(h⁴) global accuracy.",
        "Second-order linear ODEs with constant coefficients are solved via roots of the auxiliary polynomial a·r² + b·r + c = 0.",
        "Master the core principle, standard trade-offs, and a concrete example of Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Models dynamic physical rates of change dy/dx = f(x,y); fourth-order Runge-Kutta (RK4) integrates non-linear ODEs with O(h⁴) global accuracy. Second-order linear ODEs with constant coefficients are solved via roots of the auxiliary polynomial a·r² + b·r + c = 0.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Models dynamic physical rates of change dy/dx = f(x,y); fourth-order Runge-Kutta (RK4) integrates non-linear ODEs with O(h⁴) global accuracy."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Second-order linear ODEs with constant coefficients are solved via roots of the auxiliary polynomial a·r² + b·r + c = 0."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Ordinary Differential Equations (ODEs) and Runge-Kutta (RK4) Numerical Integration directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Models dynamic physical rates of change dy/dx = f(x,y); fourth-order Runge-Kutta (RK4) integrates non-linear ODEs with O(h⁴) global accuracy.",
        "Second-order linear ODEs with constant coefficients are solved via roots of the auxiliary polynomial a·r² + b·r + c = 0."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "partial-differential-equations-heat-equation-wave-equation-and-separatio",
    "title": "Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables",
    "subject": "Engineering Mathematics",
    "keywords": [
      "pde",
      "heat equation",
      "wave equation",
      "laplace equation",
      "separation of variables",
      "fourier series"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Partial+Differential+Equations:+Heat+Equation,+Wave+Equation,+and+Separation+of+Variables+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Partial+Differential+Equations:+Heat+Equation,+Wave+Equation,+and+Separation+of+Variables+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables — Key Exam Summary",
      "bullets": [
        "Governs multi-variable spatial-temporal fields: Parabolic Heat diffusion (u_t = α·u_xx), Hyperbolic Wave propagation (u_tt = c²·u_xx), and Elliptic Laplace (∇²u = 0).",
        "Solved analytically by Separation of Variables u(x,t) = X(x)T(t) and Fourier Series boundary matching.",
        "Master the core principle, standard trade-offs, and a concrete example of Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Governs multi-variable spatial-temporal fields: Parabolic Heat diffusion (u_t = α·u_xx), Hyperbolic Wave propagation (u_tt = c²·u_xx), and Elliptic Laplace (∇²u = 0). Solved analytically by Separation of Variables u(x,t) = X(x)T(t) and Fourier Series boundary matching.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Governs multi-variable spatial-temporal fields: Parabolic Heat diffusion (u_t = α·u_xx), Hyperbolic Wave propagation (u_tt = c²·u_xx), and Elliptic Laplace (∇²u = 0)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Solved analytically by Separation of Variables u(x,t) = X(x)T(t) and Fourier Series boundary matching."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Partial Differential Equations: Heat Equation, Wave Equation, and Separation of Variables directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Governs multi-variable spatial-temporal fields: Parabolic Heat diffusion (u_t = α·u_xx), Hyperbolic Wave propagation (u_tt = c²·u_xx), and Elliptic Laplace (∇²u = 0).",
        "Solved analytically by Separation of Variables u(x,t) = X(x)T(t) and Fourier Series boundary matching."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "vector-calculus-gradient-divergence-curl-and-green-s-stokes-gauss-theore",
    "title": "Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems",
    "subject": "Engineering Mathematics",
    "keywords": [
      "gradient",
      "divergence",
      "curl",
      "gauss divergence theorem",
      "stokes theorem",
      "vector calculus"
    ],
    "difficulty": "intermediate",
    "videos": [
      {
        "title": "Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Vector+Calculus:+Gradient,+Divergence,+Curl,+and+Green's+/+Stokes'+/+Gauss+Theorems+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Vector+Calculus:+Gradient,+Divergence,+Curl,+and+Green's+/+Stokes'+/+Gauss+Theorems+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems — Key Exam Summary",
      "bullets": [
        "Gradient (∇f) points along steepest scalar ascent; Divergence (∇·F) measures net outward flux; Curl (∇×F) measures local rotational circulation.",
        "Gauss's Divergence Theorem converts a closed surface flux integral into a triple volume integral of ∇·F.",
        "Master the core principle, standard trade-offs, and a concrete example of Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Gradient (∇f) points along steepest scalar ascent; Divergence (∇·F) measures net outward flux; Curl (∇×F) measures local rotational circulation. Gauss's Divergence Theorem converts a closed surface flux integral into a triple volume integral of ∇·F.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Gradient (∇f) points along steepest scalar ascent; Divergence (∇·F) measures net outward flux; Curl (∇×F) measures local rotational circulation."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Gauss's Divergence Theorem converts a closed surface flux integral into a triple volume integral of ∇·F."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Vector Calculus: Gradient, Divergence, Curl, and Green's / Stokes' / Gauss Theorems directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Gradient (∇f) points along steepest scalar ascent; Divergence (∇·F) measures net outward flux; Curl (∇×F) measures local rotational circulation.",
        "Gauss's Divergence Theorem converts a closed surface flux integral into a triple volume integral of ∇·F."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "numerical-methods-newton-raphson-root-finding-and-simpson-s-integration",
    "title": "Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration",
    "subject": "Engineering Mathematics",
    "keywords": [
      "newton raphson",
      "bisection method",
      "simpsons rule",
      "trapezoidal rule",
      "numerical analysis"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Numerical+Methods:+Newton-Raphson+Root+Finding+and+Simpson's+Integration+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Numerical+Methods:+Newton-Raphson+Root+Finding+and+Simpson's+Integration+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration — Key Exam Summary",
      "bullets": [
        "Newton-Raphson converges quadratically to roots of f(x) = 0 using tangent iterations x_(n+1) = x_n - f(x_n)/f'(x_n).",
        "Simpson's 1/3 Rule approximates definite integrals using quadratic parabolas with O(h⁴) error.",
        "Master the core principle, standard trade-offs, and a concrete example of Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Newton-Raphson converges quadratically to roots of f(x) = 0 using tangent iterations x_(n+1) = x_n - f(x_n)/f'(x_n). Simpson's 1/3 Rule approximates definite integrals using quadratic parabolas with O(h⁴) error.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Newton-Raphson converges quadratically to roots of f(x) = 0 using tangent iterations x_(n+1) = x_n - f(x_n)/f'(x_n)."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Simpson's 1/3 Rule approximates definite integrals using quadratic parabolas with O(h⁴) error."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Numerical Methods: Newton-Raphson Root Finding and Simpson's Integration directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Newton-Raphson converges quadratically to roots of f(x) = 0 using tangent iterations x_(n+1) = x_n - f(x_n)/f'(x_n).",
        "Simpson's 1/3 Rule approximates definite integrals using quadratic parabolas with O(h⁴) error."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "linear-programming-simplex-method-and-convex-optimization-kkt-conditions",
    "title": "Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions)",
    "subject": "Engineering Mathematics",
    "keywords": [
      "linear programming",
      "simplex method",
      "convex optimization",
      "lagrange multipliers",
      "kkt"
    ],
    "difficulty": "advanced",
    "videos": [
      {
        "title": "Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Linear+Programming,+Simplex+Method,+and+Convex+Optimization+(KKT+Conditions)+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Linear+Programming,+Simplex+Method,+and+Convex+Optimization+(KKT+Conditions)+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) — Key Exam Summary",
      "bullets": [
        "Optimizes a linear objective over a convex polyhedron of linear constraints by walking adjacent extreme vertices via the Simplex algorithm.",
        "Lagrange multipliers and KKT conditions generalize constrained optimization to smooth non-linear functions.",
        "Master the core principle, standard trade-offs, and a concrete example of Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions), include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "Optimizes a linear objective over a convex polyhedron of linear constraints by walking adjacent extreme vertices via the Simplex algorithm. Lagrange multipliers and KKT conditions generalize constrained optimization to smooth non-linear functions.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "Optimizes a linear objective over a convex polyhedron of linear constraints by walking adjacent extreme vertices via the Simplex algorithm."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Lagrange multipliers and KKT conditions generalize constrained optimization to smooth non-linear functions."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Linear Programming, Simplex Method, and Convex Optimization (KKT Conditions) directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "Optimizes a linear objective over a convex polyhedron of linear constraints by walking adjacent extreme vertices via the Simplex algorithm.",
        "Lagrange multipliers and KKT conditions generalize constrained optimization to smooth non-linear functions."
      ]
    },
    "source": "seeded"
  },
  {
    "slug": "discrete-mathematics-graph-theory-euler-hamiltonian-paths-and-pigeonhole",
    "title": "Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle",
    "subject": "Engineering Mathematics",
    "keywords": [
      "discrete math",
      "eulerian path",
      "hamiltonian cycle",
      "pigeonhole principle",
      "combinatorics"
    ],
    "difficulty": "beginner",
    "videos": [
      {
        "title": "Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle — Complete Visual Lecture",
        "channel": "Curated Engineering Lectures",
        "duration": "12:30",
        "url": "https://www.youtube.com/results?search_query=Discrete+Mathematics:+Graph+Theory,+Euler/Hamiltonian+Paths,+and+Pigeonhole+Principle+Engineering+Mathematics+explained",
        "relevanceScore": 0.96
      },
      {
        "title": "Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle — Solved Examples & Exam Revision",
        "channel": "NeuraLearn Curated Feed",
        "duration": "10:15",
        "url": "https://www.youtube.com/results?search_query=Discrete+Mathematics:+Graph+Theory,+Euler/Hamiltonian+Paths,+and+Pigeonhole+Principle+tutorial+examples",
        "relevanceScore": 0.92
      }
    ],
    "summary": {
      "headline": "Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle — Key Exam Summary",
      "bullets": [
        "An undirected connected graph has an Eulerian circuit (visits every edge once) if and only if every vertex has an even degree.",
        "Unlike Eulerian paths (O(E) check), deciding whether a Hamiltonian cycle (visits every vertex once) exists is NP-Complete.",
        "Master the core principle, standard trade-offs, and a concrete example of Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle for university exams and technical interviews."
      ],
      "examTip": "Start your answer with a clear definition of Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle, include a labeled diagram or formula, and state one practical engineering application."
    },
    "explanation": {
      "overview": "An undirected connected graph has an Eulerian circuit (visits every edge once) if and only if every vertex has an even degree. Unlike Eulerian paths (O(E) check), deciding whether a Hamiltonian cycle (visits every vertex once) exists is NP-Complete.",
      "steps": [
        {
          "stepNumber": 1,
          "title": "Core Concept & Definition",
          "detail": "An undirected connected graph has an Eulerian circuit (visits every edge once) if and only if every vertex has an even degree."
        },
        {
          "stepNumber": 2,
          "title": "Key Mechanism & Rule",
          "detail": "Unlike Eulerian paths (O(E) check), deciding whether a Hamiltonian cycle (visits every vertex once) exists is NP-Complete."
        },
        {
          "stepNumber": 3,
          "title": "Analysis & Trade-Offs",
          "detail": "Evaluate when Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle performs best in Engineering Mathematics, its complexity or physical constraints, and how edge cases are handled."
        },
        {
          "stepNumber": 4,
          "title": "Practical Engineering Application",
          "detail": "Apply Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle to a standard Engineering Mathematics problem by tracing inputs, governing rules, and expected system behavior."
        }
      ],
      "example": "In Engineering Mathematics, Discrete Mathematics: Graph Theory, Euler/Hamiltonian Paths, and Pigeonhole Principle directly governs how real-world systems balance performance, reliability, and correctness.",
      "keyTakeaways": [
        "An undirected connected graph has an Eulerian circuit (visits every edge once) if and only if every vertex has an even degree.",
        "Unlike Eulerian paths (O(E) check), deciding whether a Hamiltonian cycle (visits every vertex once) exists is NP-Complete."
      ]
    },
    "source": "seeded"
  }
];

module.exports = seedTopics;
