import { Fragment, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchAllContacts } from '../store/contact/contactSlice';
import type { ContactFormData } from '../types/contactTypes';
import ContactCard from './contactCard';
import AddContact from './addContact';

const initialFormData: ContactFormData = {
    name: '',
    phone: '',
    email: '',
};

const GoodMorning = () => {

    const [createContact, setCreateContact] = useState(false);
    const [formData, setFormData] = useState<ContactFormData>(initialFormData);

    const { contactList } = useAppSelector((state) => state.contact);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchAllContacts());
    }, [dispatch]);

    return (
        <Fragment>
            <div className="p-6">

                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-violet-800">Good Morning</h1>

                    <Button onClick={() => setCreateContact(true)} className="cursor-pointer bg-blue-600">
                        Add New Contact
                    </Button>
                </div>

               

                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {contactList && contactList.length > 0
                        ? contactList.map((contactItem) => (
                            <ContactCard
                                key={contactItem.id}
                                contact={contactItem}
                                setFormData={setFormData}
                                setCreateContact={setCreateContact}
                            />
                        ))
                        : <p className="text-sm col-span-4 text-center">No contacts found.</p>
                    }
                </div>

            </div>

            <AddContact
                open={createContact}
                setOpen={setCreateContact}
                formData={formData}
                setFormData={setFormData}
            
            />

        </Fragment>
    );
};

export default GoodMorning;