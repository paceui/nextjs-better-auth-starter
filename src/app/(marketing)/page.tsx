import { getSessionUser } from "@/features/auth/session";

import { Footer } from "@/components/layouts/Footer";
import { Topbar } from "@/components/layouts/Topbar";
import { Hero } from "@/components/layouts/marketing/Hero";

const MarketingPage = async () => {
    const user = await getSessionUser();

    return (
        <div>
            <Topbar user={user} />
            <Hero />
            <Footer />
        </div>
    );
};

export default MarketingPage;
