import { BsInboxes } from 'react-icons/bs';

const EmptyState = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-16 px-6">
            <div className="text-muted-foreground">
                <BsInboxes size={80} />
            </div>
            <p className="text-xl font-semibold text-primary-foreground">
                No posts yet
            </p>
            <p className="text-sm text-muted-foreground text-center max-w-md">
                Be the first to share something with the community! Create a post above to get started.
            </p>
        </div>
    );
};

export default EmptyState;
