const seedTopics = [
  {
    slug: 'deadlock-operating-systems',
    title: 'Deadlock in Operating Systems',
    subject: 'Operating Systems',
    keywords: ['deadlock', 'os', 'operating system', 'circular wait', 'coffman', 'banker', 'resource allocation', 'starvation', 'mutual exclusion'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'Deadlock Explained with a Real-World Example',
        channel: 'Gate Smashers',
        duration: '11:42',
        url: 'https://www.youtube.com/results?search_query=deadlock+in+operating+system+explained+example',
        relevanceScore: 0.98,
      },
      {
        title: "Banker's Algorithm & Deadlock Avoidance Step-by-Step",
        channel: 'Neso Academy',
        duration: '14:20',
        url: 'https://www.youtube.com/results?search_query=bankers+algorithm+deadlock+avoidance+neso+academy',
        relevanceScore: 0.94,
      },
    ],
    summary: {
      headline: 'Deadlock in 3 Key Points',
      bullets: [
        'Two or more processes block forever because each holds a resource another needs.',
        'Occurs only when all four Coffman conditions hold: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
        'Handled via Prevention (break one condition), Avoidance (Banker’s Algorithm), Detection & Recovery, or Ostrich approach.',
      ],
      examTip: 'Always list all 4 Coffman conditions and draw a Resource Allocation Graph (RAG) cycle for full marks.',
    },
    explanation: {
      overview: 'A deadlock is a permanent blocking state in multitasking operating systems where a set of processes are stuck waiting for resources held by other processes in the same set.',
      steps: [
        {
          stepNumber: 1,
          title: 'Identify Resource Ownership',
          detail: 'Process P1 holds Resource R1 and requests R2, while Process P2 holds Resource R2 and requests R1.',
        },
        {
          stepNumber: 2,
          title: 'Verify the Four Coffman Conditions',
          detail: 'Check Mutual Exclusion (non-shareable resource), Hold & Wait, No Preemption (cannot forcefully take resource), and Circular Wait.',
        },
        {
          stepNumber: 3,
          title: 'Detect with Wait-For / Resource Allocation Graph',
          detail: 'Draw edges from resources to holding processes and from waiting processes to requested resources. A cycle in a single-instance RAG guarantees deadlock.',
        },
        {
          stepNumber: 4,
          title: 'Prevent or Avoid Deadlock',
          detail: 'Enforce strict resource ordering to break circular wait, or use Banker’s Algorithm to keep the system in a safe execution sequence.',
        },
      ],
      example: 'Traffic gridlock at a four-way intersection: each car occupies one lane and waits for the car ahead to move, so nobody can advance.',
      keyTakeaways: [
        'Breaking even one Coffman condition prevents deadlock completely.',
        'Deadlock is different from starvation (indefinite postponement due to scheduling priority).',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'cpu-scheduling-algorithms',
    title: 'CPU Scheduling Algorithms',
    subject: 'Operating Systems',
    keywords: ['cpu scheduling', 'fcfs', 'sjf', 'round robin', 'priority scheduling', 'turnaround time', 'waiting time', 'gantt chart', 'preemptive'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'FCFS, SJF, Priority & Round Robin Scheduling Compared',
        channel: 'Neso Academy',
        duration: '16:10',
        url: 'https://www.youtube.com/results?search_query=cpu+scheduling+algorithms+fcfs+sjf+round+robin',
        relevanceScore: 0.97,
      },
    ],
    summary: {
      headline: 'CPU Scheduling Essentials',
      bullets: [
        'Decides which ready process gets the CPU next to maximize utilization and throughput.',
        'Core algorithms: FCFS (simple, convoy effect), SJF/SRTF (optimal avg wait time), Priority (risk of starvation), and Round Robin (fair time quantum).',
        'Key metrics: Turnaround Time (CT - AT) and Waiting Time (TAT - BT).',
      ],
      examTip: 'Draw a neat Gantt chart first, then compute Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT).',
    },
    explanation: {
      overview: 'CPU scheduling allocates processor time among competing processes in the ready queue so the CPU stays busy and users get responsive performance.',
      steps: [
        { stepNumber: 1, title: 'Separate Preemptive vs Non-Preemptive', detail: 'Non-preemptive runs a process until completion or I/O wait; preemptive can interrupt a running process when a higher-priority job arrives or quantum expires.' },
        { stepNumber: 2, title: 'Construct the Gantt Chart', detail: 'Track arrival times and burst times on a timeline according to the chosen scheduling rule.' },
        { stepNumber: 3, title: 'Compute Scheduling Metrics', detail: 'Calculate Turnaround Time = Completion Time - Arrival Time, and Waiting Time = Turnaround Time - Burst Time.' },
        { stepNumber: 4, title: 'Compare Trade-Offs', detail: 'Use Round Robin for interactive time-sharing systems and aging to cure starvation in priority scheduling.' },
      ],
      example: 'With Round Robin (quantum = 2ms) and three processes of burst 4ms each, each process gets 2ms slices in turn so none waits until another finishes completely.',
      keyTakeaways: [
        'SJF minimizes average waiting time but requires predicting future CPU burst length.',
        'Aging gradually boosts priority of waiting processes to prevent starvation.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'paging-virtual-memory',
    title: 'Paging and Virtual Memory',
    subject: 'Operating Systems',
    keywords: ['paging', 'virtual memory', 'page fault', 'page table', 'tlb', 'thrashing', 'lru', 'demand paging', 'frames'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'Paging, Page Table & TLB Explained Visually',
        channel: 'Gate Smashers',
        duration: '13:28',
        url: 'https://www.youtube.com/results?search_query=paging+virtual+memory+page+table+tlb+explained',
        relevanceScore: 0.96,
      },
    ],
    summary: {
      headline: 'Paging & Virtual Memory at a Glance',
      bullets: [
        'Divides logical memory into fixed-size pages and physical RAM into equal-size frames.',
        'Eliminates external fragmentation and lets programs exceed physical RAM via demand paging.',
        'TLB caches frequent page-to-frame translations to speed up address lookup.',
      ],
      examTip: 'Remember: Logical Address = (Page Number p, Offset d) and Physical Address = (Frame Number f, Offset d).',
    },
    explanation: {
      overview: 'Paging enables non-contiguous memory allocation, while virtual memory loads only active pages into RAM on demand.',
      steps: [
        { stepNumber: 1, title: 'Split Logical Address', detail: 'CPU generates a logical address split into Page Number (p) and Page Offset (d).' },
        { stepNumber: 2, title: 'Check TLB & Page Table', detail: 'The MMU checks the fast TLB cache first; on a miss, it looks up frame number f in the page table.' },
        { stepNumber: 3, title: 'Handle Page Faults', detail: 'If the valid bit is 0, the OS fetches the missing page from disk and uses FIFO, LRU, or Optimal replacement if RAM is full.' },
        { stepNumber: 4, title: 'Watch Out for Thrashing', detail: 'Too many active processes with too few frames cause continuous page faults instead of useful CPU work.' },
      ],
      example: 'A 4 KB page size uses 12 bits for offset; the remaining upper bits index the page table entry.',
      keyTakeaways: [
        'Paging removes external fragmentation but can have minor internal fragmentation in the last page.',
        'Effective Access Time (EAT) depends heavily on TLB hit ratio and page fault rate.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'dbms-normalization',
    title: 'Normalization in DBMS (1NF to BCNF)',
    subject: 'DBMS',
    keywords: ['normalization', 'dbms', '1nf', '2nf', '3nf', 'bcnf', 'functional dependency', 'anomaly', 'redundancy', 'normal forms'],
    difficulty: 'intermediate',
    videos: [
      {
        title: '1NF, 2NF, 3NF and BCNF in One Sitting',
        channel: 'Gate Smashers',
        duration: '14:05',
        url: 'https://www.youtube.com/results?search_query=normalization+in+dbms+1nf+2nf+3nf+bcnf',
        relevanceScore: 0.99,
      },
      {
        title: 'Database Normalization with Practical Tables',
        channel: 'Jenny’s Lectures',
        duration: '12:50',
        url: 'https://www.youtube.com/results?search_query=database+normalization+practical+example+tables',
        relevanceScore: 0.93,
      },
    ],
    summary: {
      headline: 'Normalization in 3 Lines',
      bullets: [
        'Organizes relational tables to remove data redundancy and insertion, update, and deletion anomalies.',
        '1NF = atomic values; 2NF = no partial dependency; 3NF = no transitive dependency; BCNF = every determinant is a super key.',
        'Most real-world schemas target 3NF or BCNF while preserving lossless join.',
      ],
      examTip: 'Write the canonical check for each normal form alongside a quick table decomposition example.',
    },
    explanation: {
      overview: 'Normalization systematically decomposes large unorganized tables into smaller, well-structured relations using functional dependencies.',
      steps: [
        { stepNumber: 1, title: 'Apply 1NF (Atomicity)', detail: 'Remove multi-valued attributes and repeating groups so every cell holds a single atomic value.' },
        { stepNumber: 2, title: 'Apply 2NF (No Partial Dependency)', detail: 'Ensure every non-prime attribute depends on the entire composite primary key, not just part of it.' },
        { stepNumber: 3, title: 'Apply 3NF (No Transitive Dependency)', detail: 'Remove dependencies where a non-key column determines another non-key column (A -> B -> C).' },
        { stepNumber: 4, title: 'Verify BCNF', detail: 'For every non-trivial functional dependency X -> Y, ensure X is a super key of the relation.' },
      ],
      example: 'Splitting StudentCourse(StudentID, CourseID, StudentName, Instructor) into Students(StudentID, StudentName), Courses(CourseID, Instructor), and Enrollments(StudentID, CourseID).',
      keyTakeaways: [
        'Every BCNF schema is in 3NF, but not every 3NF schema is in BCNF.',
        'Over-normalizing can require extra JOINs, which is why analytics systems occasionally denormalize.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'dbms-acid-transactions',
    title: 'ACID Properties & Transactions in DBMS',
    subject: 'DBMS',
    keywords: ['acid', 'transaction', 'atomicity', 'consistency', 'isolation', 'durability', 'concurrency', 'serializability', 'dbms', 'lock'],
    difficulty: 'beginner',
    videos: [
      {
        title: 'ACID Properties in DBMS with Bank Transfer Example',
        channel: 'Gate Smashers',
        duration: '10:15',
        url: 'https://www.youtube.com/results?search_query=acid+properties+in+dbms+explained+bank+example',
        relevanceScore: 0.97,
      },
    ],
    summary: {
      headline: 'ACID Properties Simplified',
      bullets: [
        'Atomicity: All operations in a transaction succeed together or roll back completely.',
        'Consistency: Every committed transaction moves the database from one valid state to another.',
        'Isolation & Durability: Concurrent transactions do not corrupt each other, and committed changes survive crashes.',
      ],
      examTip: 'Always use the classic ₹500 bank transfer from Account A to Account B to illustrate all four properties.',
    },
    explanation: {
      overview: 'A database transaction is a single logical unit of work. ACID guarantees reliability even under concurrent access and power failures.',
      steps: [
        { stepNumber: 1, title: 'Atomicity (All-or-Nothing)', detail: 'Managed by the Transaction Management component using undo logs so partial writes never persist.' },
        { stepNumber: 2, title: 'Consistency (Integrity Rules)', detail: 'Constraints, foreign keys, and total balances remain valid before and after execution.' },
        { stepNumber: 3, title: 'Isolation (Concurrency Control)', detail: 'Two-Phase Locking (2PL) or MVCC prevents dirty reads, phantom reads, and lost updates.' },
        { stepNumber: 4, title: 'Durability (Crash Recovery)', detail: 'Write-Ahead Logging (WAL) flushes commit records to non-volatile disk before confirming success.' },
      ],
      example: 'Transferring ₹500 from Account A to B deducts A and credits B; if the server crashes midway, Atomicity rolls back the deduction.',
      keyTakeaways: [
        'Isolation levels (Read Uncommitted -> Serializable) trade strictness for higher concurrency.',
        'Redo and Undo logs enforce Durability and Atomicity during recovery.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'dbms-indexing-b-plus-trees',
    title: 'Indexing and B+ Trees in DBMS',
    subject: 'DBMS',
    keywords: ['indexing', 'b+ tree', 'b tree', 'index', 'database index', 'query optimization', 'primary index', 'clustered index'],
    difficulty: 'advanced',
    videos: [
      {
        title: 'Why Databases Use B+ Trees Instead of Binary Trees',
        channel: 'Abdul Bari',
        duration: '15:30',
        url: 'https://www.youtube.com/results?search_query=b+plus+tree+indexing+dbms+abdul+bari',
        relevanceScore: 0.96,
      },
    ],
    summary: {
      headline: 'Why B+ Trees Power Databases',
      bullets: [
        'Indexes speed up SELECT queries from O(n) table scans to O(log n) disk lookups.',
        'B+ Trees store keys in internal nodes and all data pointers in linked leaf nodes for blazing-fast range queries.',
        'High branching factor keeps tree height tiny (typically 3-4 disk reads for millions of rows).',
      ],
      examTip: 'Highlight the linked list across leaf nodes—that is the #1 advantage of B+ Trees over B Trees for range queries.',
    },
    explanation: {
      overview: 'Disk I/O is orders of magnitude slower than RAM. B+ Trees align node size with disk blocks to minimize disk page reads.',
      steps: [
        { stepNumber: 1, title: 'Understand Index Structure', detail: 'An index maps search-key values to physical record pointers, similar to a book index.' },
        { stepNumber: 2, title: 'Compare B Tree vs B+ Tree', detail: 'In a B+ Tree, internal nodes store only routing keys so more keys fit per disk block, reducing height.' },
        { stepNumber: 3, title: 'Trace a Range Query', detail: 'Traverse root to the first matching leaf, then follow sequential leaf pointers without re-traversing the tree.' },
        { stepNumber: 4, title: 'Balance Read vs Write Cost', detail: 'Indexes accelerate reads dramatically but add small overhead to INSERT, UPDATE, and DELETE operations.' },
      ],
      example: 'Querying SELECT * FROM orders WHERE date BETWEEN "2026-01-01" AND "2026-01-31" scans contiguous B+ Tree leaf blocks.',
      keyTakeaways: [
        'All leaves in a B+ Tree remain at the exact same depth (self-balancing).',
        'MongoDB WiredTiger uses B-Trees internally for secondary indexes.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'binary-search-trees-avl',
    title: 'Binary Search Trees (BST) & AVL Trees',
    subject: 'Data Structures',
    keywords: ['bst', 'binary search tree', 'avl', 'tree', 'rotation', 'balance factor', 'inorder', 'data structures', 'dsa'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'BST & AVL Tree Rotations (LL, RR, LR, RL) Made Easy',
        channel: 'Abdul Bari',
        duration: '18:22',
        url: 'https://www.youtube.com/results?search_query=avl+tree+rotations+abdul+bari+bst',
        relevanceScore: 0.98,
      },
    ],
    summary: {
      headline: 'BST & AVL Core Idea',
      bullets: [
        'BST invariant: Left subtree keys < Node key < Right subtree keys; inorder traversal yields sorted order.',
        'Unbalanced BSTs degrade to O(n) like a linked list on sorted inserts.',
        'AVL trees enforce Balance Factor ∈ {-1, 0, +1} using LL, RR, LR, and RL rotations for guaranteed O(log n) ops.',
      ],
      examTip: 'Always compute Balance Factor = height(left) - height(right) after every insertion.',
    },
    explanation: {
      overview: 'Binary Search Trees enable fast dynamic searching, while AVL trees automatically rebalance after updates to keep height logarithmic.',
      steps: [
        { stepNumber: 1, title: 'BST Search & Insert', detail: 'Compare target with root; branch left if smaller, right if larger until found or reaching a null leaf.' },
        { stepNumber: 2, title: 'Compute Balance Factor', detail: 'Walk back up ancestors and calculate BF = height(left) - height(right).' },
        { stepNumber: 3, title: 'Apply Rotation if |BF| > 1', detail: 'Single Right (LL), Single Left (RR), Left-Right (LR), or Right-Left (RL) restores balance in O(1) pointer updates.' },
        { stepNumber: 4, title: 'Verify Complexity', detail: 'Search, insert, and delete all remain strictly O(log n) in the worst case.' },
      ],
      example: 'Inserting 10, 20, 30 into an AVL tree creates an RR imbalance at 10; a single left rotation makes 20 the balanced root.',
      keyTakeaways: [
        'Inorder traversal of any BST outputs keys in ascending sorted order.',
        'AVL trees are stricter than Red-Black trees: slightly faster lookups, slightly more rotations on writes.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'graph-traversal-bfs-dfs',
    title: 'Graph Traversal: BFS and DFS',
    subject: 'Data Structures',
    keywords: ['bfs', 'dfs', 'graph', 'traversal', 'breadth first search', 'depth first search', 'queue', 'stack', 'shortest path'],
    difficulty: 'beginner',
    videos: [
      {
        title: 'BFS vs DFS Graph Traversal Explained Visually',
        channel: 'Abdul Bari',
        duration: '12:40',
        url: 'https://www.youtube.com/results?search_query=bfs+dfs+graph+traversal+explained',
        relevanceScore: 0.97,
      },
    ],
    summary: {
      headline: 'BFS vs DFS in 3 Points',
      bullets: [
        'BFS explores level by level using a Queue; guarantees shortest path in unweighted graphs.',
        'DFS plunges deep down one branch before backtracking using a Stack or recursion.',
        'Both run in O(V + E) time with an adjacency list and require a visited set to avoid infinite cycles.',
      ],
      examTip: 'Mention O(V + E) complexity and one classic application for each (BFS: shortest unweighted path; DFS: cycle detection & topological sort).',
    },
    explanation: {
      overview: 'Breadth-First Search and Depth-First Search are the two foundational strategies for visiting all reachable vertices in a graph.',
      steps: [
        { stepNumber: 1, title: 'Represent the Graph', detail: 'Use an adjacency list (space O(V + E)) and initialize a boolean visited array.' },
        { stepNumber: 2, title: 'Execute BFS (Queue)', detail: 'Enqueue start node, mark visited; repeatedly dequeue a node and enqueue all unvisited neighbors.' },
        { stepNumber: 3, title: 'Execute DFS (Stack / Recursion)', detail: 'Visit current node, then recursively visit each unvisited neighbor before backtracking.' },
        { stepNumber: 4, title: 'Choose the Right Traversal', detail: 'Pick BFS for minimum hops/levels; pick DFS for path existence, connected components, and DAG topological sorting.' },
      ],
      example: 'Finding degrees of separation between two people on LinkedIn uses BFS because each edge is one hop.',
      keyTakeaways: [
        'Always mark nodes visited upon enqueueing in BFS to prevent duplicate queue entries.',
        'For adjacency matrix representation, time complexity becomes O(V²).',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'dynamic-programming',
    title: 'Dynamic Programming (Memoization & Tabulation)',
    subject: 'Data Structures',
    keywords: ['dynamic programming', 'dp', 'memoization', 'tabulation', 'knapsack', 'lcs', 'fibonacci', 'overlapping subproblems', 'optimal substructure'],
    difficulty: 'advanced',
    videos: [
      {
        title: 'Dynamic Programming Fundamentals: Memoization vs Tabulation',
        channel: 'Striver (take U forward)',
        duration: '19:15',
        url: 'https://www.youtube.com/results?search_query=dynamic+programming+memoization+tabulation+explained',
        relevanceScore: 0.98,
      },
    ],
    summary: {
      headline: 'Dynamic Programming Essentials',
      bullets: [
        'Solves complex problems by breaking them into overlapping subproblems and caching results.',
        'Requires two properties: Optimal Substructure and Overlapping Subproblems.',
        'Two implementation styles: Top-Down (Recursion + Memoization) and Bottom-Up (Iterative Tabulation).',
      ],
      examTip: 'Define your DP state clearly (e.g., dp[i][w]) and write the recurrence relation + base case before coding.',
    },
    explanation: {
      overview: 'Dynamic Programming eliminates exponential redundant recursion by remembering answers to subproblems already solved.',
      steps: [
        { stepNumber: 1, title: 'Identify the Recurrence', detail: 'Express the problem answer in terms of smaller subproblems (e.g., F(n) = F(n-1) + F(n-2)).' },
        { stepNumber: 2, title: 'Verify Overlapping Subproblems', detail: 'Draw the recursion tree—if the same state repeats multiple times, DP applies.' },
        { stepNumber: 3, title: 'Apply Memoization or Tabulation', detail: 'Store computed states in a hash map or 1D/2D table so each state evaluates only once.' },
        { stepNumber: 4, title: 'Optimize Space', detail: 'Often a 2D DP table only needs the previous row, cutting memory from O(n·m) to O(m).' },
      ],
      example: '0/1 Knapsack drops from O(2^n) brute force to O(n·W) with a 2D DP table tracking item index and remaining capacity.',
      keyTakeaways: [
        'Divide & Conquer splits into independent subproblems; DP handles overlapping subproblems.',
        'Start by writing the plain recursive relation, then memoize, then tabulate.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'osi-tcp-ip-model',
    title: 'OSI Model and TCP/IP Architecture',
    subject: 'Computer Networks',
    keywords: ['osi', 'tcp/ip', 'layers', 'computer networks', 'networking', 'data link', 'network layer', 'transport layer', 'application layer'],
    difficulty: 'beginner',
    videos: [
      {
        title: 'OSI 7 Layers & TCP/IP Model Explained Clearly',
        channel: 'PowerCert Animated Videos',
        duration: '13:05',
        url: 'https://www.youtube.com/results?search_query=osi+model+7+layers+tcp+ip+explained',
        relevanceScore: 0.97,
      },
    ],
    summary: {
      headline: 'OSI 7 Layers Simplified',
      bullets: [
        'Standardizes network communication into 7 modular layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.',
        'Encapsulation adds headers top-down (Data -> Segment -> Packet -> Frame -> Bits) at the sender.',
        'TCP/IP condenses these into 4 practical layers used by the modern Internet.',
      ],
      examTip: 'Use the mnemonic "Please Do Not Throw Sausage Pizza Away" (Physical -> Application) and list PDU names for each layer.',
    },
    explanation: {
      overview: 'Layered networking separates physical transmission from logical routing and application protocols so each layer can evolve independently.',
      steps: [
        { stepNumber: 1, title: 'Application / Presentation / Session (L7-L5)', detail: 'Handles user protocols (HTTP, DNS, SMTP), encryption (TLS), and session state.' },
        { stepNumber: 2, title: 'Transport Layer (L4)', detail: 'Provides end-to-end delivery via TCP (reliable, ordered) or UDP (fast, connectionless) using port numbers.' },
        { stepNumber: 3, title: 'Network Layer (L3)', detail: 'Routes IP packets across multiple networks using logical IP addresses (routers operate here).' },
        { stepNumber: 4, title: 'Data Link & Physical Layers (L2-L1)', detail: 'Frames data with MAC addresses (switches) and transmits raw bits over copper, fiber, or Wi-Fi.' },
      ],
      example: 'Opening a website sends HTTP (L7) over TCP port 443 (L4) inside IP packets (L3) carried by Ethernet/Wi-Fi frames (L2).',
      keyTakeaways: [
        'Switches operate at Layer 2 (MAC); Routers operate at Layer 3 (IP).',
        'Decapsulation strips headers bottom-up at the receiver.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'tcp-handshake-congestion-control',
    title: 'TCP 3-Way Handshake & Congestion Control',
    subject: 'Computer Networks',
    keywords: ['tcp', '3-way handshake', 'syn', 'ack', 'congestion control', 'flow control', 'sliding window', 'udp', 'slow start'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'TCP 3-Way Handshake, Flow Control & Congestion Control',
        channel: 'Gate Smashers',
        duration: '12:18',
        url: 'https://www.youtube.com/results?search_query=tcp+3+way+handshake+congestion+control+explained',
        relevanceScore: 0.96,
      },
    ],
    summary: {
      headline: 'TCP Reliability in 3 Bullets',
      bullets: [
        '3-Way Handshake (SYN -> SYN-ACK -> ACK) synchronizes sequence numbers before data transfer.',
        'Flow control prevents overwhelming the receiver using rwnd; Congestion control protects the network using cwnd.',
        'Congestion phases: Slow Start (exponential growth), Congestion Avoidance (linear AIMD), and Fast Retransmit/Recovery.',
      ],
      examTip: 'Draw the time-sequence diagram for SYN, SYN-ACK, ACK along with sequence and acknowledgment numbers.',
    },
    explanation: {
      overview: 'TCP turns an unreliable IP packet network into an ordered, error-checked byte stream between two endpoints.',
      steps: [
        { stepNumber: 1, title: 'SYN (Client -> Server)', detail: 'Client picks an initial sequence number (ISN) and sends a SYN segment to open a connection.' },
        { stepNumber: 2, title: 'SYN-ACK (Server -> Client)', detail: 'Server acknowledges client ISN + 1 and sends its own ISN.' },
        { stepNumber: 3, title: 'ACK (Client -> Server)', detail: 'Client acknowledges server ISN + 1; the full-duplex connection is now ESTABLISHED.' },
        { stepNumber: 4, title: 'Manage Congestion Window (cwnd)', detail: 'Start at 1 MSS, double every RTT until ssthresh (Slow Start), then increase by 1 MSS per RTT; halve threshold on packet loss.' },
      ],
      example: 'When your browser connects to 141.94.175.194:5000, TCP completes SYN / SYN-ACK / ACK before sending the HTTP request.',
      keyTakeaways: [
        'TCP termination uses a 4-way FIN/ACK teardown.',
        'Effective send window = min(cwnd, rwnd).',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'gradient-descent-machine-learning',
    title: 'Gradient Descent in Machine Learning',
    subject: 'Machine Learning',
    keywords: ['gradient descent', 'machine learning', 'ml', 'learning rate', 'loss function', 'sgd', 'adam', 'optimization', 'cost function'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'Gradient Descent, Step-by-Step',
        channel: 'StatQuest with Josh Starmer',
        duration: '16:12',
        url: 'https://www.youtube.com/results?search_query=gradient+descent+step+by+step+statquest',
        relevanceScore: 0.99,
      },
    ],
    summary: {
      headline: 'Gradient Descent in 3 Points',
      bullets: [
        'Iteratively updates model weights in the opposite direction of the loss gradient to minimize error.',
        'Update rule: w = w - α · ∇L(w), where α is the learning rate.',
        'Variants include Batch GD (stable, slow), Stochastic GD (fast, noisy), and Mini-Batch GD (industry standard).',
      ],
      examTip: 'Sketch the bowl-shaped convex loss curve and show what happens when learning rate α is too small vs too large.',
    },
    explanation: {
      overview: 'Gradient Descent is the core optimization algorithm behind training linear models, logistic regression, and deep neural networks.',
      steps: [
        { stepNumber: 1, title: 'Initialize Parameters', detail: 'Start with small random weights w and define a differentiable loss function L(w) such as MSE or Cross-Entropy.' },
        { stepNumber: 2, title: 'Compute the Gradient', detail: 'Take partial derivatives ∂L/∂w to find the direction of steepest ascent on the loss surface.' },
        { stepNumber: 3, title: 'Step Downhill', detail: 'Update w ← w - α(∂L/∂w). Choose α carefully so steps converge smoothly without overshooting.' },
        { stepNumber: 4, title: 'Iterate Until Convergence', detail: 'Repeat across mini-batches and epochs until loss stops decreasing significantly.' },
      ],
      example: 'Imagine descending a foggy mountain by feeling the slope under your feet and stepping downhill proportional to steepness.',
      keyTakeaways: [
        'Feature scaling (standardization) makes gradient descent converge much faster.',
        'Modern optimizers like Adam adapt the learning rate per parameter using momentum.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'neural-networks-backpropagation',
    title: 'Neural Networks & Backpropagation',
    subject: 'Machine Learning',
    keywords: ['neural network', 'backpropagation', 'deep learning', 'activation function', 'relu', 'chain rule', 'perceptron', 'weights', 'ai'],
    difficulty: 'advanced',
    videos: [
      {
        title: 'What Is Backpropagation Really Doing?',
        channel: '3Blue1Brown',
        duration: '13:54',
        url: 'https://www.youtube.com/results?search_query=backpropagation+3blue1brown+neural+networks',
        relevanceScore: 0.99,
      },
    ],
    summary: {
      headline: 'Backpropagation at a Glance',
      bullets: [
        'Forward pass computes layer-by-layer activations z = Wx + b and a = σ(z) to produce a prediction.',
        'Backpropagation applies the calculus chain rule backward from the loss to compute every weight gradient efficiently.',
        'Non-linear activations (ReLU, Sigmoid, GELU) allow multi-layer networks to learn complex patterns.',
      ],
      examTip: 'Clearly write the forward pass equations, the loss function, and the chain rule ∂L/∂W = (∂L/∂a)(∂a/∂z)(∂z/∂W).',
    },
    explanation: {
      overview: 'Backpropagation is the algorithm that assigns credit or blame to every weight inside a multi-layer neural network.',
      steps: [
        { stepNumber: 1, title: 'Forward Propagation', detail: 'Pass input vector x through hidden layers applying linear transforms and non-linear activations to get prediction ŷ.' },
        { stepNumber: 2, title: 'Evaluate Loss', detail: 'Measure prediction error L(y, ŷ) between ground truth and output.' },
        { stepNumber: 3, title: 'Backward Pass (Chain Rule)', detail: 'Propagate error gradients from the output layer back to earlier layers, reusing intermediate derivatives.' },
        { stepNumber: 4, title: 'Update Weights', detail: 'Adjust weights and biases using Gradient Descent or Adam.' },
      ],
      example: 'In image classification, if a cat is misclassified as a dog, backpropagation slightly nudges weights across all layers to increase the cat score next time.',
      keyTakeaways: [
        'ReLU helps mitigate vanishing gradients compared to Sigmoid in deep networks.',
        'Without non-linear activations, stacking layers collapses into a single linear transformation.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'overfitting-vs-underfitting',
    title: 'Overfitting vs Underfitting (Bias-Variance Tradeoff)',
    subject: 'Machine Learning',
    keywords: ['overfitting', 'underfitting', 'bias variance', 'regularization', 'l1', 'l2', 'dropout', 'cross validation', 'generalization'],
    difficulty: 'beginner',
    videos: [
      {
        title: 'Bias and Variance Clearly Explained',
        channel: 'StatQuest with Josh Starmer',
        duration: '6:35',
        url: 'https://www.youtube.com/results?search_query=overfitting+underfitting+bias+variance+statquest',
        relevanceScore: 0.96,
      },
    ],
    summary: {
      headline: 'Bias-Variance Tradeoff in 3 Lines',
      bullets: [
        'Underfitting (High Bias): Model is too simple and performs poorly on both training and test data.',
        'Overfitting (High Variance): Model memorizes training noise and fails to generalize to unseen data.',
        'Fix overfitting with more data, L1/L2 regularization, dropout, early stopping, or cross-validation.',
      ],
      examTip: 'Draw the U-shaped Validation Error curve vs Model Complexity alongside monotonically decreasing Training Error.',
    },
    explanation: {
      overview: 'Machine learning aims for strong generalization on unseen data, balancing model simplicity against flexibility.',
      steps: [
        { stepNumber: 1, title: 'Diagnose Using Train vs Val Loss', detail: 'High train & val error means underfitting; low train error with high val error signals overfitting.' },
        { stepNumber: 2, title: 'Fix Underfitting', detail: 'Increase model capacity, engineer richer features, or train longer with less regularization.' },
        { stepNumber: 3, title: 'Fix Overfitting', detail: 'Add L2 weight decay, dropout, data augmentation, or collect more training examples.' },
        { stepNumber: 4, title: 'Validate with k-Fold CV', detail: 'Use k-fold cross-validation to tune hyperparameters without leaking the test set.' },
      ],
      example: 'Fitting a degree-15 polynomial to 16 noisy data points passes through every dot perfectly yet predicts wildly wrong values in between.',
      keyTakeaways: [
        'Total Error = Bias² + Variance + Irreducible Noise.',
        'Always hold out an untouched test set for final evaluation.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'bernoullis-equation',
    title: "Bernoulli's Equation",
    subject: 'Thermodynamics',
    keywords: ['bernoulli', 'fluid mechanics', 'thermodynamics', 'streamline', 'pressure', 'kinetic energy', 'venturi', 'conservation of energy'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'Bernoulli’s Equation Derived from Energy Conservation',
        channel: 'Khan Academy',
        duration: '9:18',
        url: 'https://www.youtube.com/results?search_query=bernoullis+equation+derivation+energy+conservation',
        relevanceScore: 0.97,
      },
    ],
    summary: {
      headline: "Bernoulli's Principle in 3 Points",
      bullets: [
        'Total mechanical energy per unit volume stays constant along a streamline: P + ½ρv² + ρgh = constant.',
        'Where fluid speed increases, static pressure drops (and vice versa).',
        'Assumes steady, incompressible, inviscid (frictionless) flow along a single streamline.',
      ],
      examTip: 'State all 4 assumptions clearly before applying the work-energy theorem in derivations.',
    },
    explanation: {
      overview: "Bernoulli's equation applies the conservation of mechanical energy to a moving fluid element along a streamline.",
      steps: [
        { stepNumber: 1, title: 'Apply Work-Energy Theorem', detail: 'Set net work done by pressure forces (P1 - P2)ΔV equal to change in kinetic + potential energy.' },
        { stepNumber: 2, title: 'Write Energy Changes', detail: 'ΔKE = ½m(v2² - v1²) and ΔPE = mg(h2 - h1), where mass m = ρΔV.' },
        { stepNumber: 3, title: 'Divide by Volume ΔV', detail: 'Simplify to P1 - P2 = ½ρ(v2² - v1²) + ρg(h2 - h1).' },
        { stepNumber: 4, title: 'Collect Terms', detail: 'Rearrange into P1 + ½ρv1² + ρgh1 = P2 + ½ρv2² + ρgh2 = constant.' },
      ],
      example: 'In a Venturi meter, fluid speeds up through the narrow throat so pressure drops, letting engineers measure flow rate from the pressure difference.',
      keyTakeaways: [
        'Directly connects continuity equation (A1v1 = A2v2) with pressure variation.',
        'Real pipes add a head-loss term to account for viscous friction.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'laws-of-thermodynamics',
    title: 'Laws of Thermodynamics',
    subject: 'Thermodynamics',
    keywords: ['thermodynamics', 'entropy', 'enthalpy', 'first law', 'second law', 'carnot', 'heat engine', 'zeroth law'],
    difficulty: 'beginner',
    videos: [
      {
        title: 'Zeroth, First, Second & Third Laws of Thermodynamics',
        channel: 'The Organic Chemistry Tutor',
        duration: '14:40',
        url: 'https://www.youtube.com/results?search_query=laws+of+thermodynamics+explained+clearly',
        relevanceScore: 0.96,
      },
    ],
    summary: {
      headline: 'The 4 Laws in Short',
      bullets: [
        'Zeroth Law defines thermal equilibrium and temperature measurement.',
        'First Law (ΔU = Q - W) states conservation of energy between heat, work, and internal energy.',
        'Second Law introduces entropy (ΔS_universe ≥ 0) and caps heat engine efficiency at Carnot limit η = 1 - Tc/Th.',
      ],
      examTip: 'Double-check sign conventions for work done BY the system (+W) vs ON the system (-W).',
    },
    explanation: {
      overview: 'Thermodynamics governs how heat transforms into mechanical work and dictates the natural direction of physical processes.',
      steps: [
        { stepNumber: 1, title: 'Zeroth Law (Temperature)', detail: 'If A is in thermal equilibrium with C and B with C, then A and B share the same temperature.' },
        { stepNumber: 2, title: 'First Law (Energy Balance)', detail: 'Heat added to a system increases internal energy or performs external work: Q = ΔU + W.' },
        { stepNumber: 3, title: 'Second Law (Entropy & Direction)', detail: 'Heat flows spontaneously from hot to cold; no cyclic engine converts 100% of heat into work.' },
        { stepNumber: 4, title: 'Third Law (Absolute Zero)', detail: 'As temperature approaches 0 K, the entropy of a perfect crystal approaches zero.' },
      ],
      example: 'A car engine absorbs heat from burning fuel, converts part into piston work, and must reject waste heat to the radiator per the Second Law.',
      keyTakeaways: [
        'Carnot cycle gives the theoretical maximum efficiency between two temperature reservoirs.',
        'Entropy measures energy dispersal / number of accessible microstates.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'fourier-transform',
    title: 'Fourier Transform in Signals & Systems',
    subject: 'Signals and Systems',
    keywords: ['fourier', 'fourier transform', 'fft', 'dft', 'frequency domain', 'signals', 'spectrum', 'laplace', 'sampling'],
    difficulty: 'advanced',
    videos: [
      {
        title: 'But What Is the Fourier Transform? A Visual Introduction',
        channel: '3Blue1Brown',
        duration: '20:56',
        url: 'https://www.youtube.com/results?search_query=fourier+transform+3blue1brown+visual',
        relevanceScore: 0.99,
      },
    ],
    summary: {
      headline: 'Fourier Transform Explained',
      bullets: [
        'Decomposes any time-domain signal x(t) into its constituent sinusoidal frequencies X(ω).',
        'Convolution in the time domain becomes simple multiplication in the frequency domain.',
        'Fast Fourier Transform (FFT) computes the Discrete Fourier Transform in O(N log N) instead of O(N²).',
      ],
      examTip: 'Memorize Linearity, Time-Shifting, Scaling, and Convolution properties—they solve 80% of exam numericals.',
    },
    explanation: {
      overview: 'The Fourier Transform switches perspective from "how a signal changes over time" to "which frequencies make up the signal".',
      steps: [
        { stepNumber: 1, title: 'Write the Analysis Integral', detail: 'X(ω) = ∫ x(t) · e^(-jωt) dt from -∞ to +∞ measures correlation with each frequency ω.' },
        { stepNumber: 2, title: 'Inspect Magnitude & Phase Spectra', detail: '|X(ω)| shows how strong each frequency component is; ∠X(ω) captures timing shifts.' },
        { stepNumber: 3, title: 'Use Convolution Property', detail: 'Filter a signal by multiplying X(ω)·H(ω) in frequency space, then take the Inverse Fourier Transform.' },
        { stepNumber: 4, title: 'Apply Digitally via FFT', detail: 'Sample above the Nyquist rate (fs ≥ 2·fmax) and run FFT for audio, radar, and image processing.' },
      ],
      example: 'Unmixing a musical chord into individual piano notes is literally what a Fourier spectrum displays.',
      keyTakeaways: [
        'Narrow pulses in time spread wide in frequency (time-frequency uncertainty).',
        'Laplace transform generalizes Fourier transform to handle unstable/growing signals.',
      ],
    },
    source: 'seeded',
  },
  {
    slug: 'eigenvalues-and-eigenvectors',
    title: 'Eigenvalues and Eigenvectors',
    subject: 'Engineering Mathematics',
    keywords: ['eigenvalue', 'eigenvector', 'linear algebra', 'matrix', 'determinant', 'characteristic equation', 'pca', 'diagonalization', 'math'],
    difficulty: 'intermediate',
    videos: [
      {
        title: 'Eigenvectors and Eigenvalues Visually Explained',
        channel: '3Blue1Brown',
        duration: '17:15',
        url: 'https://www.youtube.com/results?search_query=eigenvalues+eigenvectors+3blue1brown',
        relevanceScore: 0.99,
      },
    ],
    summary: {
      headline: 'Eigenvalues & Eigenvectors in 3 Lines',
      bullets: [
        'An eigenvector v of matrix A keeps its direction under transformation A, only scaling by eigenvalue λ: Av = λv.',
        'Find λ by solving the characteristic equation det(A - λI) = 0.',
        'Essential for PCA dimensionality reduction, PageRank, vibration modes, and matrix diagonalization.',
      ],
      examTip: 'Quick sanity check: Sum of eigenvalues = Trace(A), and Product of eigenvalues = det(A).',
    },
    explanation: {
      overview: 'When a linear transformation stretches, rotates, or shears space, eigenvectors are the special axes that stay on their own span.',
      steps: [
        { stepNumber: 1, title: 'Set Up Characteristic Equation', detail: 'Rewrite Av = λv as (A - λI)v = 0. Non-zero solutions require det(A - λI) = 0.' },
        { stepNumber: 2, title: 'Solve for Eigenvalues λ', detail: 'Expand the determinant into a polynomial in λ and find its roots.' },
        { stepNumber: 3, title: 'Solve for Each Eigenvector v', detail: 'Plug each λ back into (A - λI)v = 0 and solve the homogeneous system for non-zero basis vectors.' },
        { stepNumber: 4, title: 'Verify with Trace & Determinant', detail: 'Confirm Σλi = trace(A) and Πλi = det(A) to catch arithmetic errors immediately.' },
      ],
      example: 'For A = [[4, 0], [0, 2]], basis vectors [1, 0] and [0, 1] simply stretch by 4 and 2—so λ = 4 and λ = 2.',
      keyTakeaways: [
        'Symmetric real matrices always have real eigenvalues and orthogonal eigenvectors.',
        'In Machine Learning, PCA chooses the eigenvectors of the covariance matrix with the largest eigenvalues.',
      ],
    },
    source: 'seeded',
  },
];

module.exports = seedTopics;
