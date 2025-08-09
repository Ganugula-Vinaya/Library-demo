export interface Book{
    id: number;
    title: string;
    author: string;
    price: number;
    available: boolean;
    newArrival?: boolean;
    description?: string;
}