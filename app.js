const components = {
  pc: {
    label: "Program Counter",
    description: "The Program Counter stores the memory address of the next instruction the processor should fetch.",
    example: "At the start of the program, the Program Counter contains 0x000, so the processor fetches LOAD R1, MEM[100]."
  },
  ir: {
    label: "Instruction Register",
    description: "The Instruction Register holds the instruction currently being decoded or executed.",
    example: "After the first fetch, the Instruction Register holds LOAD R1, MEM[100] while the control unit decodes it."
  },
  mar: {
    label: "Memory Address Register",
    description: "The Memory Address Register holds the memory address that the processor is reading from or writing to.",
    example: "When loading from memory address 100, the Memory Address Register is set to 0x100 before memory is read."
  },
  mdr: {
    label: "Memory Data Register",
    description: "The Memory Data Register temporarily holds data moving between the processor and main memory.",
    example: "When memory address 100 is read, the Memory Data Register holds the value 10 before it is copied into Register 1."
  },
  alu: {
    label: "Arithmetic Logic Unit",
    description: "The Arithmetic and Logic Unit performs arithmetic and logical operations using values from registers.",
    example: "During ADD R3, R1, R2, the Arithmetic and Logic Unit computes 10 + 20 and places 30 into Register 3."
  },
  registers: {
    label: "General Registers",
    description: "Registers are very fast processor storage locations used for operands and intermediate results.",
    example: "Register 1 and Register 2 hold the loaded values, and Register 3 holds the result before it is stored in memory."
  },
  memory: {
    label: "Main Memory",
    description: "Main memory stores both program instructions and the data those instructions operate on.",
    example: "Addresses 0x000-0x004 hold instructions, while 0x100-0x102 hold data values."
  },
  controlUnit: {
    label: "Control Unit",
    description: "The control unit coordinates the fetch-decode-execute cycle by sending timing and control signals.",
    example: "It tells memory to read, advances the Program Counter, decodes the instruction operation, and routes data to the right place."
  },
  addressBus: {
    label: "Address Bus",
    description: "The address bus carries the address of the memory location being accessed.",
    example: "When the processor reads memory address 101, the address bus carries 0x101 from the processor to memory."
  },
  dataBus: {
    label: "Data Bus",
    description: "The data bus carries actual instruction bits or data values between the processor and memory.",
    example: "The value 20 travels from memory to the Memory Data Register on the data bus during the second load instruction."
  },
  controlBus: {
    label: "Control Bus",
    description: "The control bus carries signals such as read, write, and stop.",
    example: "During the store instruction, the control bus carries a write signal."
  }
};

const program = [
  {
    address: "0x000",
    text: "LOAD R1, MEM[100]",
    plainText: "Load the value at memory address 100 into Register 1",
    op: "load",
    target: "R1",
    mem: "0x100"
  },
  {
    address: "0x001",
    text: "LOAD R2, MEM[101]",
    plainText: "Load the value at memory address 101 into Register 2",
    op: "load",
    target: "R2",
    mem: "0x101"
  },
  {
    address: "0x002",
    text: "ADD R3, R1, R2",
    plainText: "Add Register 1 and Register 2, then put the result in Register 3",
    op: "add",
    target: "R3"
  },
  {
    address: "0x003",
    text: "STORE R3, MEM[102]",
    plainText: "Store the value from Register 3 into memory address 102",
    op: "store",
    source: "R3",
    mem: "0x102"
  },
  { address: "0x004", text: "HALT", plainText: "Stop the program", op: "halt" }
];

const memory = {
  "0x000": "LOAD R1, MEM[100]",
  "0x001": "LOAD R2, MEM[101]",
  "0x002": "ADD R3, R1, R2",
  "0x003": "STORE R3, MEM[102]",
  "0x004": "HALT",
  "0x100": 10,
  "0x101": 20,
  "0x102": "-"
};

const questions = [
  {
    prompt: "Which component stores the address of the next instruction?",
    answer: "pc",
    hint: "It changes from 0x000 to 0x001 after the first instruction is fetched."
  },
  {
    prompt: "Which register holds the instruction currently being decoded?",
    answer: "ir",
    hint: "It contains instruction text such as the first load instruction."
  },
  {
    prompt: "Which component performs the addition instruction?",
    answer: "alu",
    hint: "It is responsible for arithmetic and logic."
  },
  {
    prompt: "Which bus carries read and write control signals?",
    answer: "controlBus",
    hint: "It does not carry addresses or data values."
  },
  {
    prompt: "Which register holds the memory address during a load or store?",
    answer: "mar",
    hint: "Its name contains the words Memory Address."
  },
  {
    prompt: "Where are both instructions and data stored in a von Neumann machine?",
    answer: "memory",
    hint: "This shared storage is part of the von Neumann bottleneck."
  }
];

const schedulerComponents = {
  newState: {
    label: "New State",
    description: "The New State is where a process exists while it is being created but has not yet been admitted to compete for the processor.",
    example: "A program that has just been launched begins here before the operating system places it in the Ready Queue."
  },
  readyState: {
    label: "Ready Queue",
    description: "The Ready Queue holds processes that are prepared to run but are waiting for processor time.",
    example: "A process in the Ready Queue is not blocked; it simply needs the short-term scheduler to choose it."
  },
  runningState: {
    label: "Running State",
    description: "The Running State means the process is currently using the processor.",
    example: "Only a limited number of processes can run at once, depending on how many processor cores are available."
  },
  waitingState: {
    label: "Waiting State",
    description: "The Waiting State holds processes that cannot continue until some event finishes, such as input or output.",
    example: "A process that requests disk data waits here until the device reports that the data is ready."
  },
  terminatedState: {
    label: "Terminated State",
    description: "The Terminated State means the process has finished normally or has been stopped by the operating system.",
    example: "After termination, the operating system can reclaim memory and other resources used by the process."
  },
  longTermScheduler: {
    label: "Long-Term Scheduler",
    description: "The long-term scheduler decides which new jobs are admitted into memory and allowed to join the Ready Queue.",
    example: "It usually runs much less often than the short-term scheduler because admitting jobs changes the overall load on the system."
  },
  shortTermScheduler: {
    label: "Short-Term Scheduler",
    description: "The short-term scheduler chooses which ready process should run next on the processor.",
    example: "It may run very frequently, especially when timer interrupts cause the operating system to reconsider who gets the processor."
  },
  interrupt: {
    label: "Interrupt",
    description: "An interrupt is a signal that temporarily stops the currently running process so the operating system can respond.",
    example: "A timer interrupt can move a running process back to the Ready Queue so another process gets a fair turn."
  },
  ioRequest: {
    label: "Input or Output Request",
    description: "An input or output request moves a process out of Running State when it must wait for a device.",
    example: "A process reading from storage cannot keep using the processor while the device is still working."
  }
};

const schedulerQuestions = [
  {
    prompt: "Which state holds processes that are ready to run but waiting for processor time?",
    answer: "readyState",
    hint: "These processes are not blocked; they are waiting to be chosen."
  },
  {
    prompt: "Which scheduler chooses the next process to use the processor?",
    answer: "shortTermScheduler",
    hint: "This scheduler runs frequently."
  },
  {
    prompt: "Which state does a process enter when it must wait for input or output?",
    answer: "waitingState",
    hint: "The process cannot continue until a device-related event finishes."
  },
  {
    prompt: "Which signal can move a running process back to the Ready Queue?",
    answer: "interrupt",
    hint: "A timer can cause this."
  },
  {
    prompt: "Which scheduler admits new jobs into the Ready Queue?",
    answer: "longTermScheduler",
    hint: "This scheduler controls the overall number of jobs in the system."
  },
  {
    prompt: "Which state means the process has finished or been stopped?",
    answer: "terminatedState",
    hint: "After this state, the operating system can reclaim resources."
  }
];

const schedulerTimeline = [
  {
    title: "Process admitted to the Ready Queue",
    summary: "The long-term scheduler admitted Process A, so it moved from the New State into the Ready Queue.",
    details: [
      "The process is now in memory and is allowed to compete for processor time.",
      "It is ready to run, but it has not been selected yet."
    ],
    active: ["newState", "longTermScheduler", "readyState"],
    ready: "Process A",
    running: "-",
    waiting: "-",
    terminated: "-"
  },
  {
    title: "Process selected to run",
    summary: "The short-term scheduler selected Process A from the Ready Queue and gave it the processor.",
    details: [
      "The process moved from Ready Queue to Running State.",
      "The processor is now executing that process's instructions."
    ],
    active: ["readyState", "shortTermScheduler", "runningState"],
    ready: "-",
    running: "Process A",
    waiting: "-",
    terminated: "-"
  },
  {
    title: "Process requested input or output",
    summary: "Process A asked for input or output, so it cannot keep running until that request finishes.",
    details: [
      "The process moved from Running State to Waiting State.",
      "The processor can be given to another ready process while the device works."
    ],
    active: ["runningState", "ioRequest", "waitingState"],
    ready: "-",
    running: "-",
    waiting: "Process A",
    terminated: "-"
  },
  {
    title: "Input or output completed",
    summary: "The device finished its work, so Process A returned to the Ready Queue.",
    details: [
      "The process is no longer blocked.",
      "It still needs the short-term scheduler to choose it again."
    ],
    active: ["waitingState", "readyState"],
    ready: "Process A",
    running: "-",
    waiting: "-",
    terminated: "-"
  },
  {
    title: "Timer interrupt paused the process",
    summary: "Process A ran again, then a timer interrupt returned it to the Ready Queue so other work can get a turn.",
    details: [
      "The interrupt prevents one process from monopolizing the processor.",
      "The process remains ready because it can continue later."
    ],
    active: ["shortTermScheduler", "runningState", "interrupt", "readyState"],
    ready: "Process A",
    running: "-",
    waiting: "-",
    terminated: "-"
  },
  {
    title: "Process terminated",
    summary: "Process A finished its work and moved into the Terminated State.",
    details: [
      "The operating system can now reclaim its resources.",
      "This process no longer competes for processor time."
    ],
    active: ["runningState", "terminatedState"],
    ready: "-",
    running: "-",
    waiting: "-",
    terminated: "Process A"
  }
];

const memoryComponents = {
  virtualAddress: {
    label: "Virtual Address",
    description: "A virtual address is the address a program uses. It gives each process the illusion of having its own private memory space.",
    example: "The program asks for Page 2 with Offset 14, even though the actual data must be found somewhere in physical memory."
  },
  addressCache: {
    label: "Address Translation Cache",
    description: "The address translation cache is a small, fast hardware cache that remembers recent virtual-page to physical-frame translations.",
    example: "If Page 1 was used recently, the cache can translate it quickly without reading the full page table."
  },
  pageTable: {
    label: "Page Table",
    description: "The page table records which physical frame holds each virtual page, or whether the page is currently missing from memory.",
    example: "Page 2 maps to Frame 5, so the offset can be combined with Frame 5 to form a physical address."
  },
  physicalMemory: {
    label: "Physical Memory",
    description: "Physical memory is the actual memory hardware, divided into fixed-size frames.",
    example: "When Page 2 maps to Frame 5, the requested data is found inside Frame 5 at the same offset."
  },
  pageFault: {
    label: "Page Fault",
    description: "A page fault happens when the requested page is not currently loaded into physical memory.",
    example: "If Page 4 is missing, the operating system must pause the process, load the page from storage, and update the page table."
  },
  backingStore: {
    label: "Backing Store",
    description: "Backing store is slower storage used to hold pages that are not currently in physical memory.",
    example: "On a page fault, the missing page is brought from backing store into a physical frame."
  },
  replacementPolicy: {
    label: "Replacement Policy",
    description: "A replacement policy decides which physical frame can be reused when memory is full.",
    example: "Second chance avoids replacing a recently used page by giving it another opportunity to stay in memory."
  },
  physicalAddress: {
    label: "Physical Address",
    description: "The physical address is the real memory location after translation. It combines a physical frame with the original offset.",
    example: "Virtual Page 2 with Offset 14 becomes Physical Frame 5 with Offset 14."
  }
};

const memoryQuestions = [
  {
    prompt: "Which part is the address used by the program before translation?",
    answer: "virtualAddress",
    hint: "It belongs to the program's view of memory."
  },
  {
    prompt: "Which part quickly remembers recent page-to-frame translations?",
    answer: "addressCache",
    hint: "It is a small hardware cache for address translation."
  },
  {
    prompt: "Which structure maps virtual pages to physical frames?",
    answer: "pageTable",
    hint: "It is usually stored in memory and managed by the operating system."
  },
  {
    prompt: "Which event happens when a needed page is not loaded?",
    answer: "pageFault",
    hint: "It forces the operating system to fetch the missing page."
  },
  {
    prompt: "Which part represents the actual memory hardware?",
    answer: "physicalMemory",
    hint: "It is divided into frames."
  },
  {
    prompt: "Which policy chooses a frame to reuse when memory is full?",
    answer: "replacementPolicy",
    hint: "First-in, first-out and second chance are examples."
  }
];

const memoryTimeline = [
  {
    title: "The program made a memory request",
    summary: "The program requested Virtual Page 2 with Offset 14.",
    details: [
      "The program does not directly know the physical memory frame.",
      "The processor must translate the virtual address before the data can be accessed."
    ],
    active: ["virtualAddress"],
    virtualAddress: "Page 2, Offset 14",
    addressCache: "Page 1 -> Frame 3",
    pageTable: "Page 2 -> Frame 5",
    physicalAddress: "-",
    physicalMemory: "Frame 5",
    pageFault: "No fault"
  },
  {
    title: "The fast cache missed",
    summary: "The address translation cache did not already contain Page 2, so the system must check the page table.",
    details: [
      "A cache miss is slower than a cache hit, but it is not automatically an error.",
      "The page table is the authoritative map for this process's virtual pages."
    ],
    active: ["virtualAddress", "addressCache", "pageTable"],
    virtualAddress: "Page 2, Offset 14",
    addressCache: "Miss for Page 2",
    pageTable: "Page 2 -> Frame 5",
    physicalAddress: "-",
    physicalMemory: "Frame 5",
    pageFault: "No fault"
  },
  {
    title: "The page table found the frame",
    summary: "The page table mapped Virtual Page 2 to Physical Frame 5.",
    details: [
      "The offset does not change during paging.",
      "The translated address is Physical Frame 5 with Offset 14."
    ],
    active: ["pageTable", "physicalAddress", "physicalMemory"],
    virtualAddress: "Page 2, Offset 14",
    addressCache: "Updated: Page 2 -> Frame 5",
    pageTable: "Page 2 -> Frame 5",
    physicalAddress: "Frame 5, Offset 14",
    physicalMemory: "Read Frame 5",
    pageFault: "No fault"
  },
  {
    title: "A different page was missing",
    summary: "The next request asked for Page 4, but Page 4 was not loaded into physical memory.",
    details: [
      "This causes a page fault.",
      "The process must wait while the operating system brings the missing page into memory."
    ],
    active: ["virtualAddress", "pageTable", "pageFault", "backingStore"],
    virtualAddress: "Page 4, Offset 8",
    addressCache: "Miss for Page 4",
    pageTable: "Page 4 -> not loaded",
    physicalAddress: "-",
    physicalMemory: "No frame yet",
    pageFault: "Page 4 missing"
  },
  {
    title: "A frame was chosen for replacement",
    summary: "Memory was full, so the second-chance replacement policy selected a frame that could be reused.",
    details: [
      "Replacement is needed only when there is no free physical frame.",
      "Second chance tries to avoid removing pages that were used recently."
    ],
    active: ["replacementPolicy", "physicalMemory", "backingStore"],
    virtualAddress: "Page 4, Offset 8",
    addressCache: "Waiting",
    pageTable: "Updating Page 4",
    physicalAddress: "-",
    physicalMemory: "Reuse Frame 2",
    pageFault: "Handling fault"
  },
  {
    title: "The missing page was loaded",
    summary: "Page 4 was loaded into Frame 2, the page table was updated, and the translation can now finish.",
    details: [
      "The page fault is resolved.",
      "Future access to Page 4 can be faster because the translation can be cached."
    ],
    active: ["backingStore", "pageTable", "addressCache", "physicalAddress", "physicalMemory"],
    virtualAddress: "Page 4, Offset 8",
    addressCache: "Updated: Page 4 -> Frame 2",
    pageTable: "Page 4 -> Frame 2",
    physicalAddress: "Frame 2, Offset 8",
    physicalMemory: "Read Frame 2",
    pageFault: "Resolved"
  }
];

const deadlockComponents = {
  processOne: {
    label: "Process One",
    description: "A process is an executing program that may hold resources and request additional resources.",
    example: "Process One holds Resource A and later waits for Resource B."
  },
  processTwo: {
    label: "Process Two",
    description: "A second process can create deadlock risk when it holds one resource while requesting another.",
    example: "Process Two holds Resource B and later waits for Resource A."
  },
  resourceA: {
    label: "Resource A",
    description: "A resource is something a process needs, such as a device, file, lock, or memory region.",
    example: "Resource A is assigned to Process One, so Process Two cannot use it until it is released."
  },
  resourceB: {
    label: "Resource B",
    description: "A resource can become part of a deadlock when it is held while another process waits for it.",
    example: "Resource B is assigned to Process Two while Process One is waiting for it."
  },
  requestEdge: {
    label: "Request Edge",
    description: "A request edge means a process is waiting for a resource it does not currently have.",
    example: "Process One -> Resource B means Process One is blocked until Resource B becomes available."
  },
  assignmentEdge: {
    label: "Assignment Edge",
    description: "An assignment edge means a resource is currently allocated to a process.",
    example: "Resource A -> Process One means Process One currently holds Resource A."
  },
  circularWait: {
    label: "Circular Wait",
    description: "Circular wait exists when each process in a cycle waits for a resource held by the next process.",
    example: "Process One waits for Resource B, while Process Two waits for Resource A."
  },
  detection: {
    label: "Deadlock Detection",
    description: "Detection allows deadlocks to occur, then searches for cycles so the operating system can recover.",
    example: "A wait-for graph with a cycle shows that a deadlock is present."
  },
  prevention: {
    label: "Deadlock Prevention",
    description: "Prevention changes the rules so at least one necessary deadlock condition cannot happen.",
    example: "Forcing processes to request resources in a fixed order can break circular wait."
  }
};

const deadlockQuestions = [
  {
    prompt: "Which edge means a process is waiting for a resource?",
    answer: "requestEdge",
    hint: "It points from the process toward the resource it wants."
  },
  {
    prompt: "Which edge means a resource is currently allocated to a process?",
    answer: "assignmentEdge",
    hint: "It points from a resource toward the process that holds it."
  },
  {
    prompt: "Which condition exists when processes wait on each other in a cycle?",
    answer: "circularWait",
    hint: "It is one of the necessary deadlock conditions."
  },
  {
    prompt: "Which method searches for cycles after a deadlock may already exist?",
    answer: "detection",
    hint: "It finds the problem rather than structurally preventing it."
  },
  {
    prompt: "Which method changes the rules so a deadlock condition cannot hold?",
    answer: "prevention",
    hint: "It works before the deadlock occurs."
  },
  {
    prompt: "Which part represents something a process holds or waits for?",
    answer: "resourceA",
    hint: "It could be a lock, device, file, or memory region."
  }
];

const deadlockTimeline = [
  {
    title: "Resources were assigned",
    summary: "Process One holds Resource A, and Process Two holds Resource B.",
    details: [
      "An assignment edge shows that a resource is already allocated.",
      "There is no deadlock yet because neither process is waiting."
    ],
    active: ["processOne", "processTwo", "resourceA", "resourceB", "assignmentEdge"],
    processOne: "Holding Resource A",
    processTwo: "Holding Resource B",
    resourceA: "Assigned to Process One",
    resourceB: "Assigned to Process Two",
    requestEdge: "No request yet",
    assignmentEdge: "Resource A and Resource B are assigned",
    circularWait: "No cycle yet"
  },
  {
    title: "Process One started waiting",
    summary: "Process One requested Resource B, but Resource B is already held by Process Two.",
    details: [
      "This creates a request edge from Process One to Resource B.",
      "Process One cannot continue until Resource B is released."
    ],
    active: ["processOne", "resourceB", "requestEdge"],
    processOne: "Waiting for Resource B",
    processTwo: "Holding Resource B",
    resourceA: "Assigned to Process One",
    resourceB: "Assigned to Process Two",
    requestEdge: "Process One waits for Resource B",
    assignmentEdge: "Resource B belongs to Process Two",
    circularWait: "No full cycle yet"
  },
  {
    title: "Process Two started waiting",
    summary: "Process Two requested Resource A, but Resource A is already held by Process One.",
    details: [
      "Now both processes are waiting.",
      "Each process holds one resource while asking for the other."
    ],
    active: ["processTwo", "resourceA", "requestEdge", "assignmentEdge"],
    processOne: "Waiting for Resource B",
    processTwo: "Waiting for Resource A",
    resourceA: "Assigned to Process One",
    resourceB: "Assigned to Process Two",
    requestEdge: "Two request edges exist",
    assignmentEdge: "Two assignment edges exist",
    circularWait: "Cycle forming"
  },
  {
    title: "Circular wait created a deadlock",
    summary: "Process One waits for Process Two, and Process Two waits for Process One.",
    details: [
      "Neither process can make progress without the other releasing a resource.",
      "This is the circular wait condition."
    ],
    active: ["processOne", "processTwo", "resourceA", "resourceB", "circularWait"],
    processOne: "Blocked by Process Two",
    processTwo: "Blocked by Process One",
    resourceA: "Still held",
    resourceB: "Still held",
    requestEdge: "Requests cannot be satisfied",
    assignmentEdge: "Resources are not released",
    circularWait: "Deadlock present"
  },
  {
    title: "Detection found the cycle",
    summary: "Deadlock detection found a cycle in the wait-for graph.",
    details: [
      "Detection does not prevent deadlocks by itself.",
      "After detecting the cycle, the operating system must recover by aborting a process or reclaiming a resource."
    ],
    active: ["detection", "circularWait"],
    processOne: "In detected cycle",
    processTwo: "In detected cycle",
    resourceA: "Part of cycle",
    resourceB: "Part of cycle",
    requestEdge: "Converted into wait-for relationship",
    assignmentEdge: "Explains who holds each resource",
    circularWait: "Cycle detected"
  },
  {
    title: "Prevention broke the cycle",
    summary: "A prevention rule forced resources to be requested in a fixed order, so circular wait cannot form.",
    details: [
      "Deadlock prevention works by breaking at least one necessary condition.",
      "Here, ordering resources breaks circular wait before the deadlock forms."
    ],
    active: ["prevention", "circularWait"],
    processOne: "Requests in allowed order",
    processTwo: "Must wait before holding conflicting resources",
    resourceA: "Ordered before Resource B",
    resourceB: "Requested after Resource A",
    requestEdge: "Unsafe request denied",
    assignmentEdge: "Safe allocation only",
    circularWait: "Cycle prevented"
  }
];

const protectionComponents = {
  subject: {
    label: "Subject",
    description: "A subject is the active entity requesting access, such as a user, process, or program.",
    example: "Here, the subject is a user process asking to read a protected grades file."
  },
  object: {
    label: "Object",
    description: "An object is the protected resource being accessed, such as a file, device, memory region, or database record.",
    example: "The grades file is the object being protected."
  },
  authentication: {
    label: "Authentication",
    description: "Authentication verifies identity. It answers the question: who are you?",
    example: "A password, token, or biometric check can authenticate the user before rights are checked."
  },
  authorization: {
    label: "Authorization",
    description: "Authorization checks whether an authenticated subject has permission to perform a specific action.",
    example: "The user may be allowed to read the file but denied permission to write to it."
  },
  accessMatrix: {
    label: "Access Matrix",
    description: "An access matrix records which subjects can perform which operations on which objects.",
    example: "The matrix can say that Student Process may read Course Notes but may not write the Grades File."
  },
  policy: {
    label: "Policy",
    description: "Policy defines what should be allowed. It is the rule or decision the system is supposed to follow.",
    example: "A course policy might say students can read feedback but cannot change grades."
  },
  mechanism: {
    label: "Mechanism",
    description: "Mechanism is how the system enforces a policy.",
    example: "File permissions, access checks, and kernel protection routines are mechanisms."
  },
  encryption: {
    label: "Encryption",
    description: "Encryption protects the contents of data by transforming readable information into unreadable form without a key.",
    example: "Encryption can protect the grades file contents even if someone copies the raw file."
  },
  decision: {
    label: "Access Decision",
    description: "The access decision is the final allow or deny result after identity, rights, and enforcement are considered.",
    example: "A read request may be allowed while a write request is denied."
  }
};

const protectionQuestions = [
  {
    prompt: "Which part verifies who the user or process is?",
    answer: "authentication",
    hint: "It answers: who are you?"
  },
  {
    prompt: "Which part checks whether a known subject may perform a specific action?",
    answer: "authorization",
    hint: "It answers: are you allowed to do this?"
  },
  {
    prompt: "Which structure records subjects, objects, and access rights?",
    answer: "accessMatrix",
    hint: "It looks like a table of permissions."
  },
  {
    prompt: "Which part defines what should be allowed?",
    answer: "policy",
    hint: "It is the rule or decision, not the enforcement machinery."
  },
  {
    prompt: "Which part enforces the access-control rule?",
    answer: "mechanism",
    hint: "It is how the operating system carries out the rule."
  },
  {
    prompt: "Which part protects data contents by making them unreadable without a key?",
    answer: "encryption",
    hint: "It protects confidentiality of the data itself."
  }
];

const protectionTimeline = [
  {
    title: "A subject requested an object",
    summary: "A user process asked to read the grades file.",
    details: [
      "The process is the subject because it is making the request.",
      "The grades file is the object because it is the protected resource."
    ],
    active: ["subject", "object"],
    subject: "User process requests read",
    object: "Grades file",
    authentication: "Identity unknown",
    authorization: "Rights unchecked",
    accessMatrix: "Read allowed, write denied",
    policy: "Students may read feedback",
    mechanism: "Waiting to enforce",
    encryption: "File contents encrypted",
    decision: "Pending"
  },
  {
    title: "Identity was authenticated",
    summary: "The system verified that the request came from the expected user.",
    details: [
      "Authentication happens before authorization.",
      "Knowing identity is necessary before checking that identity's rights."
    ],
    active: ["subject", "authentication"],
    subject: "Authenticated user process",
    object: "Grades file",
    authentication: "Identity verified",
    authorization: "Rights unchecked",
    accessMatrix: "Read allowed, write denied",
    policy: "Students may read feedback",
    mechanism: "Waiting to enforce",
    encryption: "File contents encrypted",
    decision: "Pending"
  },
  {
    title: "Rights were checked",
    summary: "The access matrix showed that reading is allowed, but writing is denied.",
    details: [
      "Authorization depends on both the subject and the requested operation.",
      "A subject can have read permission without write permission."
    ],
    active: ["authorization", "accessMatrix", "policy"],
    subject: "Authenticated user process",
    object: "Grades file",
    authentication: "Identity verified",
    authorization: "Read allowed",
    accessMatrix: "Read: yes, Write: no",
    policy: "No grade changes by students",
    mechanism: "Preparing check",
    encryption: "File contents encrypted",
    decision: "Read allowed"
  },
  {
    title: "The mechanism enforced the policy",
    summary: "The operating system allowed the read request because the policy permits it and the access matrix confirms it.",
    details: [
      "Policy says what should happen.",
      "Mechanism performs the actual access check and enforcement."
    ],
    active: ["policy", "mechanism", "decision"],
    subject: "Reading process",
    object: "Grades file",
    authentication: "Identity verified",
    authorization: "Read allowed",
    accessMatrix: "Read: yes, Write: no",
    policy: "Read feedback allowed",
    mechanism: "Access check enforced",
    encryption: "Decrypt for authorized read",
    decision: "Access allowed"
  },
  {
    title: "A write request was denied",
    summary: "The same subject tried to write to the grades file, but the access matrix denied that operation.",
    details: [
      "Protection systems care about both the object and the functional nature of the access.",
      "Read and write are different rights."
    ],
    active: ["authorization", "accessMatrix", "decision"],
    subject: "User process requests write",
    object: "Grades file",
    authentication: "Identity verified",
    authorization: "Write denied",
    accessMatrix: "Read: yes, Write: no",
    policy: "Students cannot alter grades",
    mechanism: "Write blocked",
    encryption: "Contents remain protected",
    decision: "Access denied"
  },
  {
    title: "Encryption protected the contents",
    summary: "Encryption protects the data contents, while authorization controls whether a subject may access them.",
    details: [
      "Encryption and authorization solve different problems.",
      "A strong design often uses both: access control to decide who may read, and encryption to protect the data itself."
    ],
    active: ["encryption", "authorization", "decision"],
    subject: "Only authorized readers",
    object: "Encrypted grades file",
    authentication: "Identity verified",
    authorization: "Rights checked",
    accessMatrix: "Controls operations",
    policy: "Protect grade confidentiality",
    mechanism: "Enforce and decrypt only when allowed",
    encryption: "Contents unreadable without key",
    decision: "Protected"
  }
];

const ioComponents = {
  process: {
    label: "User Process",
    description: "The user process asks the operating system to perform input or output because it cannot safely control hardware directly.",
    example: "A program might ask to read a file or send data to a printer."
  },
  kernel: {
    label: "Operating System Kernel",
    description: "The kernel receives the protected request and coordinates the device operation.",
    example: "The kernel can switch the process to waiting while the device works in parallel."
  },
  driver: {
    label: "Device Driver",
    description: "A device driver is kernel-level software that knows how to talk to a specific kind of device controller.",
    example: "The driver turns a general read request into commands the storage controller understands."
  },
  controller: {
    label: "Device Controller",
    description: "A device controller is hardware that manages low-level communication with the physical device.",
    example: "The controller exposes command, status, and data registers to the operating system."
  },
  device: {
    label: "Device",
    description: "The device performs the actual external work, such as reading storage, printing, or receiving network data.",
    example: "The device can continue working while the processor runs other instructions."
  },
  interrupt: {
    label: "Interrupt",
    description: "An interrupt is a signal from hardware that tells the processor the device needs attention.",
    example: "When the device finishes, the controller raises an interrupt so the operating system can resume the waiting process."
  },
  buffer: {
    label: "Buffer",
    description: "A buffer temporarily stores data while it moves between components that operate at different speeds.",
    example: "Data read from a device may land in a buffer before the process receives it."
  },
  cache: {
    label: "Cache",
    description: "A cache stores a reusable copy of data so later requests can be served faster.",
    example: "A recently read disk block may be kept in cache so the device does not need to read it again."
  },
  spool: {
    label: "Spool Queue",
    description: "A spool queue holds jobs for a device that can handle only one job at a time.",
    example: "Print jobs wait in a spool queue so multiple programs can share one printer orderly."
  }
};

const ioQuestions = [
  {
    prompt: "Which software component translates general operating-system requests into device-specific commands?",
    answer: "driver",
    hint: "It is kernel-level software tied to a particular device type."
  },
  {
    prompt: "Which hardware component manages low-level communication with the physical device?",
    answer: "controller",
    hint: "It has command, status, and data registers."
  },
  {
    prompt: "Which signal tells the processor that a device needs attention?",
    answer: "interrupt",
    hint: "It lets the device notify the system without constant polling."
  },
  {
    prompt: "Which part temporarily stores data during transfer between components?",
    answer: "buffer",
    hint: "It helps components with different speeds work together."
  },
  {
    prompt: "Which part stores reusable copies of data for faster later access?",
    answer: "cache",
    hint: "It avoids repeating slow device work."
  },
  {
    prompt: "Which part queues jobs for a device that handles one job at a time?",
    answer: "spool",
    hint: "Printing is the classic example."
  }
];

const ioTimeline = [
  {
    title: "The process requested device work",
    summary: "A user process asked the operating system to read data from a device.",
    details: [
      "The process uses an operating-system service instead of directly controlling hardware.",
      "This protects the system and keeps device access orderly."
    ],
    active: ["process", "kernel"],
    process: "Requests device data",
    kernel: "Receives request",
    driver: "Waiting",
    controller: "Idle",
    device: "Idle",
    interrupt: "No interrupt",
    buffer: "Empty",
    cache: "Checked later",
    spool: "No queued job"
  },
  {
    title: "The driver translated the request",
    summary: "The device driver converted the operating-system request into commands for the controller.",
    details: [
      "The driver hides hardware-specific details from normal programs.",
      "It writes commands into controller registers and prepares the transfer."
    ],
    active: ["kernel", "driver", "controller"],
    process: "May wait",
    kernel: "Coordinates request",
    driver: "Sends device command",
    controller: "Command received",
    device: "Preparing work",
    interrupt: "No interrupt",
    buffer: "Ready for transfer",
    cache: "Miss or not used",
    spool: "No queued job"
  },
  {
    title: "The device worked in parallel",
    summary: "The device controller started the physical device, while the processor could run other work.",
    details: [
      "Input and output devices are often much slower than the processor.",
      "Interrupt-driven input and output avoids wasting processor time by waiting in a tight loop."
    ],
    active: ["controller", "device", "kernel"],
    process: "Waiting for completion",
    kernel: "Can schedule other work",
    driver: "Operation in progress",
    controller: "Controls hardware",
    device: "Working in parallel",
    interrupt: "No interrupt yet",
    buffer: "Receiving data",
    cache: "Not updated yet",
    spool: "No queued job"
  },
  {
    title: "The device raised an interrupt",
    summary: "When the device finished, the controller raised an interrupt to get the operating system's attention.",
    details: [
      "The interrupt tells the processor to temporarily pause its current work.",
      "The operating system runs an interrupt handler to finish the device request."
    ],
    active: ["device", "controller", "interrupt", "kernel"],
    process: "Still waiting",
    kernel: "Handles interrupt",
    driver: "Checks status",
    controller: "Signals completion",
    device: "Done",
    interrupt: "Completion interrupt",
    buffer: "Data ready",
    cache: "Can be updated",
    spool: "No queued job"
  },
  {
    title: "Data moved through a buffer",
    summary: "The completed data was placed in a buffer so it could be safely transferred to the process.",
    details: [
      "Buffering smooths differences between device speed and process speed.",
      "The process can resume once the requested data is available."
    ],
    active: ["buffer", "driver", "process"],
    process: "Receives data",
    kernel: "Completes request",
    driver: "Copies data",
    controller: "Ready",
    device: "Idle",
    interrupt: "Handled",
    buffer: "Holds completed data",
    cache: "May store copy",
    spool: "No queued job"
  },
  {
    title: "Cache and spool improve sharing",
    summary: "The system may cache reusable data and queue device jobs through spooling when a device must be shared.",
    details: [
      "Caching improves repeated reads by keeping a copy.",
      "Spooling keeps jobs ordered for devices such as printers."
    ],
    active: ["cache", "spool", "kernel"],
    process: "Request complete",
    kernel: "Manages shared services",
    driver: "Ready for next request",
    controller: "Ready",
    device: "Available",
    interrupt: "None pending",
    buffer: "Released",
    cache: "Reusable copy stored",
    spool: "Jobs ordered"
  }
];

const genericLabData = {
  concurrency: {
    label: "Concurrency",
    actionLabel: "Run Tasks",
    resetTitle: "Two tasks share data",
    resetSummary: "Follow two threads as they run concurrently, communicate, and compete for shared data.",
    readyTitle: "Ready to run concurrently",
    readySummary: "Press Run Tasks to see how the operating system coordinates work that overlaps in time.",
    readyDetails: [
      "A process can contain more than one thread of execution.",
      "Concurrent work can improve responsiveness, but shared data must be coordinated."
    ],
    readyStates: { process: "Owns resources", threadA: "Ready to run", threadB: "Ready to run", scheduler: "Chooses work", sharedMemory: "Common data", messagePassing: "Data by messages", readersWriters: "Sharing rule", starvation: "Waiting too long" },
    components: {
      process: {
        label: "Process",
        description: "A process is a running program with its own resources, such as memory, open files, and execution state.",
        example: "A browser process may contain several threads that cooperate while sharing the process resources."
      },
      threadA: {
        label: "Thread A",
        description: "A thread is a path of execution inside a process. Threads in the same process can share data.",
        example: "Thread A reads the shared count while Thread B may also be trying to update it."
      },
      threadB: {
        label: "Thread B",
        description: "A second thread can run concurrently with the first, which means their work can overlap in time.",
        example: "Thread B may be scheduled between Thread A reading a value and writing an updated value."
      },
      scheduler: {
        label: "Scheduler",
        description: "The scheduler decides which ready process or thread should use the processor next.",
        example: "The scheduler can switch from Thread A to Thread B to keep the system responsive."
      },
      sharedMemory: {
        label: "Shared Memory",
        description: "Shared memory lets concurrent tasks communicate by reading and writing the same memory region.",
        example: "It can be fast, but the tasks must coordinate so one update does not accidentally overwrite another."
      },
      messagePassing: {
        label: "Message Passing",
        description: "Message passing lets tasks communicate by sending data rather than directly sharing the same memory.",
        example: "One task can send a request and another can reply, which avoids some shared-memory conflicts."
      },
      readersWriters: {
        label: "Readers/Writers",
        description: "The readers/writers problem is about allowing safe access when many tasks read shared data and some tasks write it.",
        example: "Many readers may safely inspect the same value, but a writer needs exclusive access to change it correctly."
      },
      starvation: {
        label: "Starvation",
        description: "Starvation happens when a task waits too long because other tasks keep getting the resource first.",
        example: "If readers are always prioritized, a writer may wait indefinitely for its chance to update the shared data."
      }
    },
    questions: [
      { prompt: "Which part chooses which ready thread or process uses the processor next?", answer: "scheduler", hint: "It is responsible for selecting work to run." },
      { prompt: "Which communication method uses a common memory region that multiple tasks can read or write?", answer: "sharedMemory", hint: "It is fast, but it needs careful coordination." },
      { prompt: "Which communication method sends data between tasks instead of sharing the same memory directly?", answer: "messagePassing", hint: "It packages communication as messages." },
      { prompt: "Which concept describes many readers and occasional writers competing over shared data?", answer: "readersWriters", hint: "Readers can often share access, but writers need exclusive access." },
      { prompt: "Which problem happens when one task keeps waiting because others repeatedly get the resource first?", answer: "starvation", hint: "It is a fairness problem." },
      { prompt: "Which part is a path of execution inside a process that can share process resources?", answer: "threadA", hint: "The other thread is also an example, but this labeled part is one thread." }
    ],
    timeline: [
      {
        title: "A process created concurrent threads",
        summary: "One process contains two threads that can make progress during overlapping periods of time.",
        details: [
          "Threads share many of the process resources, so communication can be efficient.",
          "That sharing also means the operating system and program design must prevent conflicting updates."
        ],
        active: ["process", "threadA", "threadB"],
        route: [["process", "threadA"], ["process", "threadB"]],
        states: { process: "Contains threads", threadA: "Ready", threadB: "Ready", scheduler: "Preparing choice", sharedMemory: "Shared count ready", messagePassing: "Available option", readersWriters: "Not applied yet", starvation: "No unfair wait yet" }
      },
      {
        title: "The scheduler interleaved work",
        summary: "The scheduler gave processor time to one thread, then later switched to the other.",
        details: [
          "Concurrent work often advances through interleaving, even on one processor.",
          "A switch at the wrong time can expose mistakes in shared-data logic."
        ],
        active: ["scheduler", "threadA", "threadB"],
        route: [["scheduler", "threadA"], ["scheduler", "threadB"]],
        states: { process: "Resources shared", threadA: "Runs first", threadB: "Runs next", scheduler: "Interleaves tasks", sharedMemory: "About to be touched", messagePassing: "Alternative path", readersWriters: "Not applied yet", starvation: "No unfair wait yet" }
      },
      {
        title: "Shared memory created a coordination risk",
        summary: "Both threads used the same data, so an update could be lost if their actions overlap badly.",
        details: [
          "Shared memory is fast because both tasks can see the same data.",
          "Without coordination, one task may read an old value while another task is updating it."
        ],
        active: ["threadA", "threadB", "sharedMemory"],
        route: [["threadA", "sharedMemory"], ["threadB", "sharedMemory"]],
        states: { process: "Owns shared region", threadA: "Reads shared value", threadB: "Also reads value", scheduler: "May switch anytime", sharedMemory: "Update at risk", messagePassing: "Could avoid direct sharing", readersWriters: "Rule needed", starvation: "Possible later" }
      },
      {
        title: "Message passing avoided direct sharing",
        summary: "The tasks communicated by sending data instead of both writing the same memory location.",
        details: [
          "Message passing can be easier to reason about because data moves in explicit messages.",
          "It may be slower than shared memory, but it reduces some accidental interference."
        ],
        active: ["threadA", "messagePassing", "threadB"],
        route: [["threadA", "messagePassing"], ["messagePassing", "threadB"]],
        states: { process: "Coordinates tasks", threadA: "Sends message", threadB: "Receives message", scheduler: "Still chooses execution", sharedMemory: "Less direct conflict", messagePassing: "Carries data", readersWriters: "Another coordination pattern", starvation: "Fairness still matters" }
      },
      {
        title: "Readers and writers needed fairness",
        summary: "Many readers can share access, but writers need a fair chance to update the data.",
        details: [
          "Reader-heavy rules can improve concurrency when most tasks only inspect data.",
          "If readers are always favored, a waiting writer can starve."
        ],
        active: ["readersWriters", "sharedMemory", "starvation"],
        route: [["readersWriters", "sharedMemory"], ["readersWriters", "starvation"]],
        states: { process: "Runs shared workload", threadA: "Reader", threadB: "Writer", scheduler: "Balances progress", sharedMemory: "Protected by rule", messagePassing: "Alternative communication", readersWriters: "Controls access", starvation: "Prevented by fairness" }
      }
    ]
  },
  storageScheduling: {
    label: "Storage Scheduling",
    actionLabel: "Schedule Requests",
    resetTitle: "Disk requests are waiting",
    resetSummary: "Follow how the operating system orders storage requests to reduce movement and improve response time.",
    readyTitle: "Ready to schedule requests",
    readySummary: "Press Schedule Requests to see why request order changes performance.",
    readyDetails: [
      "Storage requests wait in a queue until the device can serve them.",
      "Changing the service order can reduce seek movement and change response time."
    ],
    readyStates: { requestQueue: "Requests waiting", diskHead: "At track 50", seekTime: "Movement cost", firstComeFirstServed: "Arrival order", shortestSeek: "Nearest request", scan: "Elevator sweep", bandwidth: "More useful transfer", responseTime: "Wait plus service" },
    components: {
      requestQueue: {
        label: "Request Queue",
        description: "The request queue holds pending storage requests until the device can serve them.",
        example: "Requests for tracks 82, 14, 68, and 21 may all be waiting while the disk head is currently near track 50."
      },
      diskHead: {
        label: "Disk Head",
        description: "The disk head is the moving part that must reach the correct track before data can be read or written on a hard disk.",
        example: "If the head is at track 50, serving track 68 usually requires less movement than serving track 14."
      },
      seekTime: {
        label: "Seek Time",
        description: "Seek time is the time spent moving the disk head to the track that contains the requested data.",
        example: "Reducing unnecessary head movement can improve overall disk performance."
      },
      firstComeFirstServed: {
        label: "First-Come First-Served",
        description: "First-come first-served handles disk requests in arrival order.",
        example: "It is simple and fair by arrival time, but it may make the disk head jump back and forth."
      },
      shortestSeek: {
        label: "Shortest Seek First",
        description: "Shortest seek first chooses the pending request closest to the current disk-head position.",
        example: "It can reduce movement, but far-away requests may wait if nearer requests keep arriving."
      },
      scan: {
        label: "Scan Scheduling",
        description: "Scan scheduling moves the disk head in one direction serving requests along the way, then reverses direction.",
        example: "It behaves like an elevator, reducing wild back-and-forth motion while keeping progress predictable."
      },
      bandwidth: {
        label: "Bandwidth",
        description: "Disk bandwidth is the amount of useful data transferred per unit of time.",
        example: "Less time spent seeking can leave more time for actual data transfer."
      },
      responseTime: {
        label: "Response Time",
        description: "Response time is how long a request waits and takes to complete.",
        example: "An algorithm can improve average response time while still creating uneven waits for some requests."
      }
    },
    questions: [
      { prompt: "Which part holds pending disk requests before they are served?", answer: "requestQueue", hint: "It is the waiting line for the device." },
      { prompt: "Which part physically moves to reach a track on a hard disk?", answer: "diskHead", hint: "Scheduling tries to reduce how far this must move." },
      { prompt: "Which performance cost measures time spent moving to the requested track?", answer: "seekTime", hint: "It is movement time, not data-transfer time." },
      { prompt: "Which algorithm serves requests in the order they arrived?", answer: "firstComeFirstServed", hint: "It is simple, but it can jump around." },
      { prompt: "Which algorithm chooses the pending request closest to the current head position?", answer: "shortestSeek", hint: "It tries to minimize the next movement." },
      { prompt: "Which algorithm sweeps in one direction like an elevator before reversing?", answer: "scan", hint: "It avoids constant back-and-forth jumps." },
      { prompt: "Which measure describes useful data transferred per unit of time?", answer: "bandwidth", hint: "It improves when less time is wasted on overhead." },
      { prompt: "Which measure describes how long a request waits and takes to complete?", answer: "responseTime", hint: "It includes waiting plus service." }
    ],
    timeline: [
      {
        title: "Requests entered the queue",
        summary: "Several storage requests arrived while the disk head was already positioned on another track.",
        details: [
          "The operating system can choose the order in which pending requests are served.",
          "That order affects head movement, bandwidth, and response time."
        ],
        active: ["requestQueue", "diskHead"],
        route: [["requestQueue", "diskHead"]],
        states: { requestQueue: "82, 14, 68, 21", diskHead: "Starts at 50", seekTime: "Not calculated", firstComeFirstServed: "Available", shortestSeek: "Available", scan: "Available", bandwidth: "Unknown", responseTime: "Unknown" }
      },
      {
        title: "Arrival order was simple but jumpy",
        summary: "First-come first-served handled requests in arrival order, even when that caused extra movement.",
        details: [
          "This policy is easy to understand and respects arrival order.",
          "The disk head may travel farther than necessary if requests arrive in a scattered order."
        ],
        active: ["firstComeFirstServed", "requestQueue", "seekTime"],
        route: [["requestQueue", "firstComeFirstServed"], ["firstComeFirstServed", "seekTime"]],
        states: { requestQueue: "Served in arrival order", diskHead: "Jumps across tracks", seekTime: "Can be high", firstComeFirstServed: "82 -> 14 -> 68 -> 21", shortestSeek: "Not used", scan: "Not used", bandwidth: "Reduced by movement", responseTime: "Can vary" }
      },
      {
        title: "Nearest request reduced movement",
        summary: "Shortest seek first chose the waiting request closest to the current disk-head position.",
        details: [
          "Choosing nearby requests can reduce total head movement.",
          "However, far-away requests can wait too long if closer requests keep arriving."
        ],
        active: ["shortestSeek", "diskHead", "seekTime", "responseTime"],
        route: [["diskHead", "shortestSeek"], ["shortestSeek", "seekTime"], ["shortestSeek", "responseTime"]],
        states: { requestQueue: "Nearest picked first", diskHead: "Moves shorter distances", seekTime: "Usually lower", firstComeFirstServed: "Skipped", shortestSeek: "50 -> 68 -> 82 -> 21 -> 14", scan: "Not used", bandwidth: "Often improved", responseTime: "Average may improve" }
      },
      {
        title: "Scan scheduling made movement predictable",
        summary: "Scan scheduling swept across tracks in one direction, serving requests along the way before reversing.",
        details: [
          "A sweep reduces sudden direction changes.",
          "It can provide more predictable service than always picking the nearest request."
        ],
        active: ["scan", "diskHead", "requestQueue"],
        route: [["diskHead", "scan"], ["scan", "requestQueue"]],
        states: { requestQueue: "Served along sweep", diskHead: "Moves like elevator", seekTime: "More controlled", firstComeFirstServed: "Not selected", shortestSeek: "Not selected", scan: "68 -> 82, then 21 -> 14", bandwidth: "More stable", responseTime: "Less erratic" }
      },
      {
        title: "Performance changed with the policy",
        summary: "The scheduling choice changed useful transfer time, average response time, and variation between requests.",
        details: [
          "Lower movement can improve bandwidth because more time is spent transferring data.",
          "A good policy also considers fairness, not just the fastest next request."
        ],
        active: ["bandwidth", "responseTime", "seekTime"],
        route: [["seekTime", "bandwidth"], ["seekTime", "responseTime"]],
        states: { requestQueue: "Completed", diskHead: "Ready for next batch", seekTime: "Main overhead reduced", firstComeFirstServed: "Simple baseline", shortestSeek: "Low movement, fairness risk", scan: "Predictable sweep", bandwidth: "Improved when seeking falls", responseTime: "Depends on policy" }
      }
    ]
  },
  osServices: {
    label: "Operating System Services",
    actionLabel: "Run Service Call",
    resetTitle: "A program asks the operating system for help",
    resetSummary: "Follow a user request from the shell or interface, through a user program, across the system-call boundary, and into protected operating-system services.",
    readyTitle: "Ready to request a service",
    readySummary: "Press Run Service Call to follow how user programs request protected operating-system services safely.",
    readyDetails: [
      "A user program runs outside the protected kernel.",
      "When it needs protected work, it crosses the system-call boundary instead of touching hardware or kernel data directly."
    ],
    readyStates: { shell: "User command", application: "Requests service", systemCall: "Protected entry", programExecution: "Start or stop", fileOperations: "Open, read, write", inputOutput: "Device work", communication: "Processes exchange data", errorDetection: "Report failures", resourceAllocation: "Share processor and memory" },
    components: {
      shell: {
        label: "Shell or User Interface",
        description: "The shell or user interface is where a person expresses an action, such as starting a program or asking for a file operation.",
        example: "A command such as copy notes.txt backup.txt starts as a human-facing request before any protected operating-system work happens."
      },
      application: {
        label: "User Program",
        description: "A user program runs with limited authority. It can decide what it wants, but it cannot directly control protected hardware or kernel data.",
        example: "A text editor can ask to save a document, but it must request that work through the operating system."
      },
      systemCall: {
        label: "System-Call Boundary",
        description: "The system-call boundary is the controlled crossing point between a user program and protected kernel services.",
        example: "Opening a file, creating a process, or writing to a device crosses this boundary so the operating system can validate the request."
      },
      programExecution: {
        label: "Program Execution",
        description: "Program execution services load, start, stop, and clean up programs.",
        example: "When a shell starts a user program, the operating system creates the process and prepares it to run."
      },
      fileOperations: {
        label: "File Operations",
        description: "File-operation services create, open, read, write, close, and manage file information.",
        example: "A program asks to write output.txt, and the operating system checks access and updates the file system."
      },
      inputOutput: {
        label: "Device Input and Output",
        description: "Device input and output services coordinate safe access to devices such as disks, keyboards, displays, and printers.",
        example: "A program requests device work, and the kernel coordinates drivers, controllers, buffers, and interrupts."
      },
      communication: {
        label: "Communication",
        description: "Communication services let processes exchange information, either on the same machine or across a network.",
        example: "Processes can communicate through message passing, pipes, shared memory, or network connections."
      },
      errorDetection: {
        label: "Error Detection",
        description: "Error-detection services notice failures and return useful status information to programs.",
        example: "If a file does not exist or a device fails, the operating system reports the error instead of silently continuing."
      },
      resourceAllocation: {
        label: "Resource Allocation",
        description: "Resource-allocation services distribute processor time, memory, files, and devices among competing work.",
        example: "The operating system decides which process runs, how memory is assigned, and how device access is shared."
      }
    },
    questions: [
      { prompt: "Which boundary lets a user program request protected kernel services?", answer: "systemCall", hint: "It is the controlled crossing point into the operating system." },
      { prompt: "Which part is closest to the person typing commands or clicking controls?", answer: "shell", hint: "It is the human-facing layer." },
      { prompt: "Which part runs with limited authority and must ask for protected work?", answer: "application", hint: "It is the user-level program." },
      { prompt: "Which service loads, starts, stops, and cleans up programs?", answer: "programExecution", hint: "It is involved when a shell starts a user program." },
      { prompt: "Which service creates, opens, reads, writes, and closes files?", answer: "fileOperations", hint: "It handles named stored data." },
      { prompt: "Which service coordinates safe access to devices?", answer: "inputOutput", hint: "It connects user programs to device work without direct hardware control." },
      { prompt: "Which service lets processes exchange data?", answer: "communication", hint: "It may use messages, shared memory, pipes, or networks." },
      { prompt: "Which service reports failures such as missing files or failed devices?", answer: "errorDetection", hint: "It tells programs when requested work did not succeed." },
      { prompt: "Which service shares processor time, memory, files, and devices among competing work?", answer: "resourceAllocation", hint: "It decides how limited resources are distributed." },
      { prompt: "Which part lets the user launch commands or programs?", answer: "shell", hint: "It is the human-facing command or interface layer." }
    ],
    timeline: [
      {
        title: "The user started a request",
        summary: "A shell or user interface accepted an action and started a user program request.",
        details: [
          "The interface translates human intent into program activity.",
          "The user program can prepare a request, but it still cannot directly touch protected resources."
        ],
        active: ["shell", "application"],
        route: [["shell", "application"]],
        states: { shell: "Command entered", application: "Preparing request", systemCall: "Boundary closed", programExecution: "May start process", fileOperations: "Not requested", inputOutput: "Not requested", communication: "Idle", errorDetection: "Watching later", resourceAllocation: "Ready to assign" }
      },
      {
        title: "The request crossed the protected boundary",
        summary: "The user program used a system call to ask the kernel for a service.",
        details: [
          "The boundary prevents user programs from directly changing protected kernel data.",
          "The operating system checks the request, parameters, and permissions before doing the work."
        ],
        active: ["application", "systemCall", "resourceAllocation"],
        route: [["application", "systemCall"], ["systemCall", "resourceAllocation"]],
        states: { shell: "Waiting for result", application: "Makes system call", systemCall: "Checks request", programExecution: "Possible service", fileOperations: "Possible service", inputOutput: "Possible service", communication: "Possible service", errorDetection: "Ready to report", resourceAllocation: "Allocates kernel work" }
      },
      {
        title: "Program and file services did protected work",
        summary: "The operating system could create a process, open a file, or update stored data on behalf of the user program.",
        details: [
          "Program execution services handle starting and ending processes.",
          "File services protect and organize named data."
        ],
        active: ["programExecution", "fileOperations", "systemCall"],
        route: [["systemCall", "programExecution"], ["systemCall", "fileOperations"]],
        states: { shell: "Still waiting", application: "Blocked or running", systemCall: "Dispatches service", programExecution: "Creates or ends process", fileOperations: "Opens or writes file", inputOutput: "May be needed", communication: "Not used", errorDetection: "Checks result", resourceAllocation: "Assigns memory and processor time" }
      },
      {
        title: "Device and communication services connected the outside world",
        summary: "The operating system coordinated devices and process communication without exposing raw hardware control to user programs.",
        details: [
          "Device input and output services manage device access through kernel-controlled paths.",
          "Communication services let processes exchange data safely and deliberately."
        ],
        active: ["inputOutput", "communication", "resourceAllocation"],
        route: [["systemCall", "inputOutput"], ["systemCall", "communication"], ["resourceAllocation", "inputOutput"]],
        states: { shell: "Waiting for completion", application: "Service in progress", systemCall: "Routes request", programExecution: "Running", fileOperations: "May use storage", inputOutput: "Coordinates device", communication: "Exchanges data", errorDetection: "Checks failures", resourceAllocation: "Shares devices and memory" }
      },
      {
        title: "The result returned to the program",
        summary: "The operating system returned success or an error so the user program could continue.",
        details: [
          "Error reporting is part of making services usable and reliable.",
          "The program receives a result instead of needing to understand every hardware and kernel detail."
        ],
        active: ["errorDetection", "systemCall", "application"],
        route: [["errorDetection", "systemCall"], ["systemCall", "application"]],
        states: { shell: "Shows result if needed", application: "Receives status", systemCall: "Returns to user space", programExecution: "Process continues", fileOperations: "Complete or failed", inputOutput: "Complete or failed", communication: "Complete or failed", errorDetection: "Reports status", resourceAllocation: "Resources released or retained" }
      }
    ]
  },
  distributedSystems: {
    label: "Distributed Systems",
    actionLabel: "Send Request",
    resetTitle: "A service spans several machines",
    resetSummary: "Follow a request across networked computers that coordinate by messages while sharing resources and handling failures.",
    readyTitle: "Ready to send a distributed request",
    readySummary: "Press Send Request to follow how networked machines coordinate through messages.",
    readyDetails: [
      "A distributed system uses multiple computers connected by a network.",
      "Coordination is harder because machines communicate through messages and may fail independently."
    ],
    readyStates: { client: "Starts request", network: "Connects machines", serverA: "Receives work", serverB: "Backup service", messagePassing: "Sends data", sharedResource: "Common data", transparency: "Hides location", reliability: "Handles failure", synchronization: "Keeps order" },
    components: {
      client: {
        label: "Client",
        description: "The client starts a request without needing to know every machine involved in serving it.",
        example: "A user asks for a file or service, and the distributed system decides which machine should respond."
      },
      network: {
        label: "Network",
        description: "The network connects separate computers so they can cooperate as part of one larger system.",
        example: "Messages move across the network between the client, servers, and storage systems."
      },
      serverA: {
        label: "Server A",
        description: "A server is a machine that performs work or stores data for clients or other servers.",
        example: "Server A may handle the request first because it is available or closest."
      },
      serverB: {
        label: "Server B",
        description: "A second server can share load, hold a copy of data, or take over if another server fails.",
        example: "If Server A cannot answer, Server B may continue the service."
      },
      messagePassing: {
        label: "Message Passing",
        description: "Message passing is communication by sending explicit messages between machines or processes.",
        example: "A request message asks for work, and a response message returns the result."
      },
      sharedResource: {
        label: "Shared Resource",
        description: "A shared resource is data, storage, or a service that more than one machine may need to use.",
        example: "Several servers might coordinate access to one shared data set."
      },
      transparency: {
        label: "Transparency",
        description: "Transparency hides distributed-system details so users and programs can act as if they are using one coherent system.",
        example: "The client does not need to know which server actually stored the requested data."
      },
      reliability: {
        label: "Reliability",
        description: "Reliability is the system's ability to keep working when messages are delayed or machines fail.",
        example: "A retry or backup server can keep the service available after one machine stops responding."
      },
      synchronization: {
        label: "Synchronization",
        description: "Synchronization keeps operations ordered or consistent across machines that run independently.",
        example: "Before two servers update shared data, the system must coordinate who writes and when."
      }
    },
    questions: [
      { prompt: "Which part connects separate computers so they can cooperate?", answer: "network", hint: "Messages travel through it." },
      { prompt: "Which communication method sends explicit requests and replies between machines?", answer: "messagePassing", hint: "It packages communication instead of sharing local memory." },
      { prompt: "Which part hides server location and distribution details from the user?", answer: "transparency", hint: "It makes many machines feel like one service." },
      { prompt: "Which part helps the system keep working when a machine or message fails?", answer: "reliability", hint: "Retries and backup servers support it." },
      { prompt: "Which part keeps operations ordered or consistent across machines?", answer: "synchronization", hint: "It prevents independent machines from conflicting over shared state." },
      { prompt: "Which part is data, storage, or a service that multiple machines may need?", answer: "sharedResource", hint: "More than one server may coordinate access to it." },
      { prompt: "Which machine begins the request without needing to know every server involved?", answer: "client", hint: "It is the requester." }
    ],
    timeline: [
      {
        title: "The client sent a request",
        summary: "A client asked for a service without knowing which machine would ultimately handle it.",
        details: [
          "Distributed systems try to make several machines feel like one coherent service.",
          "The client begins with a request, not with direct control over remote machines."
        ],
        active: ["client", "network", "transparency"],
        route: [["client", "network"], ["transparency", "client"]],
        states: { client: "Sends request", network: "Carries request", serverA: "Waiting", serverB: "Waiting", messagePassing: "Request message", sharedResource: "May be needed", transparency: "Hides server choice", reliability: "Not tested yet", synchronization: "Not needed yet" }
      },
      {
        title: "A server received the message",
        summary: "The request traveled through the network as a message and reached a server that could do the work.",
        details: [
          "Distributed systems often communicate by message passing because machines do not share the same local memory.",
          "Messages make the request and response explicit."
        ],
        active: ["network", "messagePassing", "serverA"],
        route: [["network", "messagePassing"], ["messagePassing", "serverA"]],
        states: { client: "Waiting for reply", network: "Delivers message", serverA: "Receives request", serverB: "Standby", messagePassing: "Request delivered", sharedResource: "Checked next", transparency: "Still hides location", reliability: "Monitoring", synchronization: "Not needed yet" }
      },
      {
        title: "Servers coordinated shared data",
        summary: "The server needed a shared resource, so the system coordinated access before returning a result.",
        details: [
          "Shared resources create coordination problems across machines.",
          "Synchronization helps preserve order and consistency."
        ],
        active: ["serverA", "sharedResource", "synchronization"],
        route: [["serverA", "sharedResource"], ["synchronization", "sharedResource"]],
        states: { client: "Waiting", network: "Carries coordination", serverA: "Requests shared data", serverB: "May also need data", messagePassing: "Coordination messages", sharedResource: "Protected access", transparency: "Hides coordination", reliability: "Normal", synchronization: "Orders access" }
      },
      {
        title: "A failure needed a backup path",
        summary: "When one machine or message path became unreliable, the system used another server or retry path.",
        details: [
          "Failures are more common in distributed systems because there are more independent parts.",
          "Reliability mechanisms keep service available despite partial failure."
        ],
        active: ["serverA", "serverB", "reliability", "network"],
        route: [["serverA", "reliability"], ["reliability", "serverB"], ["serverB", "network"]],
        states: { client: "Still expects service", network: "Retries or reroutes", serverA: "Slow or failed", serverB: "Takes over", messagePassing: "Retry message", sharedResource: "Available copy", transparency: "Failure hidden if possible", reliability: "Activates backup", synchronization: "Keeps data aligned" }
      },
      {
        title: "The result returned transparently",
        summary: "The client received a response while the system hid the details of server choice, coordination, and recovery.",
        details: [
          "Transparency improves usability by hiding location and failure-handling details.",
          "The tradeoff is extra coordination cost compared with one local machine."
        ],
        active: ["serverB", "messagePassing", "network", "client", "transparency"],
        route: [["serverB", "messagePassing"], ["messagePassing", "network"], ["network", "client"], ["transparency", "client"]],
        states: { client: "Receives response", network: "Returns reply", serverA: "Recovered or bypassed", serverB: "Completed work", messagePassing: "Response delivered", sharedResource: "Consistent result", transparency: "Hides complexity", reliability: "Service continued", synchronization: "Result ordered" }
      }
    ]
  },
  fileSystem: {
    label: "File System",
    actionLabel: "Trace File",
    resetTitle: "Opening a file",
    resetSummary: "Follow a file request from a path name through directories, metadata, allocation, storage blocks, free-space tracking, and cache.",
    readyTitle: "Ready to trace a file",
    readySummary: "Press Trace File to follow a file request through the file-system structures.",
    readyDetails: [
      "A process starts with a human-readable path name.",
      "The file system must find metadata before it can reach the stored bytes."
    ],
    readyStates: { process: "Requests file", path: "/courses/notes.txt", directory: "Maps name to file", fileControlBlock: "Metadata record", allocation: "Finds blocks", storageBlocks: "File contents", freeSpace: "Unused blocks", cache: "Recent data" },
    components: {
      process: {
        label: "Process",
        description: "The process asks the operating system to open, read, write, or close a file.",
        example: "A text editor requests /courses/notes.txt instead of controlling the storage device directly."
      },
      path: {
        label: "Path Name",
        description: "A path name identifies a file by moving through directory names to a final file name.",
        example: "/courses/notes.txt tells the file system where to begin looking for the file."
      },
      directory: {
        label: "Directory",
        description: "A directory maps human-readable names to internal file records.",
        example: "The courses directory contains an entry connecting notes.txt to its file metadata."
      },
      fileControlBlock: {
        label: "File Control Block",
        description: "A file control block stores metadata such as ownership, size, permissions, timestamps, and block locations.",
        example: "After the directory match, the file control block tells the system where the file data lives."
      },
      allocation: {
        label: "Allocation Method",
        description: "The allocation method describes how file data blocks are located on storage.",
        example: "Indexed allocation can use a table of block numbers instead of requiring every file block to be beside the next one."
      },
      storageBlocks: {
        label: "Storage Blocks",
        description: "Storage blocks hold the actual bytes that make up a file.",
        example: "The notes file contents are read from one or more blocks on the storage device."
      },
      freeSpace: {
        label: "Free Space",
        description: "Free-space tracking records which blocks are available for new or growing files.",
        example: "When the file grows, the system chooses unused blocks from the free-space map."
      },
      cache: {
        label: "File Cache",
        description: "The file cache keeps recently used file data in memory so repeated access is faster.",
        example: "Opening the same notes file again may read from memory instead of the slower storage device."
      }
    },
    questions: [
      { prompt: "Which part maps a file name to an internal file record?", answer: "directory", hint: "It organizes names inside folders." },
      { prompt: "Which part stores file size, ownership, permissions, and block locations?", answer: "fileControlBlock", hint: "It is the metadata record for the file." },
      { prompt: "Which part describes how the file's blocks are found on storage?", answer: "allocation", hint: "It might be contiguous, linked, or indexed." },
      { prompt: "Which part tracks blocks that are still available for new data?", answer: "freeSpace", hint: "It prevents two files from using the same unused block." },
      { prompt: "Which part speeds repeated file access by keeping recent data in memory?", answer: "cache", hint: "It trades memory for speed." },
      { prompt: "Which part holds the actual bytes of the file?", answer: "storageBlocks", hint: "This is where the contents live." }
    ],
    timeline: [
      {
        title: "The process named a file",
        summary: "A process asked the operating system to open a file by path name.",
        details: [
          "The process uses a service call because normal programs should not directly manage storage hardware.",
          "The path gives the file system a starting point for name lookup."
        ],
        active: ["process", "path"],
        route: [["process", "path"]],
        states: { process: "Open request", path: "/courses/notes.txt", directory: "Not searched", fileControlBlock: "Unknown", allocation: "Unknown", storageBlocks: "Not read", freeSpace: "Unchanged", cache: "Checked later" }
      },
      {
        title: "The directory resolved the name",
        summary: "The file system searched directories to connect the path name to an internal file record.",
        details: [
          "Directories are not the file contents; they are maps from names to file metadata.",
          "A successful lookup finds the record that describes the requested file."
        ],
        active: ["path", "directory", "fileControlBlock"],
        route: [["path", "directory"], ["directory", "fileControlBlock"]],
        states: { process: "Waiting", path: "Name matched", directory: "Entry found", fileControlBlock: "Metadata located", allocation: "Next step", storageBlocks: "Not read", freeSpace: "Unchanged", cache: "Checked later" }
      },
      {
        title: "Metadata pointed to storage",
        summary: "The file control block and allocation method identified which storage blocks belong to the file.",
        details: [
          "Metadata explains where the data is, how large it is, and what access is allowed.",
          "Allocation turns the file's logical contents into concrete block locations."
        ],
        active: ["fileControlBlock", "allocation", "storageBlocks"],
        route: [["fileControlBlock", "allocation"], ["allocation", "storageBlocks"]],
        states: { process: "Waiting", path: "Resolved", directory: "Done", fileControlBlock: "Block list read", allocation: "Blocks selected", storageBlocks: "Located", freeSpace: "Available map ready", cache: "May be updated" }
      },
      {
        title: "The data was delivered",
        summary: "The file data was read from blocks, placed in cache, and returned to the process.",
        details: [
          "A cache copy can make later reads faster.",
          "If the file grows, free-space tracking decides which unused blocks can be assigned."
        ],
        active: ["storageBlocks", "cache", "process", "freeSpace"],
        route: [["storageBlocks", "cache"], ["cache", "process"], ["freeSpace", "allocation"]],
        states: { process: "Receives file data", path: "Resolved", directory: "Done", fileControlBlock: "Updated if needed", allocation: "Ready for growth", storageBlocks: "Data read", freeSpace: "Tracks unused blocks", cache: "Copy stored" }
      }
    ]
  },
  startup: {
    label: "System Startup",
    actionLabel: "Start System",
    resetTitle: "Powering on a computer",
    resetSummary: "Follow control from firmware to the boot loader, kernel, hardware discovery, initialization, and user services.",
    readyTitle: "Ready to start",
    readySummary: "Press Start System to follow the handoff from hardware startup to a usable operating system.",
    readyDetails: [
      "Startup begins before the operating system is running.",
      "Each step prepares the next layer to take control."
    ],
    readyStates: { power: "Hardware receives power", firmware: "Runs first", deviceCheck: "Finds hardware", bootLoader: "Finds kernel", kernel: "Core loads", drivers: "Hardware support", services: "Background work", login: "User session ready" },
    components: {
      power: {
        label: "Power On",
        description: "Power on begins the startup sequence by supplying electricity and resetting hardware into a known starting condition.",
        example: "Pressing the power button starts the chain before the operating system has loaded."
      },
      firmware: {
        label: "Firmware",
        description: "Firmware is built-in software that runs before the operating system and starts basic hardware checks.",
        example: "The firmware begins executing from nonvolatile memory immediately after power on."
      },
      deviceCheck: {
        label: "Device Check",
        description: "The device check identifies usable hardware and prepares the machine to load startup code.",
        example: "Memory, storage devices, keyboard, and display hardware may be checked or initialized."
      },
      bootLoader: {
        label: "Boot Loader",
        description: "The boot loader is a small program that finds and loads the operating-system kernel.",
        example: "It may choose which installed operating system or kernel version to start."
      },
      kernel: {
        label: "Kernel",
        description: "The kernel is the core of the operating system; it manages processors, memory, devices, files, and protection.",
        example: "Once loaded, the kernel takes control from the boot loader."
      },
      drivers: {
        label: "Device Drivers",
        description: "Device drivers let the kernel communicate with specific hardware devices.",
        example: "Storage, display, network, and input devices need drivers before they can be used normally."
      },
      services: {
        label: "System Services",
        description: "System services are background programs started by the operating system to provide networking, logging, scheduling, and other support.",
        example: "A service manager starts required services after the kernel is running."
      },
      login: {
        label: "Login",
        description: "Login or session startup makes the system ready for a user to authenticate and run programs.",
        example: "At this point the computer has moved from startup into normal operation."
      }
    },
    questions: [
      { prompt: "Which part runs before the operating system and begins basic hardware checks?", answer: "firmware", hint: "It is stored outside the operating system." },
      { prompt: "Which part finds and loads the operating-system kernel?", answer: "bootLoader", hint: "It hands control to the kernel." },
      { prompt: "Which part is the core of the operating system once loaded?", answer: "kernel", hint: "It manages processors, memory, devices, files, and protection." },
      { prompt: "Which part lets the kernel communicate with specific hardware?", answer: "drivers", hint: "Each one knows details about a device type." },
      { prompt: "Which part starts background support such as networking and logging?", answer: "services", hint: "These run after the kernel is active." },
      { prompt: "Which part makes the machine ready for an authenticated user session?", answer: "login", hint: "This is where normal use begins." }
    ],
    timeline: [
      {
        title: "Power started the chain",
        summary: "The machine received power and hardware moved into a known starting condition.",
        details: [
          "The operating system is not running yet.",
          "The first code must come from firmware stored outside normal storage."
        ],
        active: ["power", "firmware"],
        route: [["power", "firmware"]],
        states: { power: "Startup signal", firmware: "Begins running", deviceCheck: "Waiting", bootLoader: "Not loaded", kernel: "Not loaded", drivers: "Inactive", services: "Stopped", login: "Unavailable" }
      },
      {
        title: "Firmware prepared the machine",
        summary: "Firmware checked hardware and found a bootable device.",
        details: [
          "The firmware does enough hardware setup to continue startup.",
          "It locates startup code that can load the operating system."
        ],
        active: ["firmware", "deviceCheck", "bootLoader"],
        route: [["firmware", "deviceCheck"], ["deviceCheck", "bootLoader"]],
        states: { power: "Stable", firmware: "Hardware initialized", deviceCheck: "Devices found", bootLoader: "Located", kernel: "Not loaded", drivers: "Inactive", services: "Stopped", login: "Unavailable" }
      },
      {
        title: "The boot loader loaded the kernel",
        summary: "The boot loader placed the operating-system kernel into memory and transferred control to it.",
        details: [
          "This is the main handoff from startup code to the operating system.",
          "The kernel can now initialize its own memory, processor, and device structures."
        ],
        active: ["bootLoader", "kernel"],
        route: [["bootLoader", "kernel"]],
        states: { power: "Stable", firmware: "Finished", deviceCheck: "Known hardware", bootLoader: "Hands off control", kernel: "Running", drivers: "Loading next", services: "Stopped", login: "Unavailable" }
      },
      {
        title: "The operating system became usable",
        summary: "The kernel loaded drivers, started services, and presented a login or user session.",
        details: [
          "Drivers connect the kernel to specific devices.",
          "Services and login turn the loaded kernel into a usable working environment."
        ],
        active: ["kernel", "drivers", "services", "login"],
        route: [["kernel", "drivers"], ["kernel", "services"], ["services", "login"]],
        states: { power: "Stable", firmware: "Complete", deviceCheck: "Hardware ready", bootLoader: "Complete", kernel: "Managing system", drivers: "Hardware enabled", services: "Running", login: "Ready" }
      }
    ]
  }
};

const flowDefinitions = {
  processor: {
    container: "machine-diagram",
    points: {
      pc: [22, 14],
      controlUnit: [38, 14],
      instructionRegister: [22, 38],
      memoryAddressRegister: [39, 34],
      memoryDataRegister: [56, 34],
      registers: [24, 64],
      arithmeticUnit: [39, 64],
      memory: [77, 40],
      addressBus: [50, 86],
      dataBus: [50, 93],
      controlBus: [50, 79]
    },
    paths: [
      ["pc", "memoryAddressRegister"],
      ["memoryAddressRegister", "memory"],
      ["memory", "memoryDataRegister"],
      ["memoryDataRegister", "instructionRegister"],
      ["controlUnit", "controlBus"],
      ["registers", "arithmeticUnit"],
      ["arithmeticUnit", "registers"],
      ["registers", "memoryDataRegister"],
      ["memoryDataRegister", "memory"]
    ]
  },
  scheduler: {
    container: "scheduler-diagram",
    points: {
      newState: [13, 44],
      readyState: [36, 44],
      runningState: [62, 44],
      waitingState: [62, 74],
      terminatedState: [86, 44],
      longTermScheduler: [25, 18],
      shortTermScheduler: [50, 18],
      interrupt: [80, 18],
      ioRequest: [37, 74]
    },
    paths: [
      ["newState", "longTermScheduler"],
      ["longTermScheduler", "readyState"],
      ["readyState", "shortTermScheduler"],
      ["shortTermScheduler", "runningState"],
      ["runningState", "ioRequest"],
      ["ioRequest", "waitingState"],
      ["waitingState", "readyState"],
      ["runningState", "interrupt"],
      ["interrupt", "readyState"],
      ["runningState", "terminatedState"]
    ]
  },
  memory: {
    container: "memory-diagram",
    points: {
      virtualAddress: [15, 18],
      addressCache: [43, 18],
      pageTable: [70, 18],
      pageFault: [15, 52],
      physicalAddress: [43, 52],
      physicalMemory: [70, 52],
      backingStore: [31, 81],
      replacementPolicy: [66, 81]
    },
    paths: [
      ["virtualAddress", "addressCache"],
      ["addressCache", "pageTable"],
      ["pageTable", "physicalAddress"],
      ["physicalAddress", "physicalMemory"],
      ["pageTable", "pageFault"],
      ["pageFault", "backingStore"],
      ["replacementPolicy", "physicalMemory"],
      ["backingStore", "physicalMemory"],
      ["physicalMemory", "pageTable"],
      ["pageTable", "addressCache"]
    ]
  },
  deadlock: {
    container: "deadlock-diagram",
    points: {
      processOne: [24, 25],
      processTwo: [76, 25],
      resourceA: [24, 63],
      resourceB: [76, 63],
      requestEdge: [50, 20],
      assignmentEdge: [50, 70],
      circularWait: [50, 50],
      detection: [31, 88],
      prevention: [69, 88]
    },
    paths: [
      ["resourceA", "processOne"],
      ["resourceB", "processTwo"],
      ["processOne", "resourceB"],
      ["processTwo", "resourceA"],
      ["processOne", "circularWait"],
      ["processTwo", "circularWait"],
      ["circularWait", "detection"],
      ["prevention", "circularWait"]
    ]
  },
  protection: {
    container: "protection-diagram",
    points: {
      subject: [17, 20],
      object: [85, 20],
      authentication: [39, 18],
      authorization: [63, 18],
      accessMatrix: [50, 46],
      policy: [28, 76],
      mechanism: [54, 76],
      encryption: [83, 76],
      decision: [52, 91]
    },
    paths: [
      ["subject", "authentication"],
      ["authentication", "authorization"],
      ["authorization", "accessMatrix"],
      ["object", "accessMatrix"],
      ["policy", "mechanism"],
      ["accessMatrix", "mechanism"],
      ["mechanism", "decision"],
      ["encryption", "decision"]
    ]
  },
  io: {
    container: "io-diagram",
    points: {
      process: [24, 20],
      kernel: [36, 20],
      driver: [51, 20],
      controller: [76, 20],
      device: [78, 56],
      interrupt: [60, 56],
      buffer: [24, 82],
      cache: [47, 82],
      spool: [66, 82]
    },
    paths: [
      ["process", "kernel"],
      ["kernel", "driver"],
      ["driver", "controller"],
      ["controller", "device"],
      ["device", "interrupt"],
      ["interrupt", "kernel"],
      ["device", "buffer"],
      ["buffer", "process"],
      ["buffer", "cache"],
      ["kernel", "spool"]
    ]
  },
  concurrency: {
    container: "concurrency-diagram",
    points: {
      process: [16, 19],
      threadA: [42, 19],
      threadB: [78, 19],
      scheduler: [24, 48],
      sharedMemory: [52, 48],
      messagePassing: [78, 48],
      readersWriters: [36, 84],
      starvation: [66, 84]
    },
    paths: [
      ["process", "threadA"],
      ["process", "threadB"],
      ["scheduler", "threadA"],
      ["scheduler", "threadB"],
      ["threadA", "sharedMemory"],
      ["threadB", "sharedMemory"],
      ["threadA", "messagePassing"],
      ["messagePassing", "threadB"],
      ["readersWriters", "sharedMemory"],
      ["readersWriters", "starvation"]
    ]
  },
  storageScheduling: {
    container: "storage-scheduling-diagram",
    points: {
      requestQueue: [16, 19],
      diskHead: [42, 19],
      seekTime: [78, 19],
      firstComeFirstServed: [24, 48],
      shortestSeek: [52, 48],
      scan: [78, 48],
      bandwidth: [36, 84],
      responseTime: [66, 84]
    },
    paths: [
      ["requestQueue", "diskHead"],
      ["requestQueue", "firstComeFirstServed"],
      ["firstComeFirstServed", "seekTime"],
      ["diskHead", "shortestSeek"],
      ["shortestSeek", "seekTime"],
      ["shortestSeek", "responseTime"],
      ["diskHead", "scan"],
      ["scan", "requestQueue"],
      ["seekTime", "bandwidth"],
      ["seekTime", "responseTime"]
    ]
  },
  osServices: {
    container: "os-services-diagram",
    points: {
      shell: [17, 24],
      application: [50, 24],
      systemCall: [83, 24],
      programExecution: [17, 49],
      fileOperations: [50, 49],
      inputOutput: [83, 49],
      communication: [17, 75],
      errorDetection: [50, 75],
      resourceAllocation: [83, 75]
    },
    paths: [
      ["shell", "application"],
      ["application", "systemCall"],
      ["systemCall", "programExecution"],
      ["systemCall", "fileOperations"],
      ["systemCall", "inputOutput"],
      ["systemCall", "communication"],
      ["systemCall", "resourceAllocation"],
      ["inputOutput", "errorDetection"],
      ["fileOperations", "errorDetection"],
      ["errorDetection", "application"]
    ]
  },
  distributedSystems: {
    container: "distributed-systems-diagram",
    points: {
      client: [17, 24],
      network: [50, 24],
      serverA: [83, 24],
      serverB: [17, 49],
      messagePassing: [50, 49],
      sharedResource: [83, 49],
      transparency: [17, 75],
      reliability: [50, 75],
      synchronization: [83, 75]
    },
    paths: [
      ["client", "network"],
      ["network", "messagePassing"],
      ["messagePassing", "serverA"],
      ["serverA", "sharedResource"],
      ["synchronization", "sharedResource"],
      ["serverA", "reliability"],
      ["reliability", "serverB"],
      ["serverB", "network"],
      ["transparency", "client"],
      ["serverB", "messagePassing"]
    ]
  },
  fileSystem: {
    container: "file-system-diagram",
    points: {
      process: [16, 19],
      path: [42, 19],
      directory: [78, 19],
      fileControlBlock: [24, 48],
      allocation: [52, 48],
      storageBlocks: [78, 48],
      freeSpace: [36, 84],
      cache: [66, 84]
    },
    paths: [
      ["process", "path"],
      ["path", "directory"],
      ["directory", "fileControlBlock"],
      ["fileControlBlock", "allocation"],
      ["allocation", "storageBlocks"],
      ["storageBlocks", "cache"],
      ["cache", "process"],
      ["freeSpace", "allocation"]
    ]
  },
  startup: {
    container: "startup-diagram",
    points: {
      power: [16, 19],
      firmware: [42, 19],
      deviceCheck: [78, 19],
      bootLoader: [24, 48],
      kernel: [52, 48],
      drivers: [78, 48],
      services: [36, 84],
      login: [66, 84]
    },
    paths: [
      ["power", "firmware"],
      ["firmware", "deviceCheck"],
      ["deviceCheck", "bootLoader"],
      ["bootLoader", "kernel"],
      ["kernel", "drivers"],
      ["kernel", "services"],
      ["services", "login"]
    ]
  }
};

const storageKey = "operatingSystemsLabProgress.v1";

const state = {
  section: "home",
  mode: "explore",
  step: 0,
  pc: "0x000",
  ir: "-",
  mar: "-",
  mdr: "-",
  alu: "idle",
  registers: { R1: "-", R2: "-", R3: "-" },
  selected: null,
  questionOrder: [],
  questionPosition: 0,
  currentQuestionIndex: 0,
  previousQuestionIndex: null,
  correctAnswers: 0,
  attemptedQuestions: 0,
  cycleTitle: "Ready to begin",
  cycleSummary: "Press Run Next Instruction to fetch the first instruction from memory, decode what it asks for, and carry out its work.",
  cycleDetails: [
    "The Program Counter starts at address 0x000.",
    "Main Memory contains both the instructions and the data values."
  ],
  schedulerStep: 0,
  schedulerSelected: null,
  schedulerQuestionOrder: [],
  schedulerQuestionPosition: 0,
  schedulerCurrentQuestionIndex: 0,
  schedulerPreviousQuestionIndex: null,
  schedulerCorrectAnswers: 0,
  schedulerAttemptedQuestions: 0,
  memoryStep: 0,
  memorySelected: null,
  memoryQuestionOrder: [],
  memoryQuestionPosition: 0,
  memoryCurrentQuestionIndex: 0,
  memoryPreviousQuestionIndex: null,
  memoryCorrectAnswers: 0,
  memoryAttemptedQuestions: 0,
  deadlockStep: 0,
  deadlockSelected: null,
  deadlockQuestionOrder: [],
  deadlockQuestionPosition: 0,
  deadlockCurrentQuestionIndex: 0,
  deadlockPreviousQuestionIndex: null,
  deadlockCorrectAnswers: 0,
  deadlockAttemptedQuestions: 0,
  protectionStep: 0,
  protectionSelected: null,
  protectionQuestionOrder: [],
  protectionQuestionPosition: 0,
  protectionCurrentQuestionIndex: 0,
  protectionPreviousQuestionIndex: null,
  protectionCorrectAnswers: 0,
  protectionAttemptedQuestions: 0,
  ioStep: 0,
  ioSelected: null,
  ioQuestionOrder: [],
  ioQuestionPosition: 0,
  ioCurrentQuestionIndex: 0,
  ioPreviousQuestionIndex: null,
  ioCorrectAnswers: 0,
  ioAttemptedQuestions: 0,
  generic: {
    concurrency: { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 },
    storageScheduling: { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 },
    osServices: { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 },
    distributedSystems: { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 },
    fileSystem: { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 },
    startup: { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 }
  },
  flowVisibility: {
    processor: { current: true, support: true },
    scheduler: { current: true, support: true },
    memory: { current: true, support: true },
    deadlock: { current: true, support: true },
    protection: { current: true, support: true },
    io: { current: true, support: true }
  },
  currentRoutes: {},
  routeTimers: {}
  ,
  challenge: {
    processor: { score: 0, streak: 0, answered: 0, correct: 0 },
    scheduler: { score: 0, streak: 0, answered: 0, correct: 0 },
    memory: { score: 0, streak: 0, answered: 0, correct: 0 },
    deadlock: { score: 0, streak: 0, answered: 0, correct: 0 },
    protection: { score: 0, streak: 0, answered: 0, correct: 0 },
    io: { score: 0, streak: 0, answered: 0, correct: 0 },
    concurrency: { score: 0, streak: 0, answered: 0, correct: 0 },
    storageScheduling: { score: 0, streak: 0, answered: 0, correct: 0 },
    osServices: { score: 0, streak: 0, answered: 0, correct: 0 },
    distributedSystems: { score: 0, streak: 0, answered: 0, correct: 0 },
    fileSystem: { score: 0, streak: 0, answered: 0, correct: 0 },
    startup: { score: 0, streak: 0, answered: 0, correct: 0 }
  },
  missedConcepts: [],
  guidedReviewIndex: 0,
  mixedReview: {
    questionOrder: [],
    questionPosition: 0,
    currentQuestionIndex: 0,
    answered: false,
    score: 0,
    streak: 0,
    answeredCount: 0,
    correctCount: 0
  },
  progressManagerSection: "processor"
};

const el = {
  moduleTabs: document.querySelectorAll(".module-tab"),
  moduleCards: document.querySelectorAll("[data-section-jump]"),
  sectionPanels: document.querySelectorAll("[data-section-panel]"),
  modeBar: document.querySelector(".mode-bar"),
  resetProgressButton: document.getElementById("reset-progress-button"),
  modeButtons: document.querySelectorAll(".mode-button"),
  hotspots: document.querySelectorAll(".hotspot"),
  programList: document.getElementById("program-list"),
  stepButton: document.getElementById("step-button"),
  resetButton: document.getElementById("reset-button"),
  explorePanel: document.getElementById("explore-panel"),
  questionPanel: document.getElementById("question-panel"),
  questionModeLabel: document.getElementById("question-mode-label"),
  questionPrompt: document.getElementById("question-prompt"),
  questionTitle: document.getElementById("question-title"),
  hintButton: document.getElementById("hint-button"),
  nextQuestionButton: document.getElementById("next-question-button"),
  feedback: document.getElementById("feedback"),
  challengeStats: document.getElementById("challenge-stats"),
  challengeScore: document.getElementById("challenge-score"),
  challengeStreak: document.getElementById("challenge-streak"),
  challengeAccuracy: document.getElementById("challenge-accuracy"),
  componentTitle: document.getElementById("component-title"),
  componentDescription: document.getElementById("component-description"),
  componentExample: document.getElementById("component-example"),
  pcValue: document.getElementById("pc-value"),
  irValue: document.getElementById("ir-value"),
  marValue: document.getElementById("mar-value"),
  mdrValue: document.getElementById("mdr-value"),
  aluValue: document.getElementById("alu-value"),
  registerValues: document.getElementById("register-values"),
  memoryValue: document.getElementById("memory-value"),
  phaseLabel: document.getElementById("phase-label"),
  progressFill: document.getElementById("progress-fill"),
  masteryLabel: document.getElementById("mastery-label"),
  masteryScore: document.getElementById("mastery-score"),
  cycleTitle: document.getElementById("cycle-title"),
  cycleSummary: document.getElementById("cycle-summary"),
  cycleDetails: document.getElementById("cycle-details"),
  schedulerHotspots: document.querySelectorAll(".scheduler-hotspot"),
  schedulerStepButton: document.getElementById("scheduler-step-button"),
  schedulerResetButton: document.getElementById("scheduler-reset-button"),
  schedulerExplorePanel: document.getElementById("scheduler-explore-panel"),
  schedulerQuestionPanel: document.getElementById("scheduler-question-panel"),
  schedulerQuestionModeLabel: document.getElementById("scheduler-question-mode-label"),
  schedulerQuestionPrompt: document.getElementById("scheduler-question-prompt"),
  schedulerHintButton: document.getElementById("scheduler-hint-button"),
  schedulerNextQuestionButton: document.getElementById("scheduler-next-question-button"),
  schedulerFeedback: document.getElementById("scheduler-feedback"),
  schedulerChallengeStats: document.getElementById("scheduler-challenge-stats"),
  schedulerChallengeScore: document.getElementById("scheduler-challenge-score"),
  schedulerChallengeStreak: document.getElementById("scheduler-challenge-streak"),
  schedulerChallengeAccuracy: document.getElementById("scheduler-challenge-accuracy"),
  schedulerComponentTitle: document.getElementById("scheduler-component-title"),
  schedulerComponentDescription: document.getElementById("scheduler-component-description"),
  schedulerComponentExample: document.getElementById("scheduler-component-example"),
  schedulerScenarioTitle: document.getElementById("scheduler-scenario-title"),
  schedulerScenarioSummary: document.getElementById("scheduler-scenario-summary"),
  schedulerStepTitle: document.getElementById("scheduler-step-title"),
  schedulerStepSummary: document.getElementById("scheduler-step-summary"),
  schedulerStepDetails: document.getElementById("scheduler-step-details"),
  schedulerProgressFill: document.getElementById("scheduler-progress-fill"),
  readyProcesses: document.getElementById("ready-processes"),
  runningProcess: document.getElementById("running-process"),
  waitingProcess: document.getElementById("waiting-process"),
  terminatedProcess: document.getElementById("terminated-process"),
  memoryHotspots: document.querySelectorAll(".memory-hotspot"),
  memoryStepButton: document.getElementById("memory-step-button"),
  memoryResetButton: document.getElementById("memory-reset-button"),
  memoryExplorePanel: document.getElementById("memory-explore-panel"),
  memoryQuestionPanel: document.getElementById("memory-question-panel"),
  memoryQuestionModeLabel: document.getElementById("memory-question-mode-label"),
  memoryQuestionPrompt: document.getElementById("memory-question-prompt"),
  memoryHintButton: document.getElementById("memory-hint-button"),
  memoryNextQuestionButton: document.getElementById("memory-next-question-button"),
  memoryFeedback: document.getElementById("memory-feedback"),
  memoryChallengeStats: document.getElementById("memory-challenge-stats"),
  memoryChallengeScore: document.getElementById("memory-challenge-score"),
  memoryChallengeStreak: document.getElementById("memory-challenge-streak"),
  memoryChallengeAccuracy: document.getElementById("memory-challenge-accuracy"),
  memoryComponentTitle: document.getElementById("memory-component-title"),
  memoryComponentDescription: document.getElementById("memory-component-description"),
  memoryComponentExample: document.getElementById("memory-component-example"),
  memoryScenarioTitle: document.getElementById("memory-scenario-title"),
  memoryScenarioSummary: document.getElementById("memory-scenario-summary"),
  memoryStepTitle: document.getElementById("memory-step-title"),
  memoryStepSummary: document.getElementById("memory-step-summary"),
  memoryStepDetails: document.getElementById("memory-step-details"),
  memoryProgressFill: document.getElementById("memory-progress-fill"),
  virtualAddressValue: document.getElementById("virtual-address-value"),
  addressCacheValue: document.getElementById("address-cache-value"),
  pageTableValue: document.getElementById("page-table-value"),
  physicalMemoryValue: document.getElementById("physical-memory-value"),
  pageFaultValue: document.getElementById("page-fault-value"),
  replacementPolicyValue: document.getElementById("replacement-policy-value"),
  physicalAddressValue: document.getElementById("physical-address-value"),
  deadlockHotspots: document.querySelectorAll(".deadlock-hotspot"),
  deadlockStepButton: document.getElementById("deadlock-step-button"),
  deadlockResetButton: document.getElementById("deadlock-reset-button"),
  deadlockExplorePanel: document.getElementById("deadlock-explore-panel"),
  deadlockQuestionPanel: document.getElementById("deadlock-question-panel"),
  deadlockQuestionModeLabel: document.getElementById("deadlock-question-mode-label"),
  deadlockQuestionPrompt: document.getElementById("deadlock-question-prompt"),
  deadlockHintButton: document.getElementById("deadlock-hint-button"),
  deadlockNextQuestionButton: document.getElementById("deadlock-next-question-button"),
  deadlockFeedback: document.getElementById("deadlock-feedback"),
  deadlockChallengeStats: document.getElementById("deadlock-challenge-stats"),
  deadlockChallengeScore: document.getElementById("deadlock-challenge-score"),
  deadlockChallengeStreak: document.getElementById("deadlock-challenge-streak"),
  deadlockChallengeAccuracy: document.getElementById("deadlock-challenge-accuracy"),
  deadlockComponentTitle: document.getElementById("deadlock-component-title"),
  deadlockComponentDescription: document.getElementById("deadlock-component-description"),
  deadlockComponentExample: document.getElementById("deadlock-component-example"),
  deadlockScenarioTitle: document.getElementById("deadlock-scenario-title"),
  deadlockScenarioSummary: document.getElementById("deadlock-scenario-summary"),
  deadlockStepTitle: document.getElementById("deadlock-step-title"),
  deadlockStepSummary: document.getElementById("deadlock-step-summary"),
  deadlockStepDetails: document.getElementById("deadlock-step-details"),
  deadlockProgressFill: document.getElementById("deadlock-progress-fill"),
  processOneState: document.getElementById("process-one-state"),
  processTwoState: document.getElementById("process-two-state"),
  resourceAState: document.getElementById("resource-a-state"),
  resourceBState: document.getElementById("resource-b-state"),
  requestEdgeState: document.getElementById("request-edge-state"),
  assignmentEdgeState: document.getElementById("assignment-edge-state"),
  circularWaitState: document.getElementById("circular-wait-state"),
  protectionHotspots: document.querySelectorAll(".protection-hotspot"),
  protectionStepButton: document.getElementById("protection-step-button"),
  protectionResetButton: document.getElementById("protection-reset-button"),
  protectionExplorePanel: document.getElementById("protection-explore-panel"),
  protectionQuestionPanel: document.getElementById("protection-question-panel"),
  protectionQuestionModeLabel: document.getElementById("protection-question-mode-label"),
  protectionQuestionPrompt: document.getElementById("protection-question-prompt"),
  protectionHintButton: document.getElementById("protection-hint-button"),
  protectionNextQuestionButton: document.getElementById("protection-next-question-button"),
  protectionFeedback: document.getElementById("protection-feedback"),
  protectionChallengeStats: document.getElementById("protection-challenge-stats"),
  protectionChallengeScore: document.getElementById("protection-challenge-score"),
  protectionChallengeStreak: document.getElementById("protection-challenge-streak"),
  protectionChallengeAccuracy: document.getElementById("protection-challenge-accuracy"),
  protectionComponentTitle: document.getElementById("protection-component-title"),
  protectionComponentDescription: document.getElementById("protection-component-description"),
  protectionComponentExample: document.getElementById("protection-component-example"),
  protectionScenarioTitle: document.getElementById("protection-scenario-title"),
  protectionScenarioSummary: document.getElementById("protection-scenario-summary"),
  protectionStepTitle: document.getElementById("protection-step-title"),
  protectionStepSummary: document.getElementById("protection-step-summary"),
  protectionStepDetails: document.getElementById("protection-step-details"),
  protectionProgressFill: document.getElementById("protection-progress-fill"),
  subjectState: document.getElementById("subject-state"),
  objectState: document.getElementById("object-state"),
  authenticationState: document.getElementById("authentication-state"),
  authorizationState: document.getElementById("authorization-state"),
  accessMatrixState: document.getElementById("access-matrix-state"),
  policyState: document.getElementById("policy-state"),
  mechanismState: document.getElementById("mechanism-state"),
  encryptionState: document.getElementById("encryption-state"),
  decisionState: document.getElementById("decision-state"),
  ioHotspots: document.querySelectorAll(".io-hotspot"),
  ioStepButton: document.getElementById("io-step-button"),
  ioResetButton: document.getElementById("io-reset-button"),
  ioExplorePanel: document.getElementById("io-explore-panel"),
  ioQuestionPanel: document.getElementById("io-question-panel"),
  ioQuestionModeLabel: document.getElementById("io-question-mode-label"),
  ioQuestionPrompt: document.getElementById("io-question-prompt"),
  ioHintButton: document.getElementById("io-hint-button"),
  ioNextQuestionButton: document.getElementById("io-next-question-button"),
  ioFeedback: document.getElementById("io-feedback"),
  ioChallengeStats: document.getElementById("io-challenge-stats"),
  ioChallengeScore: document.getElementById("io-challenge-score"),
  ioChallengeStreak: document.getElementById("io-challenge-streak"),
  ioChallengeAccuracy: document.getElementById("io-challenge-accuracy"),
  ioComponentTitle: document.getElementById("io-component-title"),
  ioComponentDescription: document.getElementById("io-component-description"),
  ioComponentExample: document.getElementById("io-component-example"),
  ioScenarioTitle: document.getElementById("io-scenario-title"),
  ioScenarioSummary: document.getElementById("io-scenario-summary"),
  ioStepTitle: document.getElementById("io-step-title"),
  ioStepSummary: document.getElementById("io-step-summary"),
  ioStepDetails: document.getElementById("io-step-details"),
  ioProgressFill: document.getElementById("io-progress-fill"),
  ioProcessState: document.getElementById("io-process-state"),
  ioKernelState: document.getElementById("io-kernel-state"),
  ioDriverState: document.getElementById("io-driver-state"),
  ioControllerState: document.getElementById("io-controller-state"),
  ioDeviceState: document.getElementById("io-device-state"),
  ioInterruptState: document.getElementById("io-interrupt-state"),
  ioBufferState: document.getElementById("io-buffer-state"),
  ioCacheState: document.getElementById("io-cache-state"),
  ioSpoolState: document.getElementById("io-spool-state"),
  genericSections: document.querySelectorAll("[data-generic-lab]"),
  replayButtons: {
    processor: document.getElementById("replay-processor-route"),
    scheduler: document.getElementById("replay-scheduler-route"),
    memory: document.getElementById("replay-memory-route"),
    deadlock: document.getElementById("replay-deadlock-route"),
    protection: document.getElementById("replay-protection-route"),
    io: document.getElementById("replay-io-route")
  },
  homeProgress: {
    processor: document.getElementById("home-progress-processor"),
    scheduler: document.getElementById("home-progress-scheduler"),
    memory: document.getElementById("home-progress-memory"),
    io: document.getElementById("home-progress-io"),
    deadlock: document.getElementById("home-progress-deadlock"),
    protection: document.getElementById("home-progress-protection"),
    concurrency: document.getElementById("home-progress-concurrency"),
    storageScheduling: document.getElementById("home-progress-storageScheduling"),
    osServices: document.getElementById("home-progress-osServices"),
    distributedSystems: document.getElementById("home-progress-distributedSystems"),
    fileSystem: document.getElementById("home-progress-fileSystem"),
    startup: document.getElementById("home-progress-startup")
  },
  missedList: document.getElementById("missed-list"),
  mixedReviewSection: document.getElementById("mixed-review-section"),
  mixedReviewPrompt: document.getElementById("mixed-review-prompt"),
  mixedReviewChoices: document.getElementById("mixed-review-choices"),
  mixedReviewHintButton: document.getElementById("mixed-review-hint-button"),
  mixedReviewNextButton: document.getElementById("mixed-review-next-button"),
  mixedReviewFeedback: document.getElementById("mixed-review-feedback"),
  mixedReviewScore: document.getElementById("mixed-review-score"),
  mixedReviewStreak: document.getElementById("mixed-review-streak"),
  mixedReviewAccuracy: document.getElementById("mixed-review-accuracy"),
  sectionProgressSelect: document.getElementById("section-progress-select"),
  sectionProgressLabel: document.getElementById("section-progress-label"),
  sectionProgressScore: document.getElementById("section-progress-score"),
  sectionProgressFill: document.getElementById("section-progress-fill"),
  resetSectionProgressButton: document.getElementById("reset-section-progress-button"),
  sectionProgressFeedback: document.getElementById("section-progress-feedback")
};

function init() {
  loadProgress();
  resetQuestionOrder();
  resetSchedulerQuestionOrder();
  resetMemoryQuestionOrder();
  resetDeadlockQuestionOrder();
  resetProtectionQuestionOrder();
  resetIoQuestionOrder();
  resetGenericQuestionOrders();
  resetMixedReviewOrder();
  setupCausalityLayers();
  el.modeBar.classList.toggle("hidden", state.section === "home");
  renderProgram();
  bindEvents();
  el.moduleTabs.forEach((button) => button.classList.toggle("active", button.dataset.section === state.section));
  document.querySelectorAll("[data-section-panel]").forEach((panel) => {
    const isHidden = panel.dataset.sectionPanel !== state.section;
    panel.classList.toggle("hidden", isHidden);
    panel.toggleAttribute("hidden", isHidden);
  });
  render();
  renderScheduler();
  renderMemory();
  renderDeadlock();
  renderProtection();
  renderIo();
  renderGenericLabs();
  renderMixedReview();
  renderSectionProgressPanel();
  renderMissedConcepts();
  saveProgress();
}

function setupCausalityLayers() {
  Object.entries(flowDefinitions).forEach(([section, definition]) => {
    const container = document.getElementById(definition.container);
    if (!container) return;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("causality-layer");
    svg.dataset.flowSection = section;
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");

    definition.paths.forEach(([from, to], index) => {
      const start = definition.points[from];
      const end = definition.points[to];
      const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
      line.classList.add("flow-line");
      if (index % 2 === 1) line.classList.add("secondary");
      line.dataset.from = from;
      line.dataset.to = to;
      line.setAttribute("d", curvedPath(start, end));
      svg.appendChild(line);
    });

    container.prepend(svg);
  });
}

function curvedPath(start, end) {
  const [x1, y1] = start;
  const [x2, y2] = end;
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const curve = Math.min(10, Math.max(4, Math.abs(x2 - x1) / 4 + Math.abs(y2 - y1) / 6));
  const controlX = midX;
  const controlY = midY - curve;
  return `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`;
}

function setRoute(section, activePairs) {
  state.currentRoutes[section] = activePairs;
  const layer = document.querySelector(`[data-flow-section="${section}"]`);
  if (!layer) return;
  layer.querySelectorAll(".flow-line").forEach((line) => line.classList.remove("active"));
}

function replayRoute(section) {
  const layer = document.querySelector(`[data-flow-section="${section}"]`);
  const activePairs = state.currentRoutes[section] || [];
  if (!layer || activePairs.length === 0) return;

  window.clearTimeout(state.routeTimers[section]);
  const activeKeys = new Set(activePairs.map(([from, to]) => `${from}->${to}`));
  layer.querySelectorAll(".flow-line").forEach((line) => {
    const key = `${line.dataset.from}->${line.dataset.to}`;
    line.classList.toggle("active", activeKeys.has(key));
  });
  state.routeTimers[section] = window.setTimeout(() => {
    layer.querySelectorAll(".flow-line").forEach((line) => line.classList.remove("active"));
  }, 1500);
}

function bindEvents() {
  el.moduleTabs.forEach((button) => {
    button.addEventListener("click", () => setSection(button.dataset.section));
  });

  el.moduleCards.forEach((button) => {
    button.addEventListener("click", () => setSection(button.dataset.sectionJump));
  });

  document.addEventListener("click", (event) => {
    const navButton = event.target.closest("[data-section], [data-section-jump]");
    if (!navButton) return;
    const section = navButton.dataset.section || navButton.dataset.sectionJump;
    if (section) setSection(section);
  });

  el.missedList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.reviewSection) setSection(button.dataset.reviewSection);
    if (button.dataset.guidedAction) handleGuidedReviewAction(button.dataset.guidedAction, button.dataset.reviewKey);
  });

  el.resetProgressButton.addEventListener("click", resetSavedProgress);
  el.sectionProgressSelect.addEventListener("change", () => {
    state.progressManagerSection = el.sectionProgressSelect.value;
    el.sectionProgressFeedback.textContent = "";
    renderSectionProgressPanel();
    saveProgress();
  });
  el.resetSectionProgressButton.addEventListener("click", resetSelectedSectionProgress);
  el.mixedReviewChoices.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mixed-answer]");
    if (button) answerMixedReview(button.dataset.mixedAnswer);
  });
  el.mixedReviewHintButton.addEventListener("click", showMixedReviewHint);
  el.mixedReviewNextButton.addEventListener("click", nextMixedReviewQuestion);

  el.modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  el.hotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => handleHotspotClick(hotspot.dataset.component));
  });

  el.stepButton.addEventListener("click", stepCycle);
  el.resetButton.addEventListener("click", resetSimulation);
  el.hintButton.addEventListener("click", showHint);
  el.nextQuestionButton.addEventListener("click", nextQuestion);

  el.schedulerHotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => handleSchedulerHotspotClick(hotspot.dataset.schedulerComponent));
  });

  el.schedulerStepButton.addEventListener("click", advanceScheduler);
  el.schedulerResetButton.addEventListener("click", resetScheduler);
  el.schedulerHintButton.addEventListener("click", showSchedulerHint);
  el.schedulerNextQuestionButton.addEventListener("click", nextSchedulerQuestion);

  el.memoryHotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => handleMemoryHotspotClick(hotspot.dataset.memoryComponent));
  });

  el.memoryStepButton.addEventListener("click", advanceMemory);
  el.memoryResetButton.addEventListener("click", resetMemory);
  el.memoryHintButton.addEventListener("click", showMemoryHint);
  el.memoryNextQuestionButton.addEventListener("click", nextMemoryQuestion);

  el.deadlockHotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => handleDeadlockHotspotClick(hotspot.dataset.deadlockComponent));
  });

  el.deadlockStepButton.addEventListener("click", advanceDeadlock);
  el.deadlockResetButton.addEventListener("click", resetDeadlock);
  el.deadlockHintButton.addEventListener("click", showDeadlockHint);
  el.deadlockNextQuestionButton.addEventListener("click", nextDeadlockQuestion);

  el.protectionHotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => handleProtectionHotspotClick(hotspot.dataset.protectionComponent));
  });

  el.protectionStepButton.addEventListener("click", advanceProtection);
  el.protectionResetButton.addEventListener("click", resetProtection);
  el.protectionHintButton.addEventListener("click", showProtectionHint);
  el.protectionNextQuestionButton.addEventListener("click", nextProtectionQuestion);

  el.ioHotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", () => handleIoHotspotClick(hotspot.dataset.ioComponent));
  });

  el.ioStepButton.addEventListener("click", advanceIo);
  el.ioResetButton.addEventListener("click", resetIo);
  el.ioHintButton.addEventListener("click", showIoHint);
  el.ioNextQuestionButton.addEventListener("click", nextIoQuestion);

  el.genericSections.forEach((sectionEl) => {
    const section = sectionEl.dataset.genericLab;
    sectionEl.querySelectorAll("[data-generic-component]").forEach((hotspot) => {
      hotspot.addEventListener("click", () => handleGenericHotspotClick(section, hotspot.dataset.genericComponent));
    });
    sectionEl.querySelector('[data-generic-action="step"]').addEventListener("click", () => advanceGeneric(section));
    sectionEl.querySelector('[data-generic-action="reset"]').addEventListener("click", () => resetGeneric(section));
    sectionEl.querySelector('[data-generic-action="hint"]').addEventListener("click", () => showGenericHint(section));
    sectionEl.querySelector('[data-generic-action="next"]').addEventListener("click", () => nextGenericQuestion(section));
    sectionEl.querySelector('[data-generic-action="replay"]').addEventListener("click", () => replayRoute(section));
  });

  Object.entries(el.replayButtons).forEach(([section, button]) => {
    button.addEventListener("click", () => replayRoute(section));
  });
}

function setSection(section) {
  if (!section) return;
  state.section = section;
  state.selected = null;
  state.schedulerSelected = null;
  state.memorySelected = null;
  state.deadlockSelected = null;
  state.protectionSelected = null;
  state.ioSelected = null;
  Object.values(state.generic).forEach((genericState) => {
    genericState.selected = null;
  });
  el.moduleTabs.forEach((button) => button.classList.toggle("active", button.dataset.section === section));
  document.querySelectorAll("[data-section-panel]").forEach((panel) => {
    const isHidden = panel.dataset.sectionPanel !== section;
    panel.classList.toggle("hidden", isHidden);
    panel.toggleAttribute("hidden", isHidden);
  });
  el.modeBar.classList.toggle("hidden", section === "home");
  updateModePanels();
  updateMastery();
  saveProgress();
}

function renderProgram() {
  el.programList.innerHTML = program
    .map((instruction, index) => `
      <li data-index="${index}">
        <code>${instruction.address}: ${instruction.text}</code>
        <span>${instruction.plainText}</span>
      </li>
    `)
    .join("");
}

function setMode(mode) {
  state.mode = mode;
  state.selected = null;
  state.schedulerSelected = null;
  state.memorySelected = null;
  state.deadlockSelected = null;
  state.protectionSelected = null;
  state.ioSelected = null;
  Object.values(state.generic).forEach((genericState) => {
    genericState.selected = null;
  });
  clearFeedback();
  clearSchedulerFeedback();
  clearMemoryFeedback();
  clearDeadlockFeedback();
  clearProtectionFeedback();
  clearIoFeedback();
  el.modeButtons.forEach((button) => button.classList.toggle("active", button.dataset.mode === mode));
  updateModePanels();
  render();
  renderScheduler();
  renderMemory();
  renderDeadlock();
  renderProtection();
  renderIo();
  renderGenericLabs();
}

function updateModePanels() {
  el.explorePanel.classList.toggle("hidden", state.mode !== "explore");
  el.questionPanel.classList.toggle("hidden", state.mode === "explore");
  el.schedulerExplorePanel.classList.toggle("hidden", state.mode !== "explore");
  el.schedulerQuestionPanel.classList.toggle("hidden", state.mode === "explore");
  el.memoryExplorePanel.classList.toggle("hidden", state.mode !== "explore");
  el.memoryQuestionPanel.classList.toggle("hidden", state.mode === "explore");
  el.deadlockExplorePanel.classList.toggle("hidden", state.mode !== "explore");
  el.deadlockQuestionPanel.classList.toggle("hidden", state.mode === "explore");
  el.protectionExplorePanel.classList.toggle("hidden", state.mode !== "explore");
  el.protectionQuestionPanel.classList.toggle("hidden", state.mode === "explore");
  el.ioExplorePanel.classList.toggle("hidden", state.mode !== "explore");
  el.ioQuestionPanel.classList.toggle("hidden", state.mode === "explore");
  el.genericSections.forEach((sectionEl) => {
    sectionEl.querySelector('[data-generic-panel="explore"]').classList.toggle("hidden", state.mode !== "explore");
    sectionEl.querySelector('[data-generic-panel="question"]').classList.toggle("hidden", state.mode === "explore");
  });
  updateChallengeUi();
  if (state.mode !== "explore") {
    el.questionModeLabel.textContent = state.mode === "practice" ? "Practice" : "Challenge";
    el.questionTitle.textContent = state.mode === "practice" ? "Find the component" : "Mission check";
    el.schedulerQuestionModeLabel.textContent = state.mode === "practice" ? "Practice" : "Challenge";
    el.memoryQuestionModeLabel.textContent = state.mode === "practice" ? "Practice" : "Challenge";
    el.deadlockQuestionModeLabel.textContent = state.mode === "practice" ? "Practice" : "Challenge";
    el.protectionQuestionModeLabel.textContent = state.mode === "practice" ? "Practice" : "Challenge";
    el.ioQuestionModeLabel.textContent = state.mode === "practice" ? "Practice" : "Challenge";
    renderQuestion();
    renderSchedulerQuestion();
    renderMemoryQuestion();
    renderDeadlockQuestion();
    renderProtectionQuestion();
    renderIoQuestion();
    Object.keys(genericLabData).forEach(renderGenericQuestion);
  }
}

function updateChallengeUi() {
  const isChallenge = state.mode === "challenge";
  [
    el.hintButton,
    el.schedulerHintButton,
    el.memoryHintButton,
    el.deadlockHintButton,
    el.protectionHintButton,
    el.ioHintButton,
    ...Array.from(el.genericSections).map((sectionEl) => sectionEl.querySelector('[data-generic-action="hint"]'))
  ].forEach((button) => button.classList.toggle("hidden", isChallenge));

  [
    el.challengeStats,
    el.schedulerChallengeStats,
    el.memoryChallengeStats,
    el.deadlockChallengeStats,
    el.protectionChallengeStats,
    el.ioChallengeStats,
    ...Array.from(el.genericSections).map((sectionEl) => sectionEl.querySelector('[data-generic-panel="challengeStats"]'))
  ].forEach((panel) => panel.classList.toggle("hidden", !isChallenge));

  renderChallengeStats();
}

function handleHotspotClick(id) {
  state.selected = id;
  if (state.mode === "explore") {
    showComponent(id);
  } else {
    answerQuestion(id);
  }
  renderHotspots();
}

function showComponent(id) {
  const component = components[id];
  el.componentTitle.textContent = component.label;
  el.componentDescription.textContent = component.description;
  el.componentExample.textContent = component.example;
}

function renderQuestion() {
  const question = getCurrentQuestion();
  el.questionPrompt.textContent = question.prompt;
  clearFeedback();
}

function answerQuestion(id) {
  const question = getCurrentQuestion();
  const correct = id === question.answer;
  state.attemptedQuestions += 1;
  recordChallengeAnswer("processor", correct, question, components);
  if (correct) {
    state.correctAnswers += 1;
    el.feedback.textContent = `Correct. ${components[id].example}`;
    el.feedback.className = "feedback good";
  } else {
    el.feedback.textContent = `Not quite. You clicked ${components[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    el.feedback.className = "feedback bad";
  }
  renderHotspots(id, correct);
  updateMastery();
}

function showHint() {
  const question = getCurrentQuestion();
  el.feedback.textContent = question.hint;
  el.feedback.className = "feedback";
}

function nextQuestion() {
  state.previousQuestionIndex = state.currentQuestionIndex;
  state.questionPosition += 1;
  if (state.questionPosition >= state.questionOrder.length) {
    resetQuestionOrder(state.previousQuestionIndex);
  } else {
    state.currentQuestionIndex = state.questionOrder[state.questionPosition];
  }
  state.selected = null;
  renderQuestion();
  renderHotspots();
}

function getCurrentQuestion() {
  return questions[state.currentQuestionIndex];
}

function resetQuestionOrder(avoidFirstIndex = null) {
  state.questionOrder = shuffleQuestions();
  if (avoidFirstIndex !== null && state.questionOrder[0] === avoidFirstIndex && state.questionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (state.questionOrder.length - 1)) + 1;
    [state.questionOrder[0], state.questionOrder[swapIndex]] = [state.questionOrder[swapIndex], state.questionOrder[0]];
  }
  state.questionPosition = 0;
  state.currentQuestionIndex = state.questionOrder[0];
}

function shuffleQuestions() {
  const order = questions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function handleSchedulerHotspotClick(id) {
  state.schedulerSelected = id;
  if (state.mode === "explore") {
    showSchedulerComponent(id);
  } else {
    answerSchedulerQuestion(id);
  }
  renderSchedulerHotspots();
}

function showSchedulerComponent(id) {
  const component = schedulerComponents[id];
  el.schedulerComponentTitle.textContent = component.label;
  el.schedulerComponentDescription.textContent = component.description;
  el.schedulerComponentExample.textContent = component.example;
}

function renderSchedulerQuestion() {
  const question = getCurrentSchedulerQuestion();
  el.schedulerQuestionPrompt.textContent = question.prompt;
  clearSchedulerFeedback();
}

function answerSchedulerQuestion(id) {
  const question = getCurrentSchedulerQuestion();
  const correct = id === question.answer;
  state.schedulerAttemptedQuestions += 1;
  recordChallengeAnswer("scheduler", correct, question, schedulerComponents);
  if (correct) {
    state.schedulerCorrectAnswers += 1;
    el.schedulerFeedback.textContent = `Correct. ${schedulerComponents[id].example}`;
    el.schedulerFeedback.className = "feedback good";
  } else {
    el.schedulerFeedback.textContent = `Not quite. You clicked ${schedulerComponents[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    el.schedulerFeedback.className = "feedback bad";
  }
  renderSchedulerHotspots(id, correct);
  updateMastery();
}

function showSchedulerHint() {
  const question = getCurrentSchedulerQuestion();
  el.schedulerFeedback.textContent = question.hint;
  el.schedulerFeedback.className = "feedback";
}

function nextSchedulerQuestion() {
  state.schedulerPreviousQuestionIndex = state.schedulerCurrentQuestionIndex;
  state.schedulerQuestionPosition += 1;
  if (state.schedulerQuestionPosition >= state.schedulerQuestionOrder.length) {
    resetSchedulerQuestionOrder(state.schedulerPreviousQuestionIndex);
  } else {
    state.schedulerCurrentQuestionIndex = state.schedulerQuestionOrder[state.schedulerQuestionPosition];
  }
  state.schedulerSelected = null;
  renderSchedulerQuestion();
  renderSchedulerHotspots();
}

function getCurrentSchedulerQuestion() {
  return schedulerQuestions[state.schedulerCurrentQuestionIndex];
}

function resetSchedulerQuestionOrder(avoidFirstIndex = null) {
  state.schedulerQuestionOrder = shuffleSchedulerQuestions();
  if (avoidFirstIndex !== null && state.schedulerQuestionOrder[0] === avoidFirstIndex && state.schedulerQuestionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (state.schedulerQuestionOrder.length - 1)) + 1;
    [state.schedulerQuestionOrder[0], state.schedulerQuestionOrder[swapIndex]] = [state.schedulerQuestionOrder[swapIndex], state.schedulerQuestionOrder[0]];
  }
  state.schedulerQuestionPosition = 0;
  state.schedulerCurrentQuestionIndex = state.schedulerQuestionOrder[0];
}

function shuffleSchedulerQuestions() {
  const order = schedulerQuestions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function handleMemoryHotspotClick(id) {
  state.memorySelected = id;
  if (state.mode === "explore") {
    showMemoryComponent(id);
  } else {
    answerMemoryQuestion(id);
  }
  renderMemoryHotspots();
}

function showMemoryComponent(id) {
  const component = memoryComponents[id];
  el.memoryComponentTitle.textContent = component.label;
  el.memoryComponentDescription.textContent = component.description;
  el.memoryComponentExample.textContent = component.example;
}

function renderMemoryQuestion() {
  const question = getCurrentMemoryQuestion();
  el.memoryQuestionPrompt.textContent = question.prompt;
  clearMemoryFeedback();
}

function answerMemoryQuestion(id) {
  const question = getCurrentMemoryQuestion();
  const correct = id === question.answer;
  state.memoryAttemptedQuestions += 1;
  recordChallengeAnswer("memory", correct, question, memoryComponents);
  if (correct) {
    state.memoryCorrectAnswers += 1;
    el.memoryFeedback.textContent = `Correct. ${memoryComponents[id].example}`;
    el.memoryFeedback.className = "feedback good";
  } else {
    el.memoryFeedback.textContent = `Not quite. You clicked ${memoryComponents[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    el.memoryFeedback.className = "feedback bad";
  }
  renderMemoryHotspots(id, correct);
  updateMastery();
}

function showMemoryHint() {
  const question = getCurrentMemoryQuestion();
  el.memoryFeedback.textContent = question.hint;
  el.memoryFeedback.className = "feedback";
}

function nextMemoryQuestion() {
  state.memoryPreviousQuestionIndex = state.memoryCurrentQuestionIndex;
  state.memoryQuestionPosition += 1;
  if (state.memoryQuestionPosition >= state.memoryQuestionOrder.length) {
    resetMemoryQuestionOrder(state.memoryPreviousQuestionIndex);
  } else {
    state.memoryCurrentQuestionIndex = state.memoryQuestionOrder[state.memoryQuestionPosition];
  }
  state.memorySelected = null;
  renderMemoryQuestion();
  renderMemoryHotspots();
}

function getCurrentMemoryQuestion() {
  return memoryQuestions[state.memoryCurrentQuestionIndex];
}

function resetMemoryQuestionOrder(avoidFirstIndex = null) {
  state.memoryQuestionOrder = shuffleMemoryQuestions();
  if (avoidFirstIndex !== null && state.memoryQuestionOrder[0] === avoidFirstIndex && state.memoryQuestionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (state.memoryQuestionOrder.length - 1)) + 1;
    [state.memoryQuestionOrder[0], state.memoryQuestionOrder[swapIndex]] = [state.memoryQuestionOrder[swapIndex], state.memoryQuestionOrder[0]];
  }
  state.memoryQuestionPosition = 0;
  state.memoryCurrentQuestionIndex = state.memoryQuestionOrder[0];
}

function shuffleMemoryQuestions() {
  const order = memoryQuestions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function handleDeadlockHotspotClick(id) {
  state.deadlockSelected = id;
  if (state.mode === "explore") {
    showDeadlockComponent(id);
  } else {
    answerDeadlockQuestion(id);
  }
  renderDeadlockHotspots();
}

function showDeadlockComponent(id) {
  const component = deadlockComponents[id];
  el.deadlockComponentTitle.textContent = component.label;
  el.deadlockComponentDescription.textContent = component.description;
  el.deadlockComponentExample.textContent = component.example;
}

function renderDeadlockQuestion() {
  const question = getCurrentDeadlockQuestion();
  el.deadlockQuestionPrompt.textContent = question.prompt;
  clearDeadlockFeedback();
}

function answerDeadlockQuestion(id) {
  const question = getCurrentDeadlockQuestion();
  const correct = id === question.answer;
  state.deadlockAttemptedQuestions += 1;
  recordChallengeAnswer("deadlock", correct, question, deadlockComponents);
  if (correct) {
    state.deadlockCorrectAnswers += 1;
    el.deadlockFeedback.textContent = `Correct. ${deadlockComponents[id].example}`;
    el.deadlockFeedback.className = "feedback good";
  } else {
    el.deadlockFeedback.textContent = `Not quite. You clicked ${deadlockComponents[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    el.deadlockFeedback.className = "feedback bad";
  }
  renderDeadlockHotspots(id, correct);
  updateMastery();
}

function showDeadlockHint() {
  const question = getCurrentDeadlockQuestion();
  el.deadlockFeedback.textContent = question.hint;
  el.deadlockFeedback.className = "feedback";
}

function nextDeadlockQuestion() {
  state.deadlockPreviousQuestionIndex = state.deadlockCurrentQuestionIndex;
  state.deadlockQuestionPosition += 1;
  if (state.deadlockQuestionPosition >= state.deadlockQuestionOrder.length) {
    resetDeadlockQuestionOrder(state.deadlockPreviousQuestionIndex);
  } else {
    state.deadlockCurrentQuestionIndex = state.deadlockQuestionOrder[state.deadlockQuestionPosition];
  }
  state.deadlockSelected = null;
  renderDeadlockQuestion();
  renderDeadlockHotspots();
}

function getCurrentDeadlockQuestion() {
  return deadlockQuestions[state.deadlockCurrentQuestionIndex];
}

function resetDeadlockQuestionOrder(avoidFirstIndex = null) {
  state.deadlockQuestionOrder = shuffleDeadlockQuestions();
  if (avoidFirstIndex !== null && state.deadlockQuestionOrder[0] === avoidFirstIndex && state.deadlockQuestionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (state.deadlockQuestionOrder.length - 1)) + 1;
    [state.deadlockQuestionOrder[0], state.deadlockQuestionOrder[swapIndex]] = [state.deadlockQuestionOrder[swapIndex], state.deadlockQuestionOrder[0]];
  }
  state.deadlockQuestionPosition = 0;
  state.deadlockCurrentQuestionIndex = state.deadlockQuestionOrder[0];
}

function shuffleDeadlockQuestions() {
  const order = deadlockQuestions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function handleProtectionHotspotClick(id) {
  state.protectionSelected = id;
  if (state.mode === "explore") {
    showProtectionComponent(id);
  } else {
    answerProtectionQuestion(id);
  }
  renderProtectionHotspots();
}

function showProtectionComponent(id) {
  const component = protectionComponents[id];
  el.protectionComponentTitle.textContent = component.label;
  el.protectionComponentDescription.textContent = component.description;
  el.protectionComponentExample.textContent = component.example;
}

function renderProtectionQuestion() {
  const question = getCurrentProtectionQuestion();
  el.protectionQuestionPrompt.textContent = question.prompt;
  clearProtectionFeedback();
}

function answerProtectionQuestion(id) {
  const question = getCurrentProtectionQuestion();
  const correct = id === question.answer;
  state.protectionAttemptedQuestions += 1;
  recordChallengeAnswer("protection", correct, question, protectionComponents);
  if (correct) {
    state.protectionCorrectAnswers += 1;
    el.protectionFeedback.textContent = `Correct. ${protectionComponents[id].example}`;
    el.protectionFeedback.className = "feedback good";
  } else {
    el.protectionFeedback.textContent = `Not quite. You clicked ${protectionComponents[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    el.protectionFeedback.className = "feedback bad";
  }
  renderProtectionHotspots(id, correct);
  updateMastery();
}

function showProtectionHint() {
  const question = getCurrentProtectionQuestion();
  el.protectionFeedback.textContent = question.hint;
  el.protectionFeedback.className = "feedback";
}

function nextProtectionQuestion() {
  state.protectionPreviousQuestionIndex = state.protectionCurrentQuestionIndex;
  state.protectionQuestionPosition += 1;
  if (state.protectionQuestionPosition >= state.protectionQuestionOrder.length) {
    resetProtectionQuestionOrder(state.protectionPreviousQuestionIndex);
  } else {
    state.protectionCurrentQuestionIndex = state.protectionQuestionOrder[state.protectionQuestionPosition];
  }
  state.protectionSelected = null;
  renderProtectionQuestion();
  renderProtectionHotspots();
}

function getCurrentProtectionQuestion() {
  return protectionQuestions[state.protectionCurrentQuestionIndex];
}

function resetProtectionQuestionOrder(avoidFirstIndex = null) {
  state.protectionQuestionOrder = shuffleProtectionQuestions();
  if (avoidFirstIndex !== null && state.protectionQuestionOrder[0] === avoidFirstIndex && state.protectionQuestionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (state.protectionQuestionOrder.length - 1)) + 1;
    [state.protectionQuestionOrder[0], state.protectionQuestionOrder[swapIndex]] = [state.protectionQuestionOrder[swapIndex], state.protectionQuestionOrder[0]];
  }
  state.protectionQuestionPosition = 0;
  state.protectionCurrentQuestionIndex = state.protectionQuestionOrder[0];
}

function shuffleProtectionQuestions() {
  const order = protectionQuestions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function handleIoHotspotClick(id) {
  state.ioSelected = id;
  if (state.mode === "explore") {
    showIoComponent(id);
  } else {
    answerIoQuestion(id);
  }
  renderIoHotspots();
}

function showIoComponent(id) {
  const component = ioComponents[id];
  el.ioComponentTitle.textContent = component.label;
  el.ioComponentDescription.textContent = component.description;
  el.ioComponentExample.textContent = component.example;
}

function renderIoQuestion() {
  const question = getCurrentIoQuestion();
  el.ioQuestionPrompt.textContent = question.prompt;
  clearIoFeedback();
}

function answerIoQuestion(id) {
  const question = getCurrentIoQuestion();
  const correct = id === question.answer;
  state.ioAttemptedQuestions += 1;
  recordChallengeAnswer("io", correct, question, ioComponents);
  if (correct) {
    state.ioCorrectAnswers += 1;
    el.ioFeedback.textContent = `Correct. ${ioComponents[id].example}`;
    el.ioFeedback.className = "feedback good";
  } else {
    el.ioFeedback.textContent = `Not quite. You clicked ${ioComponents[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    el.ioFeedback.className = "feedback bad";
  }
  renderIoHotspots(id, correct);
  updateMastery();
}

function showIoHint() {
  const question = getCurrentIoQuestion();
  el.ioFeedback.textContent = question.hint;
  el.ioFeedback.className = "feedback";
}

function nextIoQuestion() {
  state.ioPreviousQuestionIndex = state.ioCurrentQuestionIndex;
  state.ioQuestionPosition += 1;
  if (state.ioQuestionPosition >= state.ioQuestionOrder.length) {
    resetIoQuestionOrder(state.ioPreviousQuestionIndex);
  } else {
    state.ioCurrentQuestionIndex = state.ioQuestionOrder[state.ioQuestionPosition];
  }
  state.ioSelected = null;
  renderIoQuestion();
  renderIoHotspots();
}

function getCurrentIoQuestion() {
  return ioQuestions[state.ioCurrentQuestionIndex];
}

function resetIoQuestionOrder(avoidFirstIndex = null) {
  state.ioQuestionOrder = shuffleIoQuestions();
  if (avoidFirstIndex !== null && state.ioQuestionOrder[0] === avoidFirstIndex && state.ioQuestionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (state.ioQuestionOrder.length - 1)) + 1;
    [state.ioQuestionOrder[0], state.ioQuestionOrder[swapIndex]] = [state.ioQuestionOrder[swapIndex], state.ioQuestionOrder[0]];
  }
  state.ioQuestionPosition = 0;
  state.ioCurrentQuestionIndex = state.ioQuestionOrder[0];
}

function shuffleIoQuestions() {
  const order = ioQuestions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function getGenericSectionEl(section) {
  return document.querySelector(`[data-generic-lab="${section}"]`);
}

function getGenericState(section) {
  return state.generic[section];
}

function genericField(section, name) {
  return getGenericSectionEl(section).querySelector(`[data-generic-field="${name}"]`);
}

function resetGenericQuestionOrders() {
  Object.keys(genericLabData).forEach((section) => resetGenericQuestionOrder(section));
}

function resetGenericQuestionOrder(section, avoidFirstIndex = null) {
  const genericState = getGenericState(section);
  genericState.questionOrder = createGenericQuestionOrder(section);
  if (avoidFirstIndex !== null && genericState.questionOrder[0] === avoidFirstIndex && genericState.questionOrder.length > 1) {
    const swapIndex = Math.floor(Math.random() * (genericState.questionOrder.length - 1)) + 1;
    [genericState.questionOrder[0], genericState.questionOrder[swapIndex]] = [genericState.questionOrder[swapIndex], genericState.questionOrder[0]];
  }
  genericState.questionPosition = 0;
  genericState.currentQuestionIndex = genericState.questionOrder[0];
}

function createGenericQuestionOrder(section) {
  const order = genericLabData[section].questions.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}

function handleGenericHotspotClick(section, id) {
  const genericState = getGenericState(section);
  genericState.selected = id;
  if (state.mode === "explore") {
    showGenericComponent(section, id);
  } else {
    answerGenericQuestion(section, id);
  }
  renderGenericHotspots(section);
}

function showGenericComponent(section, id) {
  const component = genericLabData[section].components[id];
  genericField(section, "componentTitle").textContent = component.label;
  genericField(section, "componentDescription").textContent = component.description;
  genericField(section, "componentExample").textContent = component.example;
}

function renderGenericQuestion(section) {
  const lab = genericLabData[section];
  const question = getCurrentGenericQuestion(section) || lab.questions[0];
  genericField(section, "questionModeLabel").textContent = state.mode === "practice" ? "Practice" : "Challenge";
  genericField(section, "questionTitle").textContent = state.mode === "practice" ? `Find the ${lab.label.toLowerCase()} part` : "Mission check";
  genericField(section, "questionPrompt").textContent = question.prompt || lab.questions[0].prompt;
  clearGenericFeedback(section);
}

function answerGenericQuestion(section, id) {
  const lab = genericLabData[section];
  const genericState = getGenericState(section);
  const question = getCurrentGenericQuestion(section);
  const correct = id === question.answer;
  genericState.attemptedQuestions += 1;
  recordChallengeAnswer(section, correct, question, lab.components);
  if (correct) {
    genericState.correctAnswers += 1;
    genericField(section, "feedback").textContent = `Correct. ${lab.components[id].example}`;
    genericField(section, "feedback").className = "feedback good";
  } else {
    genericField(section, "feedback").textContent = `Not quite. You clicked ${lab.components[id].label}; try ${state.mode === "practice" ? "using the hint or choosing again" : "the next prompt after reviewing it"}.`;
    genericField(section, "feedback").className = "feedback bad";
  }
  renderGenericHotspots(section, id, correct);
  updateMastery();
  saveProgress();
}

function showGenericHint(section) {
  genericField(section, "feedback").textContent = getCurrentGenericQuestion(section).hint;
  genericField(section, "feedback").className = "feedback";
}

function nextGenericQuestion(section) {
  const genericState = getGenericState(section);
  genericState.previousQuestionIndex = genericState.currentQuestionIndex;
  genericState.questionPosition += 1;
  if (genericState.questionPosition >= genericState.questionOrder.length) {
    resetGenericQuestionOrder(section, genericState.previousQuestionIndex);
  } else {
    genericState.currentQuestionIndex = genericState.questionOrder[genericState.questionPosition];
  }
  genericState.selected = null;
  renderGenericQuestion(section);
  renderGenericHotspots(section);
}

function getCurrentGenericQuestion(section) {
  const genericState = getGenericState(section);
  const questions = genericLabData[section].questions;
  if (!Number.isInteger(genericState.currentQuestionIndex) || !questions[genericState.currentQuestionIndex]) {
    resetGenericQuestionOrder(section);
  }
  return questions[getGenericState(section).currentQuestionIndex];
}

function clearGenericFeedback(section) {
  genericField(section, "feedback").textContent = "";
  genericField(section, "feedback").className = "feedback";
}

function advanceGeneric(section) {
  const lab = genericLabData[section];
  const genericState = getGenericState(section);
  genericState.step = genericState.step >= lab.timeline.length ? 0 : genericState.step + 1;
  renderGeneric(section);
  saveProgress();
}

function resetGeneric(section) {
  const genericState = getGenericState(section);
  genericState.step = 0;
  genericState.selected = null;
  renderGeneric(section);
  saveProgress();
}

function renderGenericLabs() {
  Object.keys(genericLabData).forEach((section) => renderGeneric(section));
}

function renderGeneric(section) {
  const lab = genericLabData[section];
  const genericState = getGenericState(section);
  const current = genericState.step === 0 ? null : lab.timeline[genericState.step - 1];
  const sectionEl = getGenericSectionEl(section);
  genericField(section, "scenarioTitle").textContent = current ? current.title : lab.resetTitle;
  genericField(section, "scenarioSummary").textContent = current ? current.summary : lab.resetSummary;
  genericField(section, "stepTitle").textContent = current ? current.title : lab.readyTitle;
  genericField(section, "stepSummary").textContent = current ? current.summary : lab.readySummary;
  genericField(section, "stepDetails").innerHTML = (current ? current.details : lab.readyDetails).map((detail) => `<li>${detail}</li>`).join("");
  genericField(section, "progressFill").style.width = `${(genericState.step / lab.timeline.length) * 100}%`;
  sectionEl.querySelector('[data-generic-action="step"]').textContent = genericState.step >= lab.timeline.length ? "Run Again" : lab.actionLabel;

  const componentStates = current ? current.states : lab.readyStates;
  Object.keys(lab.components).forEach((componentId) => {
    const stateEl = sectionEl.querySelector(`[data-generic-state="${componentId}"]`);
    if (stateEl && componentStates[componentId]) stateEl.textContent = componentStates[componentId];
  });

  renderGenericHotspots(section);
  setRoute(section, current ? current.route : []);
  updateMastery();
}

function renderGenericHotspots(section, answeredId, wasCorrect) {
  const lab = genericLabData[section];
  const genericState = getGenericState(section);
  const current = genericState.step === 0 ? null : lab.timeline[genericState.step - 1];
  const activeIds = current ? current.active : Object.keys(lab.components).slice(0, 3);
  getGenericSectionEl(section).querySelectorAll("[data-generic-component]").forEach((hotspot) => {
    const id = hotspot.dataset.genericComponent;
    hotspot.classList.toggle("selected", id === genericState.selected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
  });
}

function mixedReviewSources() {
  const sources = [
    { section: "processor", label: "Processor Machine", questions, components },
    { section: "scheduler", label: "Process Scheduler", questions: schedulerQuestions, components: schedulerComponents },
    { section: "memory", label: "Memory Lab", questions: memoryQuestions, components: memoryComponents },
    { section: "deadlock", label: "Deadlock Lab", questions: deadlockQuestions, components: deadlockComponents },
    { section: "protection", label: "Protection", questions: protectionQuestions, components: protectionComponents },
    { section: "io", label: "Input and Output Lab", questions: ioQuestions, components: ioComponents }
  ];

  Object.entries(genericLabData).forEach(([section, lab]) => {
    sources.push({ section, label: lab.label, questions: lab.questions, components: lab.components });
  });

  return sources;
}

function mixedReviewBank() {
  return mixedReviewSources().flatMap((source) =>
    source.questions.map((question) => ({
      ...question,
      section: source.section,
      sectionLabel: source.label,
      components: source.components
    }))
  );
}

function resetMixedReviewOrder(avoidFirstIndex = null) {
  const bank = mixedReviewBank();
  state.mixedReview.questionOrder = bank.map((_, index) => index);
  for (let index = state.mixedReview.questionOrder.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [state.mixedReview.questionOrder[index], state.mixedReview.questionOrder[swapIndex]] = [state.mixedReview.questionOrder[swapIndex], state.mixedReview.questionOrder[index]];
  }
  if (avoidFirstIndex !== null && state.mixedReview.questionOrder[0] === avoidFirstIndex && state.mixedReview.questionOrder.length > 1) {
    [state.mixedReview.questionOrder[0], state.mixedReview.questionOrder[1]] = [state.mixedReview.questionOrder[1], state.mixedReview.questionOrder[0]];
  }
  state.mixedReview.questionPosition = 0;
  state.mixedReview.currentQuestionIndex = state.mixedReview.questionOrder[0] || 0;
  state.mixedReview.answered = false;
}

function currentMixedReviewQuestion() {
  const bank = mixedReviewBank();
  if (!bank[state.mixedReview.currentQuestionIndex]) resetMixedReviewOrder();
  return mixedReviewBank()[state.mixedReview.currentQuestionIndex];
}

function mixedReviewChoices(question) {
  const answers = Object.keys(question.components).filter((id) => id !== question.answer);
  for (let index = answers.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [answers[index], answers[swapIndex]] = [answers[swapIndex], answers[index]];
  }
  const choices = [question.answer, ...answers.slice(0, 3)];
  for (let index = choices.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [choices[index], choices[swapIndex]] = [choices[swapIndex], choices[index]];
  }
  return choices;
}

function renderMixedReview() {
  const question = currentMixedReviewQuestion();
  if (!question) return;
  state.mixedReview.choices = state.mixedReview.choices || mixedReviewChoices(question);
  el.mixedReviewSection.textContent = question.sectionLabel;
  el.mixedReviewPrompt.textContent = question.prompt;
  el.mixedReviewChoices.innerHTML = state.mixedReview.choices
    .map((answer) => `<button class="mixed-choice" type="button" data-mixed-answer="${answer}">${question.components[answer].label}</button>`)
    .join("");
  el.mixedReviewFeedback.textContent = "";
  el.mixedReviewFeedback.className = "feedback";
  renderMixedReviewStats();
}

function renderMixedReviewStats() {
  const review = state.mixedReview;
  const accuracy = review.answeredCount ? Math.round((review.correctCount / review.answeredCount) * 100) : 0;
  el.mixedReviewScore.textContent = review.score;
  el.mixedReviewStreak.textContent = review.streak;
  el.mixedReviewAccuracy.textContent = `${accuracy}%`;
}

function answerMixedReview(answer) {
  const question = currentMixedReviewQuestion();
  if (!question || state.mixedReview.answered) return;
  const correct = answer === question.answer;
  state.mixedReview.answered = true;
  state.mixedReview.answeredCount += 1;
  if (correct) {
    state.mixedReview.correctCount += 1;
    state.mixedReview.streak += 1;
    state.mixedReview.score += 10 + Math.min(10, state.mixedReview.streak);
    removeMissedConcept(question.section, question.answer);
  } else {
    state.mixedReview.streak = 0;
    addMissedConcept(question.section, question, question.components);
  }

  el.mixedReviewChoices.querySelectorAll("[data-mixed-answer]").forEach((button) => {
    const buttonAnswer = button.dataset.mixedAnswer;
    button.disabled = true;
    button.classList.toggle("correct", buttonAnswer === question.answer);
    button.classList.toggle("incorrect", buttonAnswer === answer && !correct);
  });
  const correctLabel = question.components[question.answer].label;
  el.mixedReviewFeedback.textContent = correct ? `Correct. ${correctLabel} is the match.` : `Not quite. The answer is ${correctLabel}.`;
  el.mixedReviewFeedback.className = `feedback ${correct ? "good" : "bad"}`;
  renderMixedReviewStats();
  renderMissedConcepts();
  saveProgress();
}

function showMixedReviewHint() {
  const question = currentMixedReviewQuestion();
  if (!question) return;
  el.mixedReviewFeedback.textContent = question.hint;
  el.mixedReviewFeedback.className = "feedback";
}

function nextMixedReviewQuestion() {
  const previousIndex = state.mixedReview.currentQuestionIndex;
  state.mixedReview.questionPosition += 1;
  if (state.mixedReview.questionPosition >= state.mixedReview.questionOrder.length) {
    resetMixedReviewOrder(previousIndex);
  } else {
    state.mixedReview.currentQuestionIndex = state.mixedReview.questionOrder[state.mixedReview.questionPosition];
    state.mixedReview.answered = false;
  }
  state.mixedReview.choices = null;
  renderMixedReview();
  saveProgress();
}

function clearFeedback() {
  el.feedback.textContent = "";
  el.feedback.className = "feedback";
}

function recordChallengeAnswer(section, correct, question, componentMap) {
  if (state.mode !== "challenge") return;
  const stats = state.challenge[section];
  stats.answered += 1;
  if (correct) {
    stats.correct += 1;
    stats.streak += 1;
    stats.score += 10 + Math.min(stats.streak - 1, 5) * 2;
    removeMissedConcept(section, question.answer);
  } else {
    stats.streak = 0;
    addMissedConcept(section, question, componentMap);
  }
  renderChallengeStats();
  renderMissedConcepts();
  saveProgress();
}

function addMissedConcept(section, question, componentMap) {
  const concept = componentMap[question.answer];
  const key = `${section}:${question.answer}:${question.prompt}`;
  if (state.missedConcepts.some((item) => item.key === key)) return;
  state.missedConcepts.unshift({
    key,
    section,
    answer: question.answer,
    prompt: question.prompt,
    concept: concept.label,
    explanation: concept.description
  });
  state.guidedReviewIndex = 0;
}

function removeMissedConcept(section, answer) {
  state.missedConcepts = state.missedConcepts.filter((item) => !item.key.startsWith(`${section}:${answer}:`));
}

function renderChallengeStats() {
  updateChallengePanel("processor", el.challengeScore, el.challengeStreak, el.challengeAccuracy);
  updateChallengePanel("scheduler", el.schedulerChallengeScore, el.schedulerChallengeStreak, el.schedulerChallengeAccuracy);
  updateChallengePanel("memory", el.memoryChallengeScore, el.memoryChallengeStreak, el.memoryChallengeAccuracy);
  updateChallengePanel("deadlock", el.deadlockChallengeScore, el.deadlockChallengeStreak, el.deadlockChallengeAccuracy);
  updateChallengePanel("protection", el.protectionChallengeScore, el.protectionChallengeStreak, el.protectionChallengeAccuracy);
  updateChallengePanel("io", el.ioChallengeScore, el.ioChallengeStreak, el.ioChallengeAccuracy);
  Object.keys(genericLabData).forEach((section) => {
    updateChallengePanel(
      section,
      genericField(section, "challengeScore"),
      genericField(section, "challengeStreak"),
      genericField(section, "challengeAccuracy")
    );
  });
}

function updateChallengePanel(section, scoreEl, streakEl, accuracyEl) {
  const stats = state.challenge[section];
  const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;
  scoreEl.textContent = stats.score;
  streakEl.textContent = stats.streak;
  accuracyEl.textContent = `${accuracy}%`;
}

function renderMissedConcepts() {
  if (state.missedConcepts.length === 0) {
    state.guidedReviewIndex = 0;
    el.missedList.innerHTML = `<p class="empty-review">No missed Challenge questions yet.</p>`;
    return;
  }

  if (state.guidedReviewIndex >= state.missedConcepts.length) {
    state.guidedReviewIndex = 0;
  }
  const current = state.missedConcepts[state.guidedReviewIndex];
  const currentAnswer = current.answer || answerFromReviewKey(current.key);
  el.missedList.innerHTML = state.missedConcepts
    .map((item, index) => `
      <article class="missed-item">
        <strong>${index === state.guidedReviewIndex ? "Current: " : ""}${sectionLabel(item.section)}: ${item.concept}</strong>
        <small>${item.prompt}</small>
        <small>${item.explanation}</small>
        <button class="secondary-button" type="button" data-guided-action="focus" data-review-key="${item.key}">Review Visually</button>
      </article>
    `)
    .join("");

  el.missedList.insertAdjacentHTML("afterbegin", `
    <article class="guided-review-card">
      <div>
        <p class="eyebrow">Step ${state.guidedReviewIndex + 1} of ${state.missedConcepts.length}</p>
        <h3>${sectionLabel(current.section)}: ${current.concept}</h3>
        <p>${current.explanation}</p>
        <small>${current.prompt}</small>
      </div>
      <div class="guided-review-actions">
        <button class="primary-button" type="button" data-guided-action="focus" data-review-key="${current.key}">Review Visually</button>
        <button class="secondary-button" type="button" data-guided-action="learned" data-review-key="${current.key}">Mark Learned</button>
        <button class="secondary-button" type="button" data-guided-action="next" data-review-key="${current.key}">Next Weak Spot</button>
      </div>
    </article>
  `);
}

function handleGuidedReviewAction(action, key) {
  if (action === "focus") {
    focusReviewConcept(key);
  }
  if (action === "learned") {
    markReviewConceptLearned(key);
  }
  if (action === "next") {
    state.guidedReviewIndex = (state.guidedReviewIndex + 1) % state.missedConcepts.length;
    renderMissedConcepts();
    saveProgress();
  }
}

function focusReviewConcept(key) {
  const item = state.missedConcepts.find((concept) => concept.key === key);
  if (!item) return;
  const answer = item.answer || answerFromReviewKey(item.key);
  setSection(item.section);
  setMode("explore");
  selectReviewComponent(item.section, answer);
  saveProgress();
}

function markReviewConceptLearned(key) {
  const index = state.missedConcepts.findIndex((concept) => concept.key === key);
  if (index === -1) return;
  state.missedConcepts.splice(index, 1);
  if (state.guidedReviewIndex >= state.missedConcepts.length) {
    state.guidedReviewIndex = 0;
  }
  renderMissedConcepts();
  updateMastery();
  saveProgress();
}

function answerFromReviewKey(key) {
  return key.split(":")[1];
}

function selectReviewComponent(section, answer) {
  if (section === "processor") {
    state.selected = answer;
    showComponent(answer);
    renderHotspots();
    return;
  }
  if (section === "scheduler") {
    state.schedulerSelected = answer;
    showSchedulerComponent(answer);
    renderSchedulerHotspots();
    return;
  }
  if (section === "memory") {
    state.memorySelected = answer;
    showMemoryComponent(answer);
    renderMemoryHotspots();
    return;
  }
  if (section === "deadlock") {
    state.deadlockSelected = answer;
    showDeadlockComponent(answer);
    renderDeadlockHotspots();
    return;
  }
  if (section === "protection") {
    state.protectionSelected = answer;
    showProtectionComponent(answer);
    renderProtectionHotspots();
    return;
  }
  if (section === "io") {
    state.ioSelected = answer;
    showIoComponent(answer);
    renderIoHotspots();
    return;
  }
  if (genericLabData[section]) {
    getGenericState(section).selected = answer;
    showGenericComponent(section, answer);
    renderGenericHotspots(section);
  }
}

function sectionLabel(section) {
  return {
    processor: "Processor Machine",
    scheduler: "Process Scheduler",
    memory: "Memory Lab",
    io: "Input and Output Lab",
    deadlock: "Deadlock Lab",
    protection: "Protection",
    concurrency: "Concurrency",
    storageScheduling: "Storage Scheduling",
    osServices: "Operating System Services",
    distributedSystems: "Distributed Systems",
    fileSystem: "File System",
    startup: "System Startup"
  }[section] || section;
}

function studySections() {
  return ["processor", "scheduler", "memory", "io", "deadlock", "protection", "concurrency", "storageScheduling", "osServices", "distributedSystems", "fileSystem", "startup"];
}

function renderSectionProgressPanel() {
  if (!el.sectionProgressSelect) return;
  const section = state.progressManagerSection || "processor";
  const mastery = masteryForSection(section);
  el.sectionProgressSelect.value = section;
  el.sectionProgressLabel.textContent = sectionLabel(section);
  el.sectionProgressScore.textContent = `${mastery}%`;
  el.sectionProgressFill.style.width = `${mastery}%`;
}

function resetSelectedSectionProgress() {
  resetSectionProgress(state.progressManagerSection || el.sectionProgressSelect.value || "processor");
}

function resetSectionProgress(section) {
  if (!studySections().includes(section)) return;
  if (section === "processor") resetProcessorProgressOnly();
  if (section === "scheduler") resetSchedulerProgressOnly();
  if (section === "memory") resetMemoryProgressOnly();
  if (section === "io") resetIoProgressOnly();
  if (section === "deadlock") resetDeadlockProgressOnly();
  if (section === "protection") resetProtectionProgressOnly();
  if (genericLabData[section]) resetGenericProgressOnly(section);

  state.challenge[section] = { score: 0, streak: 0, answered: 0, correct: 0 };
  state.missedConcepts = state.missedConcepts.filter((item) => item.section !== section);
  if (state.section === section) setRoute(section, []);
  renderAfterSectionReset();
  el.sectionProgressFeedback.textContent = `${sectionLabel(section)} progress reset.`;
  el.sectionProgressFeedback.className = "feedback good";
  saveProgress();
}

function resetProcessorProgressOnly() {
  state.step = 0;
  state.selected = null;
  state.pc = "0x000";
  state.ir = "-";
  state.mar = "-";
  state.mdr = "-";
  state.alu = "idle";
  state.registers = { R1: "-", R2: "-", R3: "-" };
  state.attemptedQuestions = 0;
  state.correctAnswers = 0;
  memory["0x102"] = "-";
  state.cycleTitle = "Ready to begin";
  state.cycleSummary = "Press Run Next Instruction to fetch the first instruction from memory, decode what it asks for, and carry out its work.";
  state.cycleDetails = [
    "The Program Counter starts at address 0x000.",
    "Main Memory contains both the instructions and the data values."
  ];
  resetQuestionOrder();
}

function resetSchedulerProgressOnly() {
  state.schedulerStep = 0;
  state.schedulerSelected = null;
  state.schedulerAttemptedQuestions = 0;
  state.schedulerCorrectAnswers = 0;
  resetSchedulerQuestionOrder();
}

function resetMemoryProgressOnly() {
  state.memoryStep = 0;
  state.memorySelected = null;
  state.memoryAttemptedQuestions = 0;
  state.memoryCorrectAnswers = 0;
  resetMemoryQuestionOrder();
}

function resetDeadlockProgressOnly() {
  state.deadlockStep = 0;
  state.deadlockSelected = null;
  state.deadlockAttemptedQuestions = 0;
  state.deadlockCorrectAnswers = 0;
  resetDeadlockQuestionOrder();
}

function resetProtectionProgressOnly() {
  state.protectionStep = 0;
  state.protectionSelected = null;
  state.protectionAttemptedQuestions = 0;
  state.protectionCorrectAnswers = 0;
  resetProtectionQuestionOrder();
}

function resetIoProgressOnly() {
  state.ioStep = 0;
  state.ioSelected = null;
  state.ioAttemptedQuestions = 0;
  state.ioCorrectAnswers = 0;
  resetIoQuestionOrder();
}

function resetGenericProgressOnly(section) {
  state.generic[section] = { step: 0, selected: null, questionOrder: [], questionPosition: 0, currentQuestionIndex: 0, previousQuestionIndex: null, correctAnswers: 0, attemptedQuestions: 0 };
  resetGenericQuestionOrder(section);
}

function renderAfterSectionReset() {
  render();
  renderScheduler();
  renderMemory();
  renderDeadlock();
  renderProtection();
  renderIo();
  renderGenericLabs();
  renderChallengeStats();
  renderMissedConcepts();
  updateMastery();
  renderSectionProgressPanel();
}

function saveProgress() {
  const saved = {
    section: state.section,
    step: state.step,
    pc: state.pc,
    ir: state.ir,
    mar: state.mar,
    mdr: state.mdr,
    alu: state.alu,
    registers: state.registers,
    cycleTitle: state.cycleTitle,
    cycleSummary: state.cycleSummary,
    cycleDetails: state.cycleDetails,
    memory102: memory["0x102"],
    attemptedQuestions: state.attemptedQuestions,
    correctAnswers: state.correctAnswers,
    schedulerStep: state.schedulerStep,
    schedulerAttemptedQuestions: state.schedulerAttemptedQuestions,
    schedulerCorrectAnswers: state.schedulerCorrectAnswers,
    memoryStep: state.memoryStep,
    memoryAttemptedQuestions: state.memoryAttemptedQuestions,
    memoryCorrectAnswers: state.memoryCorrectAnswers,
    deadlockStep: state.deadlockStep,
    deadlockAttemptedQuestions: state.deadlockAttemptedQuestions,
    deadlockCorrectAnswers: state.deadlockCorrectAnswers,
    protectionStep: state.protectionStep,
    protectionAttemptedQuestions: state.protectionAttemptedQuestions,
    protectionCorrectAnswers: state.protectionCorrectAnswers,
    ioStep: state.ioStep,
    ioAttemptedQuestions: state.ioAttemptedQuestions,
    ioCorrectAnswers: state.ioCorrectAnswers,
    generic: state.generic,
    challenge: state.challenge,
    missedConcepts: state.missedConcepts,
    guidedReviewIndex: state.guidedReviewIndex,
    mixedReview: state.mixedReview,
    progressManagerSection: state.progressManagerSection
  };
  localStorage.setItem(storageKey, JSON.stringify(saved));
}

function loadProgress() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    Object.assign(state, {
      section: saved.section || "home",
      step: saved.step || 0,
      pc: saved.pc || "0x000",
      ir: saved.ir || "-",
      mar: saved.mar || "-",
      mdr: saved.mdr || "-",
      alu: saved.alu || "idle",
      registers: saved.registers || { R1: "-", R2: "-", R3: "-" },
      cycleTitle: saved.cycleTitle || state.cycleTitle,
      cycleSummary: saved.cycleSummary || state.cycleSummary,
      cycleDetails: saved.cycleDetails || state.cycleDetails,
      attemptedQuestions: saved.attemptedQuestions || 0,
      correctAnswers: saved.correctAnswers || 0,
      schedulerStep: saved.schedulerStep || 0,
      schedulerAttemptedQuestions: saved.schedulerAttemptedQuestions || 0,
      schedulerCorrectAnswers: saved.schedulerCorrectAnswers || 0,
      memoryStep: saved.memoryStep || 0,
      memoryAttemptedQuestions: saved.memoryAttemptedQuestions || 0,
      memoryCorrectAnswers: saved.memoryCorrectAnswers || 0,
      deadlockStep: saved.deadlockStep || 0,
      deadlockAttemptedQuestions: saved.deadlockAttemptedQuestions || 0,
      deadlockCorrectAnswers: saved.deadlockCorrectAnswers || 0,
      protectionStep: saved.protectionStep || 0,
      protectionAttemptedQuestions: saved.protectionAttemptedQuestions || 0,
      protectionCorrectAnswers: saved.protectionCorrectAnswers || 0,
      ioStep: saved.ioStep || 0,
      ioAttemptedQuestions: saved.ioAttemptedQuestions || 0,
      ioCorrectAnswers: saved.ioCorrectAnswers || 0,
      generic: {
        ...state.generic,
        ...(saved.generic || {})
      },
      challenge: {
        ...state.challenge,
        ...(saved.challenge || {})
      },
      missedConcepts: saved.missedConcepts || [],
      guidedReviewIndex: saved.guidedReviewIndex || 0,
      mixedReview: {
        ...state.mixedReview,
        ...(saved.mixedReview || {}),
        answered: false,
        choices: null
      },
      progressManagerSection: saved.progressManagerSection || state.progressManagerSection
    });
    memory["0x102"] = saved.memory102 || "-";
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function resetSavedProgress() {
  localStorage.removeItem(storageKey);
  window.location.reload();
}

function clearSchedulerFeedback() {
  el.schedulerFeedback.textContent = "";
  el.schedulerFeedback.className = "feedback";
}

function clearMemoryFeedback() {
  el.memoryFeedback.textContent = "";
  el.memoryFeedback.className = "feedback";
}

function clearDeadlockFeedback() {
  el.deadlockFeedback.textContent = "";
  el.deadlockFeedback.className = "feedback";
}

function clearProtectionFeedback() {
  el.protectionFeedback.textContent = "";
  el.protectionFeedback.className = "feedback";
}

function clearIoFeedback() {
  el.ioFeedback.textContent = "";
  el.ioFeedback.className = "feedback";
}

function stepCycle() {
  if (state.step >= program.length) {
    resetSimulation();
    return;
  }

  const instruction = program[state.step];
  state.ir = instruction.text;
  state.mar = instruction.mem || instruction.address;
  state.mdr = memory[state.mar] ?? instruction.text;
  state.alu = "idle";

  if (instruction.op === "load") {
    state.registers[instruction.target] = memory[instruction.mem];
    const registerName = instruction.target === "R1" ? "Register 1" : "Register 2";
    state.cycleTitle = `${registerName} received a value`;
    state.cycleSummary = `The processor copied the value ${memory[instruction.mem]} from memory address ${instruction.mem.replace("0x", "")} into ${registerName}.`;
    state.cycleDetails = [
      `Fetch: the Program Counter pointed to ${instruction.address}, so the instruction at that address was copied into the Instruction Register.`,
      `Decode: the control unit read the instruction and recognized that it needs a value from main memory.`,
      `Execute: the Memory Address Register held ${instruction.mem}, the Memory Data Register received ${memory[instruction.mem]}, and ${registerName} now stores that value.`
    ];
  }

  if (instruction.op === "add") {
    state.alu = `${state.registers.R1} + ${state.registers.R2} = 30`;
    state.registers.R3 = 30;
    state.mdr = "-";
    state.cycleTitle = "Register values were added";
    state.cycleSummary = "The processor added the two loaded values and saved the result in Register 3.";
    state.cycleDetails = [
      `Fetch: the instruction at ${instruction.address} was copied from main memory into the Instruction Register.`,
      "Decode: the control unit recognized an addition instruction using Register 1 and Register 2.",
      "Execute: the Arithmetic and Logic Unit calculated 10 + 20, then Register 3 was updated to 30."
    ];
  }

  if (instruction.op === "store") {
    memory[instruction.mem] = state.registers[instruction.source];
    state.mdr = state.registers[instruction.source];
    state.cycleTitle = "The result was stored in memory";
    state.cycleSummary = "The processor copied the final result out of Register 3 and saved it back into main memory.";
    state.cycleDetails = [
      `Fetch: the instruction at ${instruction.address} was copied into the Instruction Register.`,
      "Decode: the control unit recognized that this instruction writes a register value to memory.",
      `Execute: the Memory Address Register held ${instruction.mem}, the Memory Data Register held 30, and memory address 102 now stores 30.`
    ];
  }

  if (instruction.op === "halt") {
    state.alu = "halt";
    state.cycleTitle = "The program stopped";
    state.cycleSummary = "The processor reached the stop instruction, so this small program is complete.";
    state.cycleDetails = [
      `Fetch: the instruction at ${instruction.address} was copied into the Instruction Register.`,
      "Decode: the control unit recognized that no more program instructions should run.",
      "Execute: the processor stopped this program with the final result still stored at memory address 102."
    ];
  }

  state.step += 1;
  state.pc = state.step < program.length ? program[state.step].address : "done";
  render();
  saveProgress();
}

function resetSimulation() {
  state.step = 0;
  state.pc = "0x000";
  state.ir = "-";
  state.mar = "-";
  state.mdr = "-";
  state.alu = "idle";
  state.registers = { R1: "-", R2: "-", R3: "-" };
  memory["0x102"] = "-";
  state.cycleTitle = "Ready to begin";
  state.cycleSummary = "Press Run Next Instruction to fetch the first instruction from memory, decode what it asks for, and carry out its work.";
  state.cycleDetails = [
    "The Program Counter starts at address 0x000.",
    "Main Memory contains both the instructions and the data values."
  ];
  render();
  saveProgress();
}

function advanceScheduler() {
  if (state.schedulerStep >= schedulerTimeline.length) {
    resetScheduler();
    return;
  }
  state.schedulerStep += 1;
  renderScheduler();
  saveProgress();
}

function resetScheduler() {
  state.schedulerStep = 0;
  state.schedulerSelected = null;
  renderScheduler();
  saveProgress();
}

function renderScheduler() {
  const current = state.schedulerStep === 0 ? null : schedulerTimeline[state.schedulerStep - 1];
  el.schedulerStepButton.textContent = state.schedulerStep >= schedulerTimeline.length ? "Run Again" : "Advance Process";

  if (!current) {
    el.schedulerScenarioTitle.textContent = "A program enters the system";
    el.schedulerScenarioSummary.textContent = "Follow a process as the operating system admits it, schedules it, pauses it, waits for input or output, and eventually terminates it.";
    el.schedulerStepTitle.textContent = "Ready to admit a process";
    el.schedulerStepSummary.textContent = "Press Advance Process to watch the process move through the scheduler diagram.";
    el.schedulerStepDetails.innerHTML = "<li>The process begins in the New State.</li><li>The operating system decides when it is admitted into the Ready Queue.</li>";
    el.readyProcesses.textContent = "Process A";
    el.runningProcess.textContent = "-";
    el.waitingProcess.textContent = "-";
    el.terminatedProcess.textContent = "-";
  } else {
    el.schedulerScenarioTitle.textContent = current.title;
    el.schedulerScenarioSummary.textContent = current.summary;
    el.schedulerStepTitle.textContent = current.title;
    el.schedulerStepSummary.textContent = current.summary;
    el.schedulerStepDetails.innerHTML = current.details.map((detail) => `<li>${detail}</li>`).join("");
    el.readyProcesses.textContent = current.ready;
    el.runningProcess.textContent = current.running;
    el.waitingProcess.textContent = current.waiting;
    el.terminatedProcess.textContent = current.terminated;
  }

  const progress = Math.round((state.schedulerStep / schedulerTimeline.length) * 100);
  el.schedulerProgressFill.style.width = `${progress}%`;
  renderSchedulerHotspots();
  setRoute("scheduler", schedulerFlowsForStep());
  updateMastery();
}

function schedulerFlowsForStep() {
  return [
    [["newState", "longTermScheduler"], ["longTermScheduler", "readyState"]],
    [["readyState", "shortTermScheduler"], ["shortTermScheduler", "runningState"]],
    [["runningState", "ioRequest"], ["ioRequest", "waitingState"]],
    [["waitingState", "readyState"]],
    [["runningState", "interrupt"], ["interrupt", "readyState"]],
    [["runningState", "terminatedState"]]
  ][Math.max(0, state.schedulerStep - 1)] || [];
}

function renderSchedulerHotspots(answeredId, wasCorrect) {
  const current = state.schedulerStep === 0 ? null : schedulerTimeline[state.schedulerStep - 1];
  const activeIds = current ? current.active : ["newState", "longTermScheduler"];
  el.schedulerHotspots.forEach((hotspot) => {
    const id = hotspot.dataset.schedulerComponent;
    hotspot.classList.toggle("selected", id === state.schedulerSelected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) {
      hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
    }
  });
}

function advanceMemory() {
  if (state.memoryStep >= memoryTimeline.length) {
    resetMemory();
    return;
  }
  state.memoryStep += 1;
  renderMemory();
  saveProgress();
}

function resetMemory() {
  state.memoryStep = 0;
  state.memorySelected = null;
  renderMemory();
  saveProgress();
}

function renderMemory() {
  const current = state.memoryStep === 0 ? null : memoryTimeline[state.memoryStep - 1];
  el.memoryStepButton.textContent = state.memoryStep >= memoryTimeline.length ? "Run Again" : "Translate Address";

  if (!current) {
    el.memoryScenarioTitle.textContent = "A program asks for data";
    el.memoryScenarioSummary.textContent = "Translate virtual addresses into physical memory frames, watch the fast address cache help, and see what happens when a page is missing.";
    el.memoryStepTitle.textContent = "Ready to translate an address";
    el.memoryStepSummary.textContent = "Press Translate Address to follow the path from a program's virtual address to a real location in physical memory.";
    el.memoryStepDetails.innerHTML = "<li>The program starts with a virtual address, not a physical address.</li><li>The operating system and hardware cooperate to translate it safely.</li>";
    el.virtualAddressValue.textContent = "Page 2, Offset 14";
    el.addressCacheValue.textContent = "Page 1 -> Frame 3";
    el.pageTableValue.textContent = "Page 2 -> Frame 5";
    el.physicalAddressValue.textContent = "-";
    el.physicalMemoryValue.textContent = "Frame 5";
    el.pageFaultValue.textContent = "No fault yet";
  } else {
    el.memoryScenarioTitle.textContent = current.title;
    el.memoryScenarioSummary.textContent = current.summary;
    el.memoryStepTitle.textContent = current.title;
    el.memoryStepSummary.textContent = current.summary;
    el.memoryStepDetails.innerHTML = current.details.map((detail) => `<li>${detail}</li>`).join("");
    el.virtualAddressValue.textContent = current.virtualAddress;
    el.addressCacheValue.textContent = current.addressCache;
    el.pageTableValue.textContent = current.pageTable;
    el.physicalAddressValue.textContent = current.physicalAddress;
    el.physicalMemoryValue.textContent = current.physicalMemory;
    el.pageFaultValue.textContent = current.pageFault;
  }

  const progress = Math.round((state.memoryStep / memoryTimeline.length) * 100);
  el.memoryProgressFill.style.width = `${progress}%`;
  renderMemoryHotspots();
  setRoute("memory", memoryFlowsForStep());
  updateMastery();
}

function memoryFlowsForStep() {
  return [
    [["virtualAddress", "addressCache"]],
    [["virtualAddress", "addressCache"], ["addressCache", "pageTable"]],
    [["pageTable", "physicalAddress"], ["physicalAddress", "physicalMemory"], ["pageTable", "addressCache"]],
    [["virtualAddress", "addressCache"], ["addressCache", "pageTable"], ["pageTable", "pageFault"], ["pageFault", "backingStore"]],
    [["replacementPolicy", "physicalMemory"], ["backingStore", "physicalMemory"]],
    [["backingStore", "physicalMemory"], ["physicalMemory", "pageTable"], ["pageTable", "addressCache"], ["pageTable", "physicalAddress"], ["physicalAddress", "physicalMemory"]]
  ][Math.max(0, state.memoryStep - 1)] || [];
}

function renderMemoryHotspots(answeredId, wasCorrect) {
  const current = state.memoryStep === 0 ? null : memoryTimeline[state.memoryStep - 1];
  const activeIds = current ? current.active : ["virtualAddress", "addressCache", "pageTable"];
  el.memoryHotspots.forEach((hotspot) => {
    const id = hotspot.dataset.memoryComponent;
    hotspot.classList.toggle("selected", id === state.memorySelected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) {
      hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
    }
  });
}

function advanceDeadlock() {
  if (state.deadlockStep >= deadlockTimeline.length) {
    resetDeadlock();
    return;
  }
  state.deadlockStep += 1;
  renderDeadlock();
  saveProgress();
}

function resetDeadlock() {
  state.deadlockStep = 0;
  state.deadlockSelected = null;
  renderDeadlock();
  saveProgress();
}

function renderDeadlock() {
  const current = state.deadlockStep === 0 ? null : deadlockTimeline[state.deadlockStep - 1];
  el.deadlockStepButton.textContent = state.deadlockStep >= deadlockTimeline.length ? "Run Again" : "Advance Graph";

  if (!current) {
    el.deadlockScenarioTitle.textContent = "Processes begin sharing resources";
    el.deadlockScenarioSummary.textContent = "Watch processes request resources, form a circular wait, and see how detection or prevention can resolve the problem.";
    el.deadlockStepTitle.textContent = "Ready to build the graph";
    el.deadlockStepSummary.textContent = "Press Advance Graph to watch resource ownership and waiting relationships turn into a deadlock.";
    el.deadlockStepDetails.innerHTML = "<li>Each process can hold one resource while asking for another.</li><li>A deadlock appears when every process in a cycle is waiting for another process in that same cycle.</li>";
    el.processOneState.textContent = "Holding Resource A";
    el.processTwoState.textContent = "Holding Resource B";
    el.resourceAState.textContent = "Assigned to Process One";
    el.resourceBState.textContent = "Assigned to Process Two";
    el.requestEdgeState.textContent = "No request yet";
    el.assignmentEdgeState.textContent = "Resources assigned";
    el.circularWaitState.textContent = "No cycle yet";
  } else {
    el.deadlockScenarioTitle.textContent = current.title;
    el.deadlockScenarioSummary.textContent = current.summary;
    el.deadlockStepTitle.textContent = current.title;
    el.deadlockStepSummary.textContent = current.summary;
    el.deadlockStepDetails.innerHTML = current.details.map((detail) => `<li>${detail}</li>`).join("");
    el.processOneState.textContent = current.processOne;
    el.processTwoState.textContent = current.processTwo;
    el.resourceAState.textContent = current.resourceA;
    el.resourceBState.textContent = current.resourceB;
    el.requestEdgeState.textContent = current.requestEdge;
    el.assignmentEdgeState.textContent = current.assignmentEdge;
    el.circularWaitState.textContent = current.circularWait;
  }

  const progress = Math.round((state.deadlockStep / deadlockTimeline.length) * 100);
  el.deadlockProgressFill.style.width = `${progress}%`;
  renderDeadlockHotspots();
  setRoute("deadlock", deadlockFlowsForStep());
  updateMastery();
}

function deadlockFlowsForStep() {
  return [
    [["resourceA", "processOne"], ["resourceB", "processTwo"]],
    [["processOne", "resourceB"], ["resourceB", "processTwo"]],
    [["processTwo", "resourceA"], ["resourceA", "processOne"]],
    [["processOne", "resourceB"], ["resourceB", "processTwo"], ["processTwo", "resourceA"], ["resourceA", "processOne"], ["processOne", "circularWait"], ["processTwo", "circularWait"]],
    [["processOne", "circularWait"], ["processTwo", "circularWait"], ["circularWait", "detection"]],
    [["prevention", "circularWait"]]
  ][Math.max(0, state.deadlockStep - 1)] || [];
}

function renderDeadlockHotspots(answeredId, wasCorrect) {
  const current = state.deadlockStep === 0 ? null : deadlockTimeline[state.deadlockStep - 1];
  const activeIds = current ? current.active : ["processOne", "processTwo", "resourceA", "resourceB"];
  el.deadlockHotspots.forEach((hotspot) => {
    const id = hotspot.dataset.deadlockComponent;
    hotspot.classList.toggle("selected", id === state.deadlockSelected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) {
      hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
    }
  });
}

function advanceProtection() {
  if (state.protectionStep >= protectionTimeline.length) {
    resetProtection();
    return;
  }
  state.protectionStep += 1;
  renderProtection();
  saveProgress();
}

function resetProtection() {
  state.protectionStep = 0;
  state.protectionSelected = null;
  renderProtection();
  saveProgress();
}

function renderProtection() {
  const current = state.protectionStep === 0 ? null : protectionTimeline[state.protectionStep - 1];
  el.protectionStepButton.textContent = state.protectionStep >= protectionTimeline.length ? "Run Again" : "Check Access";

  if (!current) {
    el.protectionScenarioTitle.textContent = "A process requests a protected file";
    el.protectionScenarioSummary.textContent = "Follow identity checking, access rights, policy decisions, enforcement mechanisms, and encryption as a process asks to use a protected resource.";
    el.protectionStepTitle.textContent = "Ready to check access";
    el.protectionStepSummary.textContent = "Press Check Access to follow a request from identity checking to a final allow or deny decision.";
    el.protectionStepDetails.innerHTML = "<li>A subject asks to perform an operation on an object.</li><li>The system must check identity, rights, and enforcement rules before allowing access.</li>";
    el.subjectState.textContent = "User process";
    el.objectState.textContent = "Grades file";
    el.authenticationState.textContent = "Identity unknown";
    el.authorizationState.textContent = "Rights unchecked";
    el.accessMatrixState.textContent = "Read allowed, write denied";
    el.policyState.textContent = "What should be allowed?";
    el.mechanismState.textContent = "How is it enforced?";
    el.encryptionState.textContent = "Protects data contents";
    el.decisionState.textContent = "Pending";
  } else {
    el.protectionScenarioTitle.textContent = current.title;
    el.protectionScenarioSummary.textContent = current.summary;
    el.protectionStepTitle.textContent = current.title;
    el.protectionStepSummary.textContent = current.summary;
    el.protectionStepDetails.innerHTML = current.details.map((detail) => `<li>${detail}</li>`).join("");
    el.subjectState.textContent = current.subject;
    el.objectState.textContent = current.object;
    el.authenticationState.textContent = current.authentication;
    el.authorizationState.textContent = current.authorization;
    el.accessMatrixState.textContent = current.accessMatrix;
    el.policyState.textContent = current.policy;
    el.mechanismState.textContent = current.mechanism;
    el.encryptionState.textContent = current.encryption;
    el.decisionState.textContent = current.decision;
  }

  const progress = Math.round((state.protectionStep / protectionTimeline.length) * 100);
  el.protectionProgressFill.style.width = `${progress}%`;
  renderProtectionHotspots();
  setRoute("protection", protectionFlowsForStep());
  updateMastery();
}

function protectionFlowsForStep() {
  return [
    [["subject", "authentication"], ["object", "accessMatrix"]],
    [["subject", "authentication"], ["authentication", "authorization"]],
    [["authorization", "accessMatrix"], ["object", "accessMatrix"]],
    [["policy", "mechanism"], ["accessMatrix", "mechanism"], ["mechanism", "decision"]],
    [["authorization", "accessMatrix"], ["accessMatrix", "mechanism"], ["mechanism", "decision"]],
    [["encryption", "decision"], ["authorization", "accessMatrix"]]
  ][Math.max(0, state.protectionStep - 1)] || [];
}

function renderProtectionHotspots(answeredId, wasCorrect) {
  const current = state.protectionStep === 0 ? null : protectionTimeline[state.protectionStep - 1];
  const activeIds = current ? current.active : ["subject", "object", "accessMatrix"];
  el.protectionHotspots.forEach((hotspot) => {
    const id = hotspot.dataset.protectionComponent;
    hotspot.classList.toggle("selected", id === state.protectionSelected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) {
      hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
    }
  });
}

function advanceIo() {
  if (state.ioStep >= ioTimeline.length) {
    resetIo();
    return;
  }
  state.ioStep += 1;
  renderIo();
  saveProgress();
}

function resetIo() {
  state.ioStep = 0;
  state.ioSelected = null;
  renderIo();
  saveProgress();
}

function renderIo() {
  const current = state.ioStep === 0 ? null : ioTimeline[state.ioStep - 1];
  el.ioStepButton.textContent = state.ioStep >= ioTimeline.length ? "Run Again" : "Run Device Request";

  if (!current) {
    el.ioScenarioTitle.textContent = "A process asks for device work";
    el.ioScenarioSummary.textContent = "Follow a request from a user process through the operating system, device driver, controller, device, interrupt, buffer, cache, and spool queue.";
    el.ioStepTitle.textContent = "Ready to start a device request";
    el.ioStepSummary.textContent = "Press Run Device Request to watch the operating system start device work and later respond to an interrupt.";
    el.ioStepDetails.innerHTML = "<li>The process asks the operating system for device work.</li><li>The device can work in parallel while the processor runs other code.</li>";
    el.ioProcessState.textContent = "Requests device work";
    el.ioKernelState.textContent = "Receives request";
    el.ioDriverState.textContent = "Translates request";
    el.ioControllerState.textContent = "Controls hardware";
    el.ioDeviceState.textContent = "Working in parallel";
    el.ioInterruptState.textContent = "No interrupt yet";
    el.ioBufferState.textContent = "Temporary transfer area";
    el.ioCacheState.textContent = "Reusable copy";
    el.ioSpoolState.textContent = "Ordered device jobs";
  } else {
    el.ioScenarioTitle.textContent = current.title;
    el.ioScenarioSummary.textContent = current.summary;
    el.ioStepTitle.textContent = current.title;
    el.ioStepSummary.textContent = current.summary;
    el.ioStepDetails.innerHTML = current.details.map((detail) => `<li>${detail}</li>`).join("");
    el.ioProcessState.textContent = current.process;
    el.ioKernelState.textContent = current.kernel;
    el.ioDriverState.textContent = current.driver;
    el.ioControllerState.textContent = current.controller;
    el.ioDeviceState.textContent = current.device;
    el.ioInterruptState.textContent = current.interrupt;
    el.ioBufferState.textContent = current.buffer;
    el.ioCacheState.textContent = current.cache;
    el.ioSpoolState.textContent = current.spool;
  }

  const progress = Math.round((state.ioStep / ioTimeline.length) * 100);
  el.ioProgressFill.style.width = `${progress}%`;
  renderIoHotspots();
  setRoute("io", ioFlowsForStep());
  updateMastery();
}

function ioFlowsForStep() {
  return [
    [["process", "kernel"]],
    [["kernel", "driver"], ["driver", "controller"]],
    [["controller", "device"]],
    [["device", "interrupt"], ["interrupt", "kernel"]],
    [["device", "buffer"], ["buffer", "process"]],
    [["buffer", "cache"], ["kernel", "spool"]]
  ][Math.max(0, state.ioStep - 1)] || [];
}

function renderIoHotspots(answeredId, wasCorrect) {
  const current = state.ioStep === 0 ? null : ioTimeline[state.ioStep - 1];
  const activeIds = current ? current.active : ["process", "kernel", "driver"];
  el.ioHotspots.forEach((hotspot) => {
    const id = hotspot.dataset.ioComponent;
    hotspot.classList.toggle("selected", id === state.ioSelected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) {
      hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
    }
  });
}

function render() {
  el.pcValue.textContent = state.pc;
  el.irValue.textContent = state.ir;
  el.marValue.textContent = state.mar;
  el.mdrValue.textContent = state.mdr;
  el.aluValue.textContent = state.alu;
  el.registerValues.textContent = `R1=${state.registers.R1} R2=${state.registers.R2} R3=${state.registers.R3}`;
  el.memoryValue.textContent = `Address 100=${memory["0x100"]} Address 101=${memory["0x101"]} Address 102=${memory["0x102"]}`;
  el.phaseLabel.textContent = state.step >= program.length ? "Complete" : "Cycle";
  el.stepButton.textContent = state.step >= program.length ? "Run Again" : "Run Next Instruction";
  el.cycleTitle.textContent = state.cycleTitle;
  el.cycleSummary.textContent = state.cycleSummary;
  el.cycleDetails.innerHTML = state.cycleDetails.map((detail) => `<li>${detail}</li>`).join("");

  document.querySelectorAll("#program-list li").forEach((item) => {
    item.classList.toggle("active", Number(item.dataset.index) === state.step);
  });

  const progress = Math.round((state.step / program.length) * 100);
  el.progressFill.style.width = `${progress}%`;
  renderHotspots();
  setRoute("processor", processorFlowsForStep());
  updateMastery();
}

function processorFlowsForStep() {
  const previous = program[Math.max(0, state.step - 1)];
  if (!previous || state.step === 0) {
    return [["pc", "memoryAddressRegister"], ["memoryAddressRegister", "memory"], ["memory", "memoryDataRegister"], ["memoryDataRegister", "instructionRegister"], ["controlUnit", "controlBus"]];
  }
  if (previous.op === "load") {
    return [["pc", "memoryAddressRegister"], ["memoryAddressRegister", "memory"], ["memory", "memoryDataRegister"], ["memoryDataRegister", "instructionRegister"], ["memoryDataRegister", "registers"]];
  }
  if (previous.op === "add") {
    return [["registers", "arithmeticUnit"], ["arithmeticUnit", "registers"]];
  }
  if (previous.op === "store") {
    return [["registers", "memoryDataRegister"], ["memoryDataRegister", "memory"]];
  }
  return [["controlUnit", "controlBus"]];
}

function renderHotspots(answeredId, wasCorrect) {
  const activeIds = activeComponentsForStep();
  el.hotspots.forEach((hotspot) => {
    const id = hotspot.dataset.component;
    hotspot.classList.toggle("selected", id === state.selected);
    hotspot.classList.toggle("active-step", activeIds.includes(id));
    hotspot.classList.remove("correct", "incorrect");
    if (answeredId === id) {
      hotspot.classList.add(wasCorrect ? "correct" : "incorrect");
    }
  });
}

function activeComponentsForStep() {
  const previous = program[Math.max(0, state.step - 1)];
  if (!previous || state.step === 0) {
    return ["pc", "memory", "controlUnit", "addressBus", "dataBus", "controlBus"];
  }
  if (previous.op === "load") {
    return ["pc", "ir", "mar", "mdr", "memory", "registers", "addressBus", "dataBus", "controlBus"];
  }
  if (previous.op === "add") {
    return ["ir", "alu", "registers", "controlUnit"];
  }
  if (previous.op === "store") {
    return ["ir", "mar", "mdr", "memory", "registers", "addressBus", "dataBus", "controlBus"];
  }
  return ["ir", "controlUnit", "controlBus"];
}

function updateMastery() {
  updateHomeProgress();
  renderSectionProgressPanel();

  if (state.section === "home") {
    const sections = studySections();
    const total = sections.reduce((sum, section) => sum + masteryForSection(section), 0);
    const mastery = Math.round(total / sections.length);
    el.masteryLabel.textContent = "Overall Progress";
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  if (state.section === "io") {
    const progressScore = state.ioStep / ioTimeline.length;
    const quizScore = state.ioAttemptedQuestions ? state.ioCorrectAnswers / state.ioAttemptedQuestions : 0;
    const mastery = Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
    el.masteryLabel.textContent = "Input and Output Lab";
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  if (state.section === "protection") {
    const progressScore = state.protectionStep / protectionTimeline.length;
    const quizScore = state.protectionAttemptedQuestions ? state.protectionCorrectAnswers / state.protectionAttemptedQuestions : 0;
    const mastery = Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
    el.masteryLabel.textContent = "Protection";
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  if (state.section === "deadlock") {
    const progressScore = state.deadlockStep / deadlockTimeline.length;
    const quizScore = state.deadlockAttemptedQuestions ? state.deadlockCorrectAnswers / state.deadlockAttemptedQuestions : 0;
    const mastery = Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
    el.masteryLabel.textContent = "Deadlock Lab";
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  if (state.section === "memory") {
    const progressScore = state.memoryStep / memoryTimeline.length;
    const quizScore = state.memoryAttemptedQuestions ? state.memoryCorrectAnswers / state.memoryAttemptedQuestions : 0;
    const mastery = Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
    el.masteryLabel.textContent = "Memory Lab";
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  if (state.section === "scheduler") {
    const progressScore = state.schedulerStep / schedulerTimeline.length;
    const quizScore = state.schedulerAttemptedQuestions ? state.schedulerCorrectAnswers / state.schedulerAttemptedQuestions : 0;
    const mastery = Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
    el.masteryLabel.textContent = "Process Scheduler";
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  if (genericLabData[state.section]) {
    const labState = getGenericState(state.section);
    const mastery = masteryForSection(state.section);
    el.masteryLabel.textContent = genericLabData[state.section].label;
    el.masteryScore.textContent = `${mastery}%`;
    return;
  }

  const progressScore = state.step / program.length;
  const quizScore = state.attemptedQuestions ? state.correctAnswers / state.attemptedQuestions : 0;
  const mastery = Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
  el.masteryLabel.textContent = "Processor Machine";
  el.masteryScore.textContent = `${mastery}%`;
}

function updateHomeProgress() {
  Object.entries(el.homeProgress).forEach(([section, progress]) => {
    progress.style.width = `${masteryForSection(section)}%`;
  });
}

function masteryForSection(section) {
  if (section === "processor") {
    return weightedMastery(state.step / program.length, state.attemptedQuestions, state.correctAnswers);
  }
  if (section === "scheduler") {
    return weightedMastery(state.schedulerStep / schedulerTimeline.length, state.schedulerAttemptedQuestions, state.schedulerCorrectAnswers);
  }
  if (section === "memory") {
    return weightedMastery(state.memoryStep / memoryTimeline.length, state.memoryAttemptedQuestions, state.memoryCorrectAnswers);
  }
  if (section === "io") {
    return weightedMastery(state.ioStep / ioTimeline.length, state.ioAttemptedQuestions, state.ioCorrectAnswers);
  }
  if (section === "deadlock") {
    return weightedMastery(state.deadlockStep / deadlockTimeline.length, state.deadlockAttemptedQuestions, state.deadlockCorrectAnswers);
  }
  if (section === "protection") {
    return weightedMastery(state.protectionStep / protectionTimeline.length, state.protectionAttemptedQuestions, state.protectionCorrectAnswers);
  }
  if (genericLabData[section]) {
    const labState = getGenericState(section);
    return weightedMastery(labState.step / genericLabData[section].timeline.length, labState.attemptedQuestions, labState.correctAnswers);
  }
  return 0;
}

function weightedMastery(progressScore, attemptedQuestions, correctAnswers) {
  const quizScore = attemptedQuestions ? correctAnswers / attemptedQuestions : 0;
  return Math.round((progressScore * 0.45 + quizScore * 0.55) * 100);
}

init();
