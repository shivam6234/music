export type User = {
    id: string;
    name: string;
    email: string;
    passwordHash?: string;
};

export type Song = {
    id: string;
    userId: string;
    title: string;
    singer: string;
    year: number;
    album?: string;
    duration?: number;
    audioUrl?: string;
    albumCoverUrl?: string;
    createdAt: string;
};


