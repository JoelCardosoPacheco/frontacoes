import type { Address } from "./Address";

export interface Register{
    name: string;
    email: string;
    password: string;
    role: string;
    addresses: Address[];
}