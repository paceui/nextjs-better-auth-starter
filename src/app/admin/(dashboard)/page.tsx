import { Card } from "@/components/ui/card";

const DashboardPage = () => {
    return (
        <div>
            <div className="mt-12 flex flex-col items-center justify-center md:mt-24 xl:mt-40">
                <div className="grid gap-5 md:grid-cols-3">
                    <Card className="p-16 font-medium lg:text-lg xl:p-24">
                        <p>Stats</p>
                    </Card>
                    <Card className="p-16 font-medium lg:text-lg xl:p-24">
                        <p>Charts</p>
                    </Card>
                    <Card className="p-16 font-medium lg:text-lg xl:p-24">
                        <p>Utility</p>
                    </Card>
                </div>
                <p className="text-muted-foreground mt-12 text-lg font-medium">Place your dashboard content</p>
            </div>
        </div>
    );
};

export default DashboardPage;
