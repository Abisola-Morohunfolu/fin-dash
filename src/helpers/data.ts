import type { DashboardSummary, Transaction } from "../types";
import Avatar from '../assets/profile.png'
import Avatar1 from '../assets/avi1.png'
import Avatar2 from '../assets/avi2.png'
import Avatar3 from '../assets/avi3.png'

export const SUMMARY_DATA: DashboardSummary = {
    totalBalance: 12345,
    balanceChange: 5,
    totalCredits: 7890,
    creditsChange: 3,
    totalDebits: 4455,
    debitsChange: -2,
    transactionCount: 150,
    transactionChange: 10,
};

export const TRANSACTIONS: Transaction[] = [
    {
        id: "uuid-1",
        date: "2023-10-01",
        remark: "Salary",
        amount: 3000,
        currency: "USD",
        type: "Credit",
    },
    {
        id: "uuid-2",
        date: "2023-10-02",
        remark: "Groceries",
        amount: 150,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-3",
        date: "2023-10-03",
        remark: "Gym Membership",
        amount: 50,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-4",
        date: "2023-10-04",
        remark: "Dinner",
        amount: 40,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-5",
        date: "2023-10-05",
        remark: "Movie Tickets",
        amount: -30,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-6",
        date: "2023-10-06",
        remark: "Rent",
        amount: -1200,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-7",
        date: "2023-10-07",
        remark: "Utilities",
        amount: -100,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-8",
        date: "2023-10-08",
        remark: "Car Payment",
        amount: -400,
        currency: "USD",
        type: "Debit",
    },
    {
        id: "uuid-9",
        date: "2023-10-09",
        remark: "Insurance",
        amount: -200,
        currency: "USD",
        type: "Debit",
    },
];

export const AVATARS = [
    {
        id: "ava-1",
        src: Avatar,
        alt: "Ava",
    },
    {
        id: "ava-2",
        src: Avatar1,
        alt: "Liam",
    },
    {
        id: "ava-3",
        src: Avatar2,
        alt: "Noah",
    },
    {
        id: "ava-4",
        src: Avatar3,
        alt: "Joe",
    }
]