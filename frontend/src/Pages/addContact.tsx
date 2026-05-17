import React from 'react';
import type { Dispatch, SetStateAction } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useAppDispatch } from '../store/store';
import { addContact, fetchAllContacts } from '../store/contact/contactSlice';
import type { ContactFormData } from '../types/contactTypes';

interface AddContactProps {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
    formData: ContactFormData;
    setFormData: Dispatch<SetStateAction<ContactFormData>>;
}

const initialFormData: ContactFormData = {
    name: '',
    phone: '',
    email: '',
};

const AddContact = ({
    open,
    setOpen,
    formData,
    setFormData,
}: AddContactProps) => {

    const dispatch = useAppDispatch();

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function handleClose() {
        setOpen(false);
        setFormData(initialFormData);
    }

    function onSubmit() {
        dispatch(addContact(formData)).then(() => {
            dispatch(fetchAllContacts());
            handleClose();
        });
    }

    const isDisabled = !formData.name || !formData.phone || !formData.email;

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md bg-gray-100" onOpenAutoFocus={(e) => e.preventDefault()}>
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        Add New Contact
                    </DialogTitle>
                </DialogHeader>

                <div>
                    <div className="mb-6">
                        <Label className="text-sm font-medium">Name</Label>
                        <Input
                            name="name"
                            placeholder="Enter name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full mt-2"
                        />
                    </div>
                    <div className="mb-6">
                        <Label className="text-sm font-medium">Phone</Label>
                        <Input
                            name="phone"
                            placeholder="Enter phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full mt-2"
                        />
                    </div>
                    <div className="mb-6">
                        <Label className="text-sm font-medium">Email</Label>
                        <Input
                            name="email"
                            type="email"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full mt-2"
                        />
                    </div>
                </div>

                <DialogFooter className="flex gap-2">
                    <Button variant="outline" onClick={handleClose} className="cursor-pointer sm:flex-1 text-xs sm:text-sm">
                        Cancel
                    </Button>
                    <Button
                        disabled={isDisabled}
                        onClick={onSubmit}
                        className="cursor-pointer sm:flex-1 text-xs sm:text-sm bg-blue-800"
                    >
                        Create Contact
                    </Button>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    );
};

export default AddContact;