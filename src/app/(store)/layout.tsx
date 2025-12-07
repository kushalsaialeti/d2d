import { BottomNav } from "@/components/layout/bottom-nav";
import { FeedbackToast } from "@/components/ui/feedback-toast";

export default function StoreLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-bg-page pb-16 md:pb-0">
            {children}
            <FeedbackToast />
            <BottomNav />
        </div>
    );
}
