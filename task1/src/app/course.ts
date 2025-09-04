export interface Course {
    id: number;
    name: string;
    progress: number;
}
export interface users {
    id: number;
    name: string;
    role: string;
    courses: Course[];
}