import Button from '../Button';
import InputGroup from '../InputGroup';
import Modal from '../Modal';
import TextareaGroup from '../TextareaGroup';
import { EditPostModalProps } from './types';

const EditPostModal = ({
    isOpen,
    title,
    content,
    setTitle,
    setContent,
    onCancel,
    onSubmit
}: EditPostModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onCancel} className="max-w-[660px]">
            <form onSubmit={onSubmit} className="p-4 md:p-6 flex flex-col gap-4 md:gap-6">
                <h2 className="text-base md:text-[22px] font-bold text-primary-foreground">
                    Edit item
                </h2>

                <InputGroup
                    label="Title"
                    placeholder="Hello world"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <TextareaGroup
                    label="Content"
                    placeholder="Content here"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <div className="flex justify-end gap-3">
                    <Button
                        text="Cancel"
                        onClick={onCancel}
                        variant="outline"
                        type="button"
                        className="text-primary-foreground font-bold py-[6px] px-[32px] border-primary-foreground"
                    />
                    <Button
                        text="Save"
                        type="submit"
                        className="font-bold py-[6px] px-[32px] bg-tertiary text-primary"
                    />
                </div>
            </form>
        </Modal>
    );
};

export default EditPostModal;
