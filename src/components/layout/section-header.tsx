interface SectionHeaderProps {
    title: string;
    action?: {
        label: string;
        href: string;
    };
}

export function SectionHeader({ title, action }: SectionHeaderProps) {
    return (
        <div className="flex items-center justify-between px-4 py-3">
            <h2 className="text-lg font-bold text-text-head">{title}</h2>
            {action && (
                <a href={action.href} className="text-sm font-medium text-brand hover:underline">
                    {action.label}
                </a>
            )}
        </div>
    );
}
