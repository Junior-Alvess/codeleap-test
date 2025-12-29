import Modal from '../Modal';
import Button from '../Button';
import { DeleteConfirmationModalProps } from './types';

const DeleteConfirmationModal = ({ isOpen, onCancel, onConfirm, isLoading = false }: DeleteConfirmationModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onCancel} className="max-w-[660px]">
            <div className="p-4 md:p-6 flex flex-col gap-6">
                <p className="text-base md:text-[22px] font-bold text-primary-foreground">
                    Are you sure you want to delete this item?
                </p>
                <div className="flex justify-end gap-4">
                    <Button
                        text="Cancel"
                        onClick={onCancel}
                        variant="outline"
                        isDisabled={isLoading}
                        className="font-bold py-[6px]"
                    />
                    <Button
                        text="Delete"
                        onClick={onConfirm}
                        variant="destructive"
                        isLoading={isLoading}
                        className="font-bold py-[6px]"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default DeleteConfirmationModal;
