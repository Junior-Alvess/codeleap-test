import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { BiLogOut } from 'react-icons/bi';
import { useQueryClient } from '@tanstack/react-query';

const Header = () => {
    const navigate = useNavigate();
    const logout = useAuthStore(state => state.logout);
    const queryClient = useQueryClient();

    const handleLogout = () => {
        logout();
        queryClient.removeQueries({ queryKey: ['posts'] });
        navigate('/');
    };

    return (
        <header className="bg-secondary text-primary px-[16px] py-[16px] md:px-[37px] md:py-[27px] flex justify-between items-center">
            <h1 className="text-lg md:text-[22px] font-bold">CodeLeap Network</h1>
            <button
                onClick={handleLogout}
                className="flex items-center text-sm md:text-base gap-2 px-4 py-2 rounded-lg hover:bg-primary/10 transition-colors cursor-pointer"
                aria-label="Logout"
            >
                <BiLogOut size={24} />
                <span className="font-medium">Logout</span>
            </button>
        </header>
    );
};

export default Header;
