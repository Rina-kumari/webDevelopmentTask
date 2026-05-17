export interface Contact {
    id: number;
    name: string;
    phone: string;
    email: string;
    created_at?: string;
}

export interface ContactFormData {
    name: string;
    phone: string;
    email: string;
}

export interface ContactState {
    isLoading: boolean;
    contactList: Contact[];
}