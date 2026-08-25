import type { User } from "@/lib/types";

export const USERS: User[] = [
  {
    id: "U-001",
    name: "David Chen",
    title: "VP, Data Partnerships",
    email: "david.chen@verisk-demo.com",
    avatarInitials: "DC",
  },
  {
    id: "U-002",
    name: "Sarah Mitchell",
    title: "Director, Enterprise Data Strategy",
    email: "sarah.mitchell@verisk-demo.com",
    avatarInitials: "SM",
  },
  {
    id: "U-003",
    name: "Maya Patel",
    title: "Senior Manager, Procurement",
    email: "maya.patel@verisk-demo.com",
    avatarInitials: "MP",
  },
  {
    id: "U-004",
    name: "Laura Bennett",
    title: "Senior Counsel, Commercial Contracts",
    email: "laura.bennett@verisk-demo.com",
    avatarInitials: "LB",
  },
  {
    id: "U-005",
    name: "Priya Nair",
    title: "Director, Third-Party Security & Risk",
    email: "priya.nair@verisk-demo.com",
    avatarInitials: "PN",
  },
  {
    id: "U-006",
    name: "James Okafor",
    title: "VP, Technology Partnerships",
    email: "james.okafor@verisk-demo.com",
    avatarInitials: "JO",
  },
  {
    id: "U-007",
    name: "Elena Ruiz",
    title: "Director, Vendor Risk Management",
    email: "elena.ruiz@verisk-demo.com",
    avatarInitials: "ER",
  },
];

export const CURRENT_USER = USERS[0];

export function userById(id: string): User | undefined {
  return USERS.find((u) => u.id === id);
}

export function userName(id: string): string {
  return userById(id)?.name ?? id;
}
