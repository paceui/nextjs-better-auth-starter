export const Logo = () => {
    return (
        <>
            <img src="/images/logo-dark.svg" alt="Logo" className="h-8 dark:hidden" />
            <img src="/images/logo-light.svg" alt="Logo" className="hidden h-8 dark:inline" />
        </>
    );
};
