import Header from '../../components/Header';
import Posts from '../../components/Posts';
import { BsArrowUpCircle } from 'react-icons/bs';
import { useScroll } from '../../hooks/getScroll';
import { SCROLL_THRESHOLD } from '@/constants/ui';
import { cn } from '../../lib/utils';

const Home = () => {
    const { scroll } = useScroll();
    const showScrollTop = scroll > SCROLL_THRESHOLD;

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <div className="w-full max-w-[800px] min-h-screen bg-primary mx-auto pb-5 ">
            <Header />
            <Posts />

            <button
                onClick={scrollToTop}
                className={cn(
                    'fixed bottom-14 text-4xl md:text-5xl cursor-pointer',
                    'transition-all duration-300 ease-in-out',
                    'text-muted-foreground hover:text-primary-foreground',
                    showScrollTop ? 'right-4' : '-right-20'
                )}
                aria-label="Scroll to top"
            >
                <BsArrowUpCircle />
            </button>
        </div>
    );
};

export default Home;
