import { useEffect, useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import Button from '../../components/Button';
import InputGroup from '../../components/InputGroup';

const SignUp = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState<string>('');
    const signUp = useAuthStore(state => state.signUp);
    const isLoggedIn = useAuthStore(state => state.isLoggedIn);
    const isLoading = useAuthStore(state => state.isLoading);

    const handleSignUp = (e: FormEvent) => {
        e.preventDefault();
        if (!username.trim()) return;
        signUp(username.trim());
    };

    useEffect(() => {
        if (isLoggedIn) {
            navigate('/home');
        }
    }, [isLoggedIn, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4 ">
            <form
                onSubmit={handleSignUp}
                className="bg-primary border border-muted rounded-2xl p-6 w-full max-w-md flex flex-col gap-4 md:gap-6 max-w-[500px]"
            >
                <strong className="text-lg md:text-[22px] leading-none font-bold text-primary-foreground">
                    Welcome to CodeLeap network!
                </strong>

                <span className="flex flex-col gap-4">
                    <InputGroup
                        label="Please enter your username"
                        placeholder="John doe"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="text-sm"
                    />

                    <Button
                        type="submit"
                        text="enter"
                        isDisabled={!username.trim()}
                        isLoading={isLoading}
                        className="self-end uppercase font-bold"
                    />
                </span>
            </form>
        </div>
    );
};

export default SignUp;
