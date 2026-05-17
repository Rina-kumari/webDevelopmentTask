import type { Contact, ContactFormData } from '../types/contactTypes';

interface ContactCardProps {
    contact: Contact;
    setFormData: (formData: ContactFormData) => void;
    setCreateContact: (open: boolean) => void;
}

const ContactCard = ({
    contact,
}: ContactCardProps) => {

    return (
        <div className="bg-gray-100 border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col gap-3 hover:shadow-md">

            <div className="flex items-start justify-between gap-2">
                <h2 className="font-bold text-black truncate text-sm sm:text-base">{contact.name}</h2>
            </div>

            <p className="text-xs sm:text-sm text-gray-500">{contact.phone}</p>
            <p className="text-xs sm:text-sm text-gray-500 truncate">{contact.email}</p>

        </div>
    );
};

export default ContactCard;