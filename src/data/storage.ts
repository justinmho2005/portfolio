import type { ProjectSection } from "./project-section";

export const storagePreview = {
  title: "Distributed Block Storage Engine",
  caption: "Preliminary conceptual architecture · Subject to revision",
  description: "I’m designing a multi-node storage service to explore how replication and concurrent requests affect the speed and reliability of reads and writes.",
};

const sections: ProjectSection[] = [
  {
    title: "Project Overview",
    text: "Modern cloud block storage presents a simple interface to clients. A client reads or writes a block at a given address. What should happen if one node goes offline while a write is still in progress?\n\nI’m using this independent educational project to study questions like this. I plan to design, implement, test, and benchmark a simplified service to gain practical experience with storage and distributed systems.",
  },
  {
    title: "Project Goals",
    text: "I plan to store fixed-size blocks on disk and address them by position within a virtual volume. The service will need to manage volumes and handle concurrent read and write requests over a network.\n\nNext, I plan to replicate blocks across independent storage nodes and develop ways to detect and recover from failures. I’ll use automated tests to check correctness and benchmarks to measure how design choices affect latency and throughput.",
  },
  {
    title: "Development Roadmap",
    text: "I’m starting with the storage guarantees a client should expect before choosing how to implement them.",
    milestones: [
      { name: "Technical foundations and research", status: "In Progress" },
      { name: "Requirements and architecture", status: "Planned" },
      { name: "Local block storage engine", status: "Planned" },
      { name: "Volume management", status: "Planned" },
      { name: "Networked storage service", status: "Planned" },
      { name: "Concurrency", status: "Planned" },
      { name: "Distributed storage and replication", status: "Planned" },
      { name: "Failure detection and recovery", status: "Planned" },
      { name: "Reliability testing", status: "Planned" },
      { name: "Performance benchmarking", status: "Planned" },
      { name: "Final documentation and deployment", status: "Planned" },
    ],
  },
  {
    title: "System Architecture",
    text: "In this proposed design, clients send block requests to a storage service. The service coordinates reads and writes across independent nodes, each with its own persistent disk.",
    screenshots: [{
      src: "/projects/block-storage.svg",
      width: 860,
      height: 510,
      alt: "Clients connect to a storage service that communicates with three independent nodes, each backed by its own disk.",
      caption: storagePreview.caption,
    }],
  },
  {
    title: "Current Status",
    text: "I’m researching storage systems and sketching the initial design. The programming language, implementation architecture, and development tools are still open decisions. I started in December 2026 and am targeting January 2027 for completion.",
  },
];

export const storageProject = {
  slug: "distributed-block-storage-engine",
  title: storagePreview.title,
  category: "Backend & Infrastructure Engineering",
  context: "Independent Personal Project",
  status: "In Development",
  started: "December 2026",
  summary: storagePreview.description,
  tags: ["Distributed Systems", "Block Storage", "Replication"],
  sections,
};
